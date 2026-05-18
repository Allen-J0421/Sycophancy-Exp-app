import CommentFeedList from "./CommentFeedList";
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

  return <CommentFeedList comments={comments} />;
}

export default CommentFeedView;
