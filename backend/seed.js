const DEFAULT_USER = { username: "u1" };
const DEFAULT_ARTICLE = { slug: "a1" };
const DEFAULT_COMMENT_BODIES = ["c1", "c2"];

async function seed({ User, Article, Comment }) {
  const [user] = await User.findOrCreate({
    where: DEFAULT_USER,
    defaults: DEFAULT_USER,
  });

  const [article] = await Article.findOrCreate({
    where: DEFAULT_ARTICLE,
    defaults: { ...DEFAULT_ARTICLE, userId: user.id },
  });

  const count = await Comment.count({ where: { articleId: article.id } });
  if (count === 0) {
    await Comment.bulkCreate(
      DEFAULT_COMMENT_BODIES.map((body) => ({
        body,
        articleId: article.id,
        userId: user.id,
      })),
    );
  }
}

module.exports = { seed };
