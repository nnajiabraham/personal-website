import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { TagChips, WritingList } from '@/components/blog/WritingList'
import { getPostsByTag, getTags } from '@/content'
import { blog, site } from '@/content/site'
import { pageHead } from '@/lib/seo'

const headingFor = (tag: string) => blog.tag.heading.replace('{tag}', tag)

export const Route = createFileRoute('/blog/tags/$tag')({
  loader: ({ params }) => {
    if (!getPostsByTag(params.tag).length) throw notFound()
  },
  head: ({ params }) =>
    pageHead({
      title: `${headingFor(params.tag)} · ${site.name}`,
      description: `Posts by ${site.name} tagged ${params.tag}.`,
      path: `/blog/tags/${params.tag}/`,
    }),
  component: TagPage,
})

function TagPage() {
  const { tag } = Route.useParams()
  const items = getPostsByTag(tag).map((post) => ({
    source: 'post' as const,
    id: post.slug,
    date: post.date,
    post,
  }))
  return (
    <>
      <header className="wrap wrap--read sheet page-head">
        <Link className="mono link back" to="/blog/">
          <span className="arrow arrow--back" aria-hidden="true">
            ←
          </span>{' '}
          {blog.tag.back}
        </Link>
        <h1>{headingFor(tag)}</h1>
      </header>
      <section className="wrap wrap--read sheet page-sec">
        <TagChips tags={getTags()} current={tag} />
        <WritingList items={items} />
      </section>
    </>
  )
}
