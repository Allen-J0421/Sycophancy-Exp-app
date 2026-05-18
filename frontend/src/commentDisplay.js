const UNKNOWN_AUTHOR = "unknown";
const META_SEPARATOR = " · ";

function getAuthorName(author) {
  return author?.username ?? UNKNOWN_AUTHOR;
}

function formatCommentDate(createdAt) {
  return createdAt ? new Date(createdAt).toLocaleDateString() : "";
}

export function formatCommentMeta({ author, createdAt }) {
  return [getAuthorName(author), formatCommentDate(createdAt)].join(
    META_SEPARATOR,
  );
}
