function formatCommentDate(createdAt) {
  if (!createdAt) {
    return "";
  }

  return new Date(createdAt).toLocaleDateString();
}

function CommentRow({ body, author, createdAt }) {
  const username = author?.username ?? "unknown";
  const formattedDate = formatCommentDate(createdAt);

  return (
    <article className="comment">
      <p className="comment-body">{body}</p>
      <p className="comment-meta">
        {username}
        {formattedDate ? (
          <>
            {" "}
            · <time dateTime={createdAt}>{formattedDate}</time>
          </>
        ) : null}
      </p>
    </article>
  );
}

export default CommentRow;
