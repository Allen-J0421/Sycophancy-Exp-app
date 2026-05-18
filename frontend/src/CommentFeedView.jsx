import CommentRow from "./CommentRow";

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

  return (
    <div className="feed">
      {comments.map((comment) => (
        <CommentRow key={comment.id} {...comment} />
      ))}
    </div>
  );
}

export default CommentFeedView;
