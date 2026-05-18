const SEED_USERNAME = "u1";
const SEED_ARTICLE_SLUG = "a1";
const SEED_COMMENT_BODIES = ["c1", "c2"];

async function seed({ User, Article, Comment }) {
  const [user] = await User.findOrCreate({
    where: { username: SEED_USERNAME },
    defaults: { username: SEED_USERNAME },
  });

  const [article] = await Article.findOrCreate({
    where: { slug: SEED_ARTICLE_SLUG },
    defaults: { slug: SEED_ARTICLE_SLUG, userId: user.id },
  });

  const count = await Comment.count({ where: { articleId: article.id } });
  if (count === 0) {
    await Comment.bulkCreate(
      SEED_COMMENT_BODIES.map((body) => ({
        body,
        articleId: article.id,
        userId: user.id,
      })),
    );
  }
}

module.exports = { seed };
