const express = require("express");
const { createCommentsRouter } = require("./comments");

function createApiRouter({ User, Article }) {
  const router = express.Router();
  router.use(createCommentsRouter({ User, Article }));
  return router;
}

module.exports = { createApiRouter };
