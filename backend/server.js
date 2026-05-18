const { sequelize, User, Article, Comment } = require("./models");
const { createApp } = require("./app");
const { seed } = require("./seed");

const DEFAULT_PORT = process.env.PORT ? Number(process.env.PORT) : 3001;

const app = createApp({ User, Article });

async function start({ port = DEFAULT_PORT } = {}) {
  await sequelize.sync({ alter: true });
  await seed({ User, Article, Comment });

  return new Promise((resolve) => {
    const server = app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
      resolve(server);
    });
  });
}

module.exports = { app, start };
