const express = require("express");
const cors = require("cors");

function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

function createApp({ User, Article }) {
  const app = express();

  app.use(cors());
  app.use(express.json());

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

  return app;
}

module.exports = { createApp };
