const express = require("express");
const cors = require("cors");
const { sequelize, User, Article, Comment } = require("./models");
const { createCommentsRouter } = require("./comments");
const { seed: seedDatabase } = require("./seed");

const PORT = 3001;

function createApp() {
  const app = express();

  app.use(cors());
  app.use(createCommentsRouter({ Article, User }));

  return app;
}

function seed() {
  return seedDatabase({ User, Article, Comment });
}

async function start() {
  const app = createApp();

  await sequelize.sync({ alter: true });
  await seed();
  app.listen(PORT, () =>
    console.log(`Server running on http://localhost:${PORT}`),
  );
}

if (require.main === module) {
  start().catch((error) => {
    console.error("Unable to start:", error);
    process.exit(1);
  });
}

module.exports = { createApp, seed, start };
