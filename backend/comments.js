const express = require("express");

const COMMENTS_ROUTE = "/:slug/comments";
const AUTHOR_ATTRIBUTES = ["username"];
const HTTP_NOT_FOUND = 404;
const HTTP_SERVER_ERROR = 500;
const ERROR_NOT_FOUND = "not_found";
const ERROR_SERVER = "server_error";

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
        return sendApiError(res, HTTP_NOT_FOUND, ERROR_NOT_FOUND);
      }

      res.json({ comments });
    } catch (error) {
      console.error(error);
      return sendApiError(res, HTTP_SERVER_ERROR, ERROR_SERVER);
    }
  }

  router.get(COMMENTS_ROUTE, handleCommentsRequest);

  return router;
}

module.exports = { createCommentsRouter };
