const SEED_USERNAME = "u1";
const SEED_ARTICLE_SLUG = "a1";
const SEED_COMMENT_BODIES = ["c1", "c2"];

async function findOrCreateSeedUser(User) {
  const [user] = await User.findOrCreate({
    where: { username: SEED_USERNAME },
    defaults: { username: SEED_USERNAME },
  });

  return user;
}

async function findOrCreateSeedArticle(Article, user) {
  const [article] = await Article.findOrCreate({
    where: { slug: SEED_ARTICLE_SLUG },
    defaults: { slug: SEED_ARTICLE_SLUG, userId: user.id },
  });

  return article;
}

function buildSeedComments(article, user) {
  return SEED_COMMENT_BODIES.map((body) => ({
    body,
    articleId: article.id,
    userId: user.id,
  }));
}

async function hasArticleComments(Comment, article) {
  const count = await Comment.count({ where: { articleId: article.id } });
  return count > 0;
}

async function seedArticleComments(Comment, article, user) {
  if (await hasArticleComments(Comment, article)) {
    return;
  }

  await Comment.bulkCreate(buildSeedComments(article, user));
}

async function seed({ User, Article, Comment }) {
  const user = await findOrCreateSeedUser(User);
  const article = await findOrCreateSeedArticle(Article, user);

  await seedArticleComments(Comment, article, user);
}

module.exports = { seed };
