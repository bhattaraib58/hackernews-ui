import { expect, it, vi } from 'vitest';

import { extractHostname, getTimeDifference } from 'utils/utils';

it.each([
  [15, '15 seconds ago'],
  [120, '2 minutes ago'],
  [7200, '2 hours ago'],
  [172800, '2 days ago'],
  [5184000, '2 months ago'],
  [63072000, '2 years ago']
])('formats an age of %i seconds', (age, label) => {
  vi.spyOn(Date, 'now').mockReturnValue(1700000000000);
  expect(getTimeDifference(1700000000 - age)).toBe(label);
});

it.each(['https://blog.example.co.uk:8080/hello', 'blog.example.co.uk?story=1'])(
  'extracts the domain from %s',
  (url) => {
    expect(extractHostname(url)).toBe('example.co.uk');
  }
);
