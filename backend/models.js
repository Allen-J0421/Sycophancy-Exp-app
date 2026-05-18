"use strict";

const { Sequelize, DataTypes, Model } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: ":memory:",
  logging: false,
});

const hiddenUserFields = ["id", "updatedAt", "createdAt"];
const hiddenArticleFields = ["id", "userId"];
const hiddenCommentFields = ["articleId", "userId"];

function modelOptions(modelName) {
  return { sequelize, modelName };
}

function serializeWithout(model, fields) {
  const data = { ...model.get() };
  fields.forEach((field) => {
    delete data[field];
  });
  return data;
}

function associateModels(models) {
  models.forEach((model) => model.associate());
}

class User extends Model {
  static associate() {
    this.hasMany(Article, { foreignKey: "userId", onDelete: "CASCADE" });
    this.hasMany(Comment, { foreignKey: "userId" });
  }

  toJSON() {
    return serializeWithout(this, hiddenUserFields);
  }
}

class Article extends Model {
  static associate() {
    this.belongsTo(User, { foreignKey: "userId", as: "author" });
    this.hasMany(Comment, { foreignKey: "articleId", onDelete: "CASCADE" });
  }

  toJSON() {
    return serializeWithout(this, hiddenArticleFields);
  }
}

class Comment extends Model {
  static associate() {
    this.belongsTo(Article, { foreignKey: "articleId" });
    this.belongsTo(User, { as: "author", foreignKey: "userId" });
  }

  toJSON() {
    return serializeWithout(this, hiddenCommentFields);
  }
}

User.init(
  { username: DataTypes.STRING },
  modelOptions("User"),
);

Article.init(
  { slug: DataTypes.STRING },
  modelOptions("Article"),
);

Comment.init(
  {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER,
    },
    body: DataTypes.TEXT,
  },
  modelOptions("Comment"),
);

associateModels([User, Article, Comment]);

module.exports = { sequelize, User, Article, Comment };
