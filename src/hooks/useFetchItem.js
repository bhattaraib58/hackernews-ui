import { useQuery } from '@tanstack/react-query';

import { getItem } from 'services/item';

/**
 * Fetch a story or comment by its Hacker News ID.
 * @param {number} itemId - The item to load.
 * @returns {object} Item data and request status.
 */
export default function useFetchItem(itemId) {
  const { data, isPending, isSuccess, error } = useQuery({
    queryKey: ['item', itemId],
    /**
     * Load one story or comment.
     * @returns {Promise<object|null>} The requested item, if available.
     */
    queryFn: () => getItem(itemId + '.json'),
    enabled: Boolean(itemId)
  });

  return {
    item: data,
    gettingItem: isPending && Boolean(itemId),
    gettingItemSuccess: isSuccess && Boolean(data),
    gettingItemError: !itemId || (!isPending && !data) ? error?.message || 'Item unavailable' : null
  };
}
