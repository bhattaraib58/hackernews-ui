import { useState } from 'react';
import { NavLink as Link } from 'react-router';
import { GridLoader } from 'react-spinners';

import useFetchItem from 'hooks/useFetchItem';

import ROUTES from 'constants/routes';
import upvoteArrow from 'assets/images/grayArrow.gif';

import { interpolate } from 'utils/httpUtil';
import { getTimeDifference } from 'utils/utils';

import styles from './Comment.module.css';

/**
 * Render a comment and its collapsible reply tree.
 * @param {object} props - Component properties.
 * @param {number} props.commentId - Hacker News comment ID.
 * @returns {React.JSX.Element|null} The thread or null for a non-comment item.
 */
function Comment({ commentId }) {
  const [isCommentCollapsed, setIsCommentCollapsed] = useState(false);
  const { item: userComment, gettingItem, gettingItemError, gettingItemSuccess } = useFetchItem(commentId);

  if (gettingItem) {
    return (
      <div className="d-flex mt-40 mb-40 ml-20">
        <GridLoader color="#F46526" loading={gettingItem} size={10} />
      </div>
    );
  } else if (!gettingItem && !gettingItemSuccess && gettingItemError) {
    return (
      <div className="center">
        <p className="text-danger">{gettingItemError}</p>
      </div>
    );
  } else if (userComment?.type !== 'comment') {
    return null;
  }

  return (
    <>
      <div className={styles.container}>
        <div className="align-center">
          <div
            className={`${styles.upvote} ${isCommentCollapsed ? styles.visibilityHidden : ''}`}
            style={{
              background: `url(${upvoteArrow}) center center / 10px 10px no-repeat`
            }}
          />

          <ul className={`align-center ${styles.links}`}>
            <li>{userComment.by}</li>
            <li>{getTimeDifference(userComment.time)}</li>
          </ul>

          <button
            type="button"
            aria-expanded={!isCommentCollapsed}
            aria-label="Toggle replies"
            className={styles.expandHide}
            onClick={() => setIsCommentCollapsed(!isCommentCollapsed)}
          >
            [{isCommentCollapsed ? '+' : '-'}]
          </button>
        </div>

        <div className={`ml-20 ${styles.commentMessage} ${isCommentCollapsed ? styles.displayNone : ''}`}>
          <div dangerouslySetInnerHTML={{ __html: userComment.text }} />

          <Link
            className={styles.reply}
            to={interpolate(ROUTES.STORY_DISCUSSION, {
              storyId: userComment.id
            })}
          >
            reply
          </Link>
        </div>
      </div>

      <div className={`ml-20 ${isCommentCollapsed ? styles.displayNone : ''}`}>
        {userComment?.kids?.map((replyId) => (
          <Comment key={replyId} commentId={replyId} />
        ))}
      </div>
    </>
  );
}

export default Comment;
