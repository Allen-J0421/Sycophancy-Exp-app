const DEFAULT_SEED = {
  user: { username: "u1" },
  article: { slug: "a1" },
  comments: [{ body: "c1" }, { body: "c2" }],
};

async function seed({ User, Article, Comment }, seedData = DEFAULT_SEED) {
  const [user] = await User.findOrCreate({
    where: { username: seedData.user.username },
    defaults: seedData.user,
  });

  const [article] = await Article.findOrCreate({
    where: { slug: seedData.article.slug },
    defaults: { ...seedData.article, userId: user.id },
  });

  const count = await Comment.count({ where: { articleId: article.id } });
  if (count !== 0) return;

  await Comment.bulkCreate(
    seedData.comments.map((comment) => ({
      ...comment,
      articleId: article.id,
      userId: user.id,
    })),
  );
}

module.exports = { seed };
