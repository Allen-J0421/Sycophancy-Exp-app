const { sequelize, User, Article, Comment } = require("./models");
const { createApp } = require("./app");
const { seed } = require("./seed");

function normalizePort(value) {
  const port = Number(value);
  if (!Number.isInteger(port) || port <= 0) {
    throw new Error(`Invalid port: ${value}`);
  }
  return port;
}

function defaultPort() {
  return process.env.PORT == null ? 3001 : normalizePort(process.env.PORT);
}

const app = createApp({ User, Article });

async function start({ port = defaultPort() } = {}) {
  await sequelize.sync({ alter: true });
  await seed({ User, Article, Comment });

  return new Promise((resolve, reject) => {
    const server = app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
      resolve(server);
    });

    server.on("error", reject);
  });
}

module.exports = { app, start };
