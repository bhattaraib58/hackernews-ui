import { useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { getAllNews } from 'services/news';
import { BeatLoader } from 'react-spinners';

import { ITEMS_PER_PAGE } from 'constants/numbers';

import Story from 'components/Common/Story';
import NextPage from 'components/Pages/StoryFeed/Components/NextPage';

/**
 * Render one page of the selected feed.
 * @returns {React.JSX.Element} Stories, a loader or a request error.
 */
function StoryFeed() {
  const { storyType = 'top', page = '1' } = useParams();
  const currentPageNumber = Number(page);
  const {
    data: news = [],
    isPending,
    isError
  } = useQuery({
    queryKey: ['news', storyType],
    /**
     * Normalize the feed response to an array of item IDs.
     * @returns {Promise<number[]>} Ordered IDs for the selected feed.
     */
    queryFn: async () => Object.values((await getAllNews(storyType + 'stories.json')) ?? {})
  });
  const start = (currentPageNumber - 1) * ITEMS_PER_PAGE;
  const stories = news.slice(start, start + ITEMS_PER_PAGE);

  if (isPending) {
    return (
      <div className="center mt-20 mb-20">
        <BeatLoader color="#F46526" size={20} margin={5} />
      </div>
    );
  } else if (isError) {
    return (
      <div className="center">
        <p className="text-danger">Error fetching news</p>
      </div>
    );
  }

  return (
    <div>
      {stories.map((storyId, index) => (
        <Story key={storyId} storyId={storyId} storyIndex={start + index + 1} />
      ))}

      <NextPage storyType={storyType} page={page} news={news} />
    </div>
  );
}

export default StoryFeed;
