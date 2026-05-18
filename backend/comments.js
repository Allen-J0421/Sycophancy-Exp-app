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

module.exports = { getCommentsBySlug };
