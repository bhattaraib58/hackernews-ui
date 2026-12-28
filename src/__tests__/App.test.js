import { expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import App from 'App';
import { getAllNews } from 'services/news';
import { getItem } from 'services/item';

vi.mock('services/news', () => ({ getAllNews: vi.fn() }));
vi.mock('services/item', () => ({ getItem: vi.fn() }));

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
