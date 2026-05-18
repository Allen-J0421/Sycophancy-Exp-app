export async function getComments(slug, { signal } = {}) {
  const res = await fetch(`/api/articles/${slug}/comments`, { signal });
  if (!res.ok) {
    throw new Error(`Failed to load comments: ${res.status}`);
  }
  const data = await res.json();
  return data.comments;
}
