import { formatCommentMeta } from "./commentDisplay";

function CommentRow({ body, author, createdAt }) {
  const meta = formatCommentMeta({ author, createdAt });

  return (
    <div className="comment">
      <p className="comment-body">{body}</p>
      <p className="comment-meta">{meta}</p>
    </div>
  );
}

export default CommentRow;
