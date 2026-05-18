const express = require("express");
const cors = require("cors");
const { createApiRouter } = require("./routes");
const { errorHandler } = require("./http");

function createApp({ User, Article }) {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use("/api", createApiRouter({ User, Article }));

  app.use(errorHandler);

  return app;
}

module.exports = { createApp };
