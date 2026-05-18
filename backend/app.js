const express = require("express");
const cors = require("cors");
const { createCommentsRouter } = require("./routes/comments");

function createApp({ User, Article }) {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use("/api", createCommentsRouter({ User, Article }));

  app.use((error, req, res, next) => {
    console.error(error);
    res.status(500).json({ error: "server_error" });
  });

  return app;
}

module.exports = { createApp };
