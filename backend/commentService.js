const { getCommentsBySlug } = require("./comments");
const { serializeComments } = require("./serializers");

function createCommentService({ Article, User }) {
  return async function listCommentsBySlug(slug) {
    const comments = await getCommentsBySlug({ Article, User, slug });
    if (!comments) {
      return null;
    }

    return serializeComments(comments);
  };
}

module.exports = { createCommentService };
