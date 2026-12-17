import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';
import { readingMinutes } from './i18n';

export type Post = CollectionEntry<'posts'>;

// Drafts never reach the real site. The private preview build shows them, marked as drafts,
// so Salim can read them in place before approving.
const showDrafts = process.env.PREVIEW_BUILD === '1';

export async function getPosts(lang: Lang) {
  const all = await getCollection('posts', (p) => p.data.lang === lang && (showDrafts || !p.data.draft));
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || (b.data.part ?? 0) - (a.data.part ?? 0));
}

export async function counterpart(post: Post) {
  const other = post.data.lang === 'en' ? 'tr' : 'en';
  const list = await getCollection('posts', (p) => p.data.lang === other && p.data.translationKey === post.data.translationKey && (showDrafts || !p.data.draft));
  return list[0];
}

export const minutes = (p: Post) => readingMinutes(p.body ?? '');
