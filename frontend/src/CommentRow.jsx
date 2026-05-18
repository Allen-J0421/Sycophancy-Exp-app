import CommentMeta from "./CommentMeta";

function CommentRow({ body, author, createdAt }) {
  return (
    <article className="comment">
      <p className="comment-body">{body}</p>
      <CommentMeta author={author} createdAt={createdAt} />
    </article>
  );
}

export default CommentRow;
