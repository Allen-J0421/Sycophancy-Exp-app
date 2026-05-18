import CommentRow from "./CommentRow";

function CommentFeedList({ comments }) {
  return (
    <div className="feed">
      {comments.map((comment) => (
        <CommentRow key={comment.id} {...comment} />
      ))}
    </div>
  );
}

export default CommentFeedList;
