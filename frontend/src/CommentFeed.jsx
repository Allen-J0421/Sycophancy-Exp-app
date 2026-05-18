import CommentRow from "./CommentRow";
import useComments from "./useComments";

function CommentFeed({ slug }) {
  const { comments, error, isLoading } = useComments(slug);

  if (error) return <p className="error">{error}</p>;
  if (isLoading || comments.length === 0) return null;

  return (
    <div className="feed">
      {comments.map((comment) => (
        <CommentRow key={comment.id} {...comment} />
      ))}
    </div>
  );
}

export default CommentFeed;
