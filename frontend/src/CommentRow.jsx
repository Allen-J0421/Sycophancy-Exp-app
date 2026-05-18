function CommentRow({ body, author, createdAt }) {
  const username = author?.username ?? "unknown";
  const date = createdAt ? new Date(createdAt).toLocaleDateString() : "";

  return (
    <div className="comment">
      <p className="comment-body">{body}</p>
      <p className="comment-meta">
        {username} · {date}
      </p>
    </div>
  );
}

export default CommentRow;
