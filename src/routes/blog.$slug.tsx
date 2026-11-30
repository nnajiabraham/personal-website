import { createFileRoute, notFound } from '@tanstack/react-router'
import { Suspense, lazy, type ComponentType, type LazyExoticComponent } from 'react'
import type { MDXComponents } from 'mdx/types'
import { PostLayout } from '@/components/blog/PostLayout'
import { mdxComponents } from '@/components/blog/Prose'
import { getPost, getPosts } from '@/content'
import { postHead } from '@/lib/seo'

export const Route = createFileRoute('/blog/$slug')({
  // The loader only proves the slug exists. Returning the post would serialise it into the page a second time.
  loader: ({ params }) => {
    if (!getPost(params.slug)) throw notFound()
  },
  head: ({ params }) => {
    const post = getPost(params.slug)
    return post ? postHead(post) : {}
  },
  component: PostPage,
})

// One lazy component per post, created once at module load so React keeps each identity across renders.
const bodies: Record<
  string,
  LazyExoticComponent<ComponentType<{ components?: MDXComponents }>>
> = Object.fromEntries(getPosts().map((post) => [post.slug, lazy(post.load)]))

function PostPage() {
  const { slug } = Route.useParams()
  const post = getPost(slug)
  if (!post) throw notFound()
  const Body = bodies[slug]
  if (!Body) throw notFound()
  return (
    <PostLayout post={post}>
      <Suspense fallback={null}>
        <Body components={mdxComponents} />
      </Suspense>
    </PostLayout>
  )
}
