import { Link } from '@tanstack/react-router'
import { useEffect } from 'react'
import { notFound } from '@/content/site'

export function NotFound() {
  // Unknown URLs match no route after hydration, so no route head supplies a title.
  useEffect(() => {
    document.title = notFound.meta.title
  }, [])

  return (
    <section className="wrap wrap--read sheet page-head not-found">
      <p className="mono">{notFound.eyebrow}</p>
      <h1>{notFound.heading}</h1>
      <p className="lede">{notFound.body}</p>
      <div className="actions">
        <Link className="btn btn-ink" to={notFound.cta.to}>
          <span>{notFound.cta.label}</span>
        </Link>
      </div>
    </section>
  )
}
