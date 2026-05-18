function serializeAuthor(author) {
  if (!author) {
    return null;
  }

  return {
    username: author.username,
  };
}

function serializeComment(comment) {
  return {
    id: comment.id,
    body: comment.body,
    createdAt: comment.createdAt,
    updatedAt: comment.updatedAt,
    author: serializeAuthor(comment.author),
  };
}

function serializeComments(comments) {
  return comments.map(serializeComment);
}

module.exports = {
  serializeAuthor,
  serializeComment,
  serializeComments,
};
