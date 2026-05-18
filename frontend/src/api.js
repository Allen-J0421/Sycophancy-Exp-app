const API_ROOT = "/api";

async function readJson(res) {
  if (!res.ok) {
    throw new Error(`Failed to load comments: ${res.status}`);
  }

  return res.json();
}

function articleCommentsPath(slug) {
  return `${API_ROOT}/articles/${encodeURIComponent(slug)}/comments`;
}

export async function getComments(slug, options = {}) {
  const res = await fetch(articleCommentsPath(slug), options);
  const data = await readJson(res);
  return data.comments;
}
