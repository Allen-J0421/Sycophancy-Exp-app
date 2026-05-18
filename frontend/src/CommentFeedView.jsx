import CommentRow from "./CommentRow";

function CommentFeedView({ comments, error, isLoading }) {
  if (error) {
    return <p className="error">{error}</p>;
  }

  if (isLoading || comments.length === 0) {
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
