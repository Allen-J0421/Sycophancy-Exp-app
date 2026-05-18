const API_ROOT = "/api";

function articleCommentsPath(slug) {
  return `${API_ROOT}/articles/${slug}/comments`;
}

export async function getComments(slug) {
  const res = await fetch(articleCommentsPath(slug));
  if (!res.ok) {
    throw new Error(`Failed to load comments: ${res.status}`);
  }
  const data = await res.json();
  return data.comments;
}
