import { useParams } from 'react-router';
import useFetchItem from 'hooks/useFetchItem';

import Story from 'components/Common/Story';
import Comment from 'components/Common/Comment';

import styles from './StoryDiscussion.module.css';

/**
 * Show the requested item and its comment threads.
 * @returns {React.JSX.Element} The story and its replies.
 */
function StoryDiscussion() {
  const { storyId: id } = useParams();
  const storyId = parseInt(id);

  // The story header and replies share the same cached item request.
  const { item: story, gettingItemSuccess } = useFetchItem(storyId);

  return (
    <div className="mt-10 ml-10">
      <Story key={storyId} storyId={storyId} storyIndex={null} isStoryDiscussion={true} />

      {gettingItemSuccess && (
        <>
          <form action="#" className={styles.userForm}>
            <textarea aria-label="Comment" name="text" rows="6" cols="60" />
            <input type="submit" value="add comment" />
          </form>

          {story?.kids?.map((commentId) => (
            <Comment key={commentId} commentId={commentId} />
          ))}
        </>
      )}
    </div>
  );
}

export default StoryDiscussion;
