const express = require("express");
const cors = require("cors");
const { sequelize, User, Article, Comment } = require("./models");

const PORT = 3001;
const app = express();
const DEFAULT_USER = { username: "u1" };
const DEFAULT_ARTICLE = { slug: "a1" };
const DEFAULT_COMMENT_BODIES = ["c1", "c2"];
const COMMENT_INCLUDE = [
  { model: User, as: "author", attributes: ["username"] },
];

app.use(cors());

async function seed() {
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

async function getCommentsBySlug(slug) {
  const article = await Article.findOne({ where: { slug } });
  if (!article) {
    return null;
  }

  return article.getComments({
    include: COMMENT_INCLUDE,
  });
}

app.get("/api/articles/:slug/comments", async (req, res) => {
  try {
    const comments = await getCommentsBySlug(req.params.slug);
    if (!comments) {
      return res.status(404).json({ error: "not_found" });
    }

    res.json({ comments });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "server_error" });
  }
});

async function bootstrap() {
  await sequelize.sync({ alter: true });
  await seed();
}

async function start() {
  await bootstrap();

  return app.listen(PORT, () =>
    console.log(`Server running on http://localhost:${PORT}`),
  );
}

if (require.main === module) {
  start().catch((error) => {
    console.error("Unable to start:", error);
    process.exit(1);
  });
}

module.exports = { app, bootstrap, seed, start };
