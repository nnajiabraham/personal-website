import { createFileRoute } from '@tanstack/react-router'
import { TagChips, WritingList } from '@/components/blog/WritingList'
import { getTags, getWriting } from '@/content'
import { blog } from '@/content/site'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/blog/')({
  head: () => pageHead({ ...blog.meta, path: '/blog/' }),
  component: BlogIndexPage,
})

function BlogIndexPage() {
  return (
    <>
      <header className="wrap wrap--read sheet page-head">
        <p className="mono">{blog.eyebrow}</p>
        <h1>{blog.heading}</h1>
        <p className="lede">{blog.intro}</p>
        <p className="page-links">
          <a className="link" href={blog.rss.href}>
            {blog.rss.label}
          </a>
        </p>
      </header>
      <section className="wrap wrap--read sheet page-sec">
        <TagChips tags={getTags()} />
        <WritingList items={getWriting()} />
      </section>
    </>
  )
}
