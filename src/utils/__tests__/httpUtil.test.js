import { beforeEach, expect, it } from 'vitest';

import { generateErrorHelper, get, http, interpolate, post, put, remove } from 'utils/httpUtil';

beforeEach(() => {
  const adapter = http.defaults.adapter;
  http.defaults.adapter = async (config) => ({ config, status: 200, data: {} });

  return () => {
    http.defaults.adapter = adapter;
  };
});

it('keeps GET parameters and response type separate', async () => {
  const { config } = await get('/files', { page: 2 }, 'arraybuffer');
  expect(config).toMatchObject({ method: 'get', url: '/files', params: { page: 2 }, responseType: 'arraybuffer' });
});

it.each([
  ['post', post],
  ['put', put],
  ['delete', remove]
])('sends a JSON body with %s', async (method, send) => {
  const { config } = await send('/items', { id: 12 });
  expect(config.method).toBe(method);
  expect(JSON.parse(config.data)).toEqual({ id: 12 });
});

it('passes POST options through to Axios', async () => {
  const { config } = await post('/items', {}, { headers: { 'X-Test': 'demo' } });
  expect(config.headers.get('X-Test')).toBe('demo');
});

it('preserves the original error and uses the server message before the status fallback', () => {
  const error = {
    response: { status: 503, data: { data: { error: { message: 'Offline', errorCode: 42 } } } }
  };

  expect(() => generateErrorHelper(error)).toThrow(
    expect.objectContaining({
      originalResponse: error,
      status: 503,
      errors: { message: 'Offline', errorCode: 42 }
    })
  );
});

it('reads JSON errors from a failed download', () => {
  const data = new TextEncoder().encode('{"message":"File missing"}').buffer;
  const response = { status: 404, config: { responseType: 'arraybuffer' }, data };

  expect(() => generateErrorHelper({ response })).toThrow(
    expect.objectContaining({
      errors: expect.objectContaining({ message: 'File missing' })
    })
  );
});

it('uses the sign-in message for a missing token', () => {
  const response = { status: 401, data: { errorCode: 1999 } };
  expect(() => generateErrorHelper({ response })).toThrow(
    expect.objectContaining({
      errors: { message: 'Please sign in.', errorCode: 1999 }
    })
  );
});

it('interpolates repeated parameters and skips empty query values', () => {
  const url = interpolate('/users/:id/:ID', { id: 42 }, { page: 2, search: '', disabled: false });
  expect(url).toBe('/users/42/42?page=2');
});

it('requests the selected feed and item using Hacker News paths', async () => {
  const { getAllNews } = await import('services/news');
  const { getItem } = await import('services/item');
  const requests = [];
  http.defaults.adapter = async (config) => {
    requests.push(config.url);

    return { config, status: 200, data: config.url === '/newstories.json' ? [42] : { id: 42 } };
  };

  expect(await getAllNews('newstories.json')).toEqual([42]);
  expect(await getItem('42.json')).toEqual({ id: 42 });
  expect(requests).toEqual(['/newstories.json', '/item/42.json']);
});
