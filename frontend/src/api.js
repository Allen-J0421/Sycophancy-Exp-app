const API_ROOT = "/api";
const COMMENTS_LOAD_ERROR = "Failed to load comments";

async function readCommentsJson(res) {
  if (!res.ok) {
    throw new Error(`${COMMENTS_LOAD_ERROR}: ${res.status}`);
  }

  return res.json();
}

function articleCommentsPath(slug) {
  return `${API_ROOT}/articles/${encodeURIComponent(slug)}/comments`;
}

export async function getComments(slug, options = {}) {
  const res = await fetch(articleCommentsPath(slug), options);
  const data = await readCommentsJson(res);
  return data.comments;
}
