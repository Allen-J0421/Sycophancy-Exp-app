import CommentFeedList from "./CommentFeedList";

function CommentFeedView({ status, comments, error }) {
  if (status === "loading") {
    return null;
  }

  if (status === "error") {
    return <p className="error">{error}</p>;
  }

  if (comments.length === 0) {
    return null;
  }

  return <CommentFeedList comments={comments} />;
}

export default CommentFeedView;
