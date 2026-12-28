import { get, interpolate } from 'utils/httpUtil';

import endpoints from 'constants/endpoints';

/**
 * Fetch one Hacker News story or comment.
 * @param {string} itemId - Item filename, such as 42.json.
 * @returns {Promise<object|null>} The item or null if unavailable.
 */
export async function getItem(itemId) {
  const url = interpolate(endpoints.item, { itemId });
  const { data } = await get(url);

  return data;
}
