const { serializeComments } = require("./serializers");

function getCommentInclude(User) {
  return [{ model: User, as: "author", attributes: ["username"] }];
}

async function getCommentsBySlug({ Article, User, slug }) {
  const article = await Article.findOne({ where: { slug } });
  if (!article) {
    return null;
  }

  return article.getComments({
    include: getCommentInclude(User),
  });
}

function createCommentService({ Article, User }) {
  return async function listCommentsBySlug(slug) {
    const comments = await getCommentsBySlug({ Article, User, slug });
    if (!comments) {
      return null;
    }

    return serializeComments(comments);
  };
}

module.exports = { createCommentService, getCommentsBySlug };
