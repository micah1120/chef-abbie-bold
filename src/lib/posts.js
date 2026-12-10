export const POSTS = [];

export function getPublishedPosts() {
  return [...POSTS].sort((a, b) => String(b.published_date).localeCompare(String(a.published_date)));
}

export function getPostBySlug(slug) {
  return POSTS.find((post) => post.slug === slug && post.published) ?? null;
}
