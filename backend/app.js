const express = require("express");
const cors = require("cors");

function createApp({ getCommentsBySlug, serializeComments }) {
  const app = express();

  app.use(cors());

  app.get("/api/articles/:slug/comments", async (req, res) => {
    try {
      const comments = await getCommentsBySlug(req.params.slug);
      if (!comments) {
        return res.status(404).json({ error: "not_found" });
      }

      res.json({ comments: serializeComments(comments) });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "server_error" });
    }
  });

  return app;
}

module.exports = { createApp };
