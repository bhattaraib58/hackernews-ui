import { beforeEach, expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import App from 'App';
import queryClient from 'utils/queryClient';
import { getAllNews } from 'services/news';
import { getItem } from 'services/item';

vi.mock('services/news', () => ({ getAllNews: vi.fn() }));
vi.mock('services/item', () => ({ getItem: vi.fn() }));

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  queryClient.setDefaultOptions({ queries: { retry: false } });
  vi.clearAllMocks();
});

test('loads the top stories and opens a discussion', async () => {
  getAllNews.mockResolvedValue([42]);
  getItem.mockResolvedValue({ id: 42, title: 'Test story', time: 1700000000, url: 'https://example.com' });
  const user = userEvent.setup();
  const { unmount } = render(<App />);

  expect(await screen.findByText('Test story')).toBeInTheDocument();
  expect(getAllNews).toHaveBeenCalledWith('topstories.json');
  await user.click(screen.getByRole('link', { name: 'discuss' }));
  expect(await screen.findByRole('button', { name: 'add comment' })).toBeInTheDocument();
  expect(window.location.pathname).toBe('/item/42');
  expect(getItem).toHaveBeenCalledWith('42.json');
  unmount();
});

test('hides the More link on the last page and keeps the feed ranking', async () => {
  window.history.replaceState(null, '', '/new/2');
  getAllNews.mockResolvedValue(Array.from({ length: 31 }, (_, index) => index + 1));
  getItem.mockResolvedValue({ id: 31, title: 'Last story', time: 1700000000 });
  render(<App />);

  expect(await screen.findByText('Last story')).toBeInTheDocument();
  expect(screen.getByText('31.')).toBeInTheDocument();
  expect(getAllNews).toHaveBeenCalledWith('newstories.json');
  expect(getItem).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole('link', { name: 'More' })).toBeNull();
});

test('collapses a thread and restores its nested reply using the keyboard', async () => {
  window.history.replaceState(null, '', '/item/1');
  const items = {
    '1.json': { id: 1, title: 'Thread', kids: [2] },
    '2.json': { id: 2, type: 'comment', text: 'Parent', kids: [3] },
    '3.json': { id: 3, type: 'comment', text: 'Reply' }
  };
  getItem.mockImplementation(async (key) => items[key]);
  const user = userEvent.setup();
  render(<App />);

  expect(await screen.findByText('Reply')).toBeInTheDocument();
  const [toggle] = screen.getAllByRole('button', { name: 'Toggle replies' });
  toggle.focus();
  await user.keyboard('{Enter}');
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await user.keyboard(' ');
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
});

test('shows a feed error without requesting stories', async () => {
  getAllNews.mockRejectedValue(new Error('Offline'));
  render(<App />);
  expect(await screen.findByText('Error fetching news')).toBeInTheDocument();
  expect(getItem).not.toHaveBeenCalled();
});

test('shows a fallback for a missing story', async () => {
  window.history.replaceState(null, '', '/item/42');
  getItem.mockResolvedValue(null);
  render(<App />);
  expect(await screen.findByText('Item unavailable')).toBeInTheDocument();
});

test('renders an unmatched route without fetching a feed', () => {
  window.history.replaceState(null, '', '/no/such/page');
  render(<App />);
  expect(screen.getByText('404 Page Not Found')).toBeInTheDocument();
  expect(getAllNews).not.toHaveBeenCalled();
});
