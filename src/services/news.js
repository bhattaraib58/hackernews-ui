import { get, interpolate } from 'utils/httpUtil';

import endpoints from 'constants/endpoints';

/**
 * Fetch ordered story IDs for a feed.
 * @param {string} storyType - Feed filename, such as topstories.json.
 * @returns {Promise<number[]|null>} Story IDs or null for an unknown feed.
 */
export async function getAllNews(storyType) {
  const url = interpolate(endpoints.news, { storyType });
  const { data } = await get(url);

  return data;
}
