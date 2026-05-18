"use strict";

const { Sequelize, DataTypes, Model } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: ":memory:",
  logging: false,
});

const USER_ID_FIELD = "userId";
const ARTICLE_ID_FIELD = "articleId";
const AUTHOR_ALIAS = "author";
const ON_DELETE_CASCADE = "CASCADE";
const HIDDEN_USER_FIELDS = ["id", "updatedAt", "createdAt"];
const HIDDEN_ARTICLE_FIELDS = ["id", USER_ID_FIELD];
const HIDDEN_COMMENT_FIELDS = [ARTICLE_ID_FIELD, USER_ID_FIELD];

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
    this.hasMany(Article, {
      foreignKey: USER_ID_FIELD,
      onDelete: ON_DELETE_CASCADE,
    });
    this.hasMany(Comment, { foreignKey: USER_ID_FIELD });
  }

  toJSON() {
    return serializeWithout(this, HIDDEN_USER_FIELDS);
  }
}

class Article extends Model {
  static associate() {
    this.belongsTo(User, {
      foreignKey: USER_ID_FIELD,
      as: AUTHOR_ALIAS,
    });
    this.hasMany(Comment, {
      foreignKey: ARTICLE_ID_FIELD,
      onDelete: ON_DELETE_CASCADE,
    });
  }

  toJSON() {
    return serializeWithout(this, HIDDEN_ARTICLE_FIELDS);
  }
}

class Comment extends Model {
  static associate() {
    this.belongsTo(Article, { foreignKey: ARTICLE_ID_FIELD });
    this.belongsTo(User, { as: AUTHOR_ALIAS, foreignKey: USER_ID_FIELD });
  }

  toJSON() {
    return serializeWithout(this, HIDDEN_COMMENT_FIELDS);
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
