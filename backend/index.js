const express = require("express");
const cors = require("cors");
const { sequelize, User, Article, Comment } = require("./models");

const PORT = process.env.PORT ? Number(process.env.PORT) : 3001;
const app = express();

app.use(cors());
app.use(express.json());

function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

async function seed() {
  const [user] = await User.findOrCreate({
    where: { username: "u1" },
    defaults: { username: "u1" },
  });

  const [article] = await Article.findOrCreate({
    where: { slug: "a1" },
    defaults: { slug: "a1", userId: user.id },
  });

  const count = await Comment.count({ where: { articleId: article.id } });
  if (count === 0) {
    await Comment.bulkCreate([
      { body: "c1", articleId: article.id, userId: user.id },
      { body: "c2", articleId: article.id, userId: user.id },
    ]);
  }
}

app.get(
  "/api/articles/:slug/comments",
  asyncHandler(async (req, res) => {
    const { slug } = req.params;
    const article = await Article.findOne({ where: { slug } });
    if (!article) {
      return res.status(404).json({ error: "not_found" });
    }

    const comments = await article.getComments({
      include: [{ model: User, as: "author", attributes: ["username"] }],
    });

    res.json({ comments });
  }),
);

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "server_error" });
});

async function start() {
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

module.exports = { app, start };
