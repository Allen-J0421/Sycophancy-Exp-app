const express = require("express");

const COMMENTS_ROUTE = "/api/articles/:slug/comments";
const AUTHOR_ATTRIBUTES = ["username"];

function sendApiError(res, status, error) {
  return res.status(status).json({ error });
}

function createCommentsRouter({ Article, User }) {
  const router = express.Router();
  const authorInclude = [
    { model: User, as: "author", attributes: AUTHOR_ATTRIBUTES },
  ];

  async function getCommentsForArticle(slug) {
    const article = await Article.findOne({ where: { slug } });
    if (!article) {
      return null;
    }

    return article.getComments({ include: authorInclude });
  }

  async function handleCommentsRequest(req, res) {
    try {
      const comments = await getCommentsForArticle(req.params.slug);
      if (!comments) {
        return sendApiError(res, 404, "not_found");
      }

      res.json({ comments });
    } catch (error) {
      console.error(error);
      return sendApiError(res, 500, "server_error");
    }
  }

  router.get(COMMENTS_ROUTE, handleCommentsRequest);

  return router;
}

module.exports = { createCommentsRouter };
