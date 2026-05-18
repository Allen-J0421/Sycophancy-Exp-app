const { sequelize } = require("./database");
const { User, Article, Comment } = require("./models");
const { seed } = require("./seed");
const { createApp } = require("./app");
const { createCommentService } = require("./commentService");

const PORT = 3001;
const listCommentsBySlug = createCommentService({ Article, User });

const app = createApp({ listCommentsBySlug });

async function bootstrap() {
  await sequelize.sync({ alter: true });
  await seed({ User, Article, Comment });
}

async function start() {
  await bootstrap();

  return app.listen(PORT, () =>
    console.log(`Server running on http://localhost:${PORT}`),
  );
}

if (require.main === module) {
  start().catch((error) => {
    console.error("Unable to start:", error);
    process.exit(1);
  });
}

module.exports = { app, bootstrap, seed, start };
