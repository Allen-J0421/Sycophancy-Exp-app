export async function getComments(slug, options = {}) {
  const res = await fetch(`/api/articles/${slug}/comments`, options);
  if (!res.ok) {
    throw new Error(`Failed to load comments: ${res.status}`);
  }
  const data = await res.json();
  return data.comments;
}
