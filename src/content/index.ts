import { posts, type Post } from 'virtual:blog-index'
import { externalWriting, type ExternalWriting } from './writing'

export type { Post, PostCover } from 'virtual:blog-index'

/** The only module allowed to import `virtual:blog-index`. Posts arrive sorted newest first. */
export const getPosts = (): Post[] => posts

export const getPost = (slug: string): Post | undefined => posts.find((post) => post.slug === slug)

export function getTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>()
  for (const post of posts) for (const tag of post.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1)
  return [...counts].map(([tag, count]) => ({ tag, count })).sort((a, b) => a.tag.localeCompare(b.tag))
}

export const getPostsByTag = (tag: string): Post[] => posts.filter((post) => post.tags.includes(tag))

/** `previous` is the older neighbour, `next` the newer one. */
export function getAdjacentPosts(slug: string): { previous?: Post; next?: Post } {
  const i = posts.findIndex((post) => post.slug === slug)
  return i < 0 ? {} : { previous: posts[i + 1], next: posts[i - 1] }
}

export function getSeriesPosts(name: string): Post[] {
  return posts
    .filter((post) => post.series?.name === name)
    .sort((a, b) => a.series!.part - b.series!.part)
}

/** One row in a writing list: a post on this site, or a piece published elsewhere. */
export type WritingItem =
  | { source: 'post'; id: string; date: string; post: Post }
  | { source: 'external'; id: string; date: string; entry: ExternalWriting }

const byNewest = (a: WritingItem, b: WritingItem) => b.date.localeCompare(a.date)

const externalItems = (): WritingItem[] =>
  externalWriting.map((entry) => ({ source: 'external', id: entry.id, date: entry.publishedAt, entry }))

const postItems = (list: Post[]): WritingItem[] =>
  list.map((post) => ({ source: 'post', id: post.slug, date: post.date, post }))

export const getWriting = (): WritingItem[] => [...externalItems(), ...postItems(posts)].sort(byNewest)

export const getFeaturedWriting = (recentPosts: number): WritingItem[] =>
  [...externalItems(), ...postItems(posts.slice(0, recentPosts))].sort(byNewest)
