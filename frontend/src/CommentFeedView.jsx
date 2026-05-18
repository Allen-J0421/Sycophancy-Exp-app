import CommentRow from "./CommentRow";
import { COMMENT_FEED_STATUS } from "./commentFeedState";

function CommentFeedView({ status, comments, error }) {
  if (status === COMMENT_FEED_STATUS.loading) {
    return null;
  }

  if (status === COMMENT_FEED_STATUS.error) {
    return <p className="error">{error}</p>;
  }

  if (status === COMMENT_FEED_STATUS.empty) {
    return null;
  }

  return (
    <div className="feed">
      {comments.map((comment) => (
        <CommentRow key={comment.id} {...comment} />
      ))}
    </div>
  );
}

export default CommentFeedView;
