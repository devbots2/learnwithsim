import { getCollection } from 'astro:content';

export async function getSections() {
  return (await getCollection('sections')).sort((a, b) => a.data.order - b.data.order);
}
export async function getPosts() {
  const posts = await getCollection('blog', (p) => !p.data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' });
