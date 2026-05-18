const express = require("express");

const COMMENTS_ROUTE = "/api/articles/:slug/comments";

function createCommentsRouter({ Article, User }) {
  const router = express.Router();
  const authorInclude = [
    { model: User, as: "author", attributes: ["username"] },
  ];

  async function getCommentsForArticle(slug) {
    const article = await Article.findOne({ where: { slug } });
    if (!article) {
      return null;
    }

    return article.getComments({ include: authorInclude });
  }

  router.get(COMMENTS_ROUTE, async (req, res) => {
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
  });

  return router;
}

module.exports = { createCommentsRouter };
