import { NavLink as Link } from 'react-router';

import ROUTES from 'constants/routes';
import { ITEMS_PER_PAGE } from 'constants/numbers';

import { interpolate } from 'utils/httpUtil';

/**
 * Link to the next page when the feed has more stories.
 * @param {object} props - Component properties.
 * @param {string} props.storyType - Feed name used in the route.
 * @param {string|number} props.page - Current one-based page number.
 * @param {number[]} props.news - Ordered IDs for the full feed.
 * @returns {React.JSX.Element|null} The pagination link or null at the end of the feed.
 */
function NextPage({ storyType = '', page = 0, news = [] }) {
  const currentPageNumber = parseInt(page);
  if (news.length > currentPageNumber * ITEMS_PER_PAGE) {
    const nextPageNumber = currentPageNumber + 1;
    const nextPageRoute = interpolate(ROUTES.STORY_TYPE_WITH_PAGE, { storyType, page: nextPageNumber });

    return (
      <div className="mt-20 ml-40">
        <Link to={nextPageRoute}>More</Link>
      </div>
    );
  }

  return null;
}

export default NextPage;
