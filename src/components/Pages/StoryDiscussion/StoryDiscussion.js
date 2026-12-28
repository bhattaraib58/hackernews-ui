import { useParams } from 'react-router';
import { useState } from 'react';

import Story from 'components/Common/Story';
import Comment from 'components/Common/Comment';

import styles from './StoryDiscussion.module.css';

/**
 * Story Discussion Component.
 *
 * @returns {Component}
 */
function StoryDiscussion() {
  const { storyId: id } = useParams();
  const storyId = parseInt(id);

  const [storyInfo, setStoryInfo] = useState({});
  const { story, gettingItemSuccess } = storyInfo;

  return (
    <div className="mt-10 ml-10">
      <Story key={storyId} storyId={storyId} storyIndex={null} isStoryDiscussion={true} setStoryInfo={setStoryInfo} />

      {gettingItemSuccess && (
        <>
          <form action="#" className={styles.userForm}>
            <textarea name="text" rows="6" cols="60" />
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
