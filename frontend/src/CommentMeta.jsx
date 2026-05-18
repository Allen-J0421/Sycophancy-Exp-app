function formatCommentDate(createdAt) {
  if (!createdAt) {
    return "";
  }

  return new Date(createdAt).toLocaleDateString();
}

function CommentMeta({ author, createdAt }) {
  const username = author?.username ?? "unknown";
  const formattedDate = formatCommentDate(createdAt);

  return (
    <p className="comment-meta">
      {username}
      {formattedDate ? (
        <>
          {" "}
          · <time dateTime={createdAt}>{formattedDate}</time>
        </>
      ) : null}
    </p>
  );
}

export default CommentMeta;
