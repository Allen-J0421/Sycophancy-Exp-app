const express = require("express");
const cors = require("cors");
const { sequelize } = require("./database");
const { User, Article, Comment } = require("./models");
const { seed } = require("./seed");
const { getCommentsBySlug } = require("./comments");
const { serializeComments } = require("./serializers");

const PORT = 3001;
const app = express();

app.use(cors());

app.get("/api/articles/:slug/comments", async (req, res) => {
  try {
    const comments = await getCommentsBySlug({
      Article,
      User,
      slug: req.params.slug,
    });
    if (!comments) {
      return res.status(404).json({ error: "not_found" });
    }

    res.json({ comments: serializeComments(comments) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "server_error" });
  }
});

async function bootstrap() {
  await sequelize.sync({ alter: true });
  await seed({ User, Article, Comment });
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
