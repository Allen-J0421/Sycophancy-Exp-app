const express = require("express");
const cors = require("cors");
const { sequelize, User, Article, Comment } = require("./models");

const PORT = 3001;
const app = express();

app.use(cors());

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

app.get("/api/articles/:slug/comments", async (req, res) => {
  try {
    const { slug } = req.params;
    const article = await Article.findOne({ where: { slug } });
    if (!article) {
      return res.status(404).json({ error: "not_found" });
    }

    const comments = await article.getComments({
      include: [{ model: User, as: "author", attributes: ["username"] }],
    });

    res.json({ comments });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "server_error" });
  }
});

(async () => {
  try {
    await sequelize.sync({ alter: true });
    await seed();
    app.listen(PORT, () =>
      console.log(`Server running on http://localhost:${PORT}`),
    );
  } catch (error) {
    console.error("Unable to start:", error);
    process.exit(1);
  }
})();
