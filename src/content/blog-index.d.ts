declare module 'virtual:blog-index' {
  import type { ComponentType } from 'react'
  import type { MDXComponents } from 'mdx/types'
  import type { PostMeta } from '@/content/schema'

  export type Picture = {
    sources: Record<string, string>
    img: { src: string; w: number; h: number }
  }
  export type PostCover = { alt: string; hero: Picture; thumb: string; og: string }
  export type Post = PostMeta & {
    cover?: PostCover
    load: () => Promise<{ default: ComponentType<{ components?: MDXComponents }> }>
  }
  export const posts: Post[]
}
