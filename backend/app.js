const express = require("express");
const cors = require("cors");
const { createCommentsRouter } = require("./routes/comments");
const { errorHandler } = require("./http");

function createApp({ User, Article }) {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use("/api", createCommentsRouter({ User, Article }));

  app.use(errorHandler);

  return app;
}

module.exports = { createApp };
