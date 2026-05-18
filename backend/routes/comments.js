const express = require("express");

function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

function createCommentsRouter({ User, Article }) {
  const router = express.Router();

  router.get(
    "/articles/:slug/comments",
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

  return router;
}

module.exports = { createCommentsRouter };
