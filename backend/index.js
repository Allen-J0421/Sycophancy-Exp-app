const express = require("express");
const cors = require("cors");
const { sequelize, User, Article, Comment } = require("./models");

const PORT = 3001;
const COMMENTS_ROUTE = "/api/articles/:slug/comments";
const COMMENT_AUTHOR_INCLUDE = [
  { model: User, as: "author", attributes: ["username"] },
];
const SEED_USERNAME = "u1";
const SEED_ARTICLE_SLUG = "a1";
const SEED_COMMENT_BODIES = ["c1", "c2"];

function createApp() {
  const app = express();

  app.use(cors());
  app.get(COMMENTS_ROUTE, handleCommentsRequest);

  return app;
}

async function seed() {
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

async function getCommentsForArticle(slug) {
  const article = await Article.findOne({ where: { slug } });
  if (!article) {
    return null;
  }

  return article.getComments({ include: COMMENT_AUTHOR_INCLUDE });
}

async function handleCommentsRequest(req, res) {
  try {
    const comments = await getCommentsForArticle(req.params.slug);
    if (!comments) {
      return res.status(404).json({ error: "not_found" });
    }

    res.json({ comments });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "server_error" });
  }
}

async function start() {
  const app = createApp();

  await sequelize.sync({ alter: true });
  await seed();
  app.listen(PORT, () =>
    console.log(`Server running on http://localhost:${PORT}`),
  );
}

if (require.main === module) {
  start().catch((error) => {
    console.error("Unable to start:", error);
    process.exit(1);
  });
}

module.exports = { createApp, seed, start };
