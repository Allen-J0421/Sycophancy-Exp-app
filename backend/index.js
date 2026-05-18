const express = require("express");
const cors = require("cors");
const { sequelize, User, Article, Comment } = require("./models");
const { createCommentsRouter } = require("./comments");
const { seed: seedDatabase } = require("./seed");

const DEFAULT_PORT = 3001;
const ARTICLES_API_ROUTE = "/api/articles";

function createApp() {
  const app = express();

  app.use(cors());
  app.use(ARTICLES_API_ROUTE, createCommentsRouter({ Article, User }));

  return app;
}

function seed() {
  return seedDatabase({ User, Article, Comment });
}

async function prepareDatabase() {
  await sequelize.sync({ alter: true });
  await seed();
}

function serverUrl(port) {
  return `http://localhost:${port}`;
}

function listen(app, port) {
  return app.listen(port, () =>
    console.log(`Server running on ${serverUrl(port)}`),
  );
}

async function start({ port = DEFAULT_PORT } = {}) {
  const app = createApp();

  await prepareDatabase();
  return listen(app, port);
}

if (require.main === module) {
  start().catch((error) => {
    console.error("Unable to start:", error);
    process.exit(1);
  });
}

module.exports = { createApp, seed, start };
