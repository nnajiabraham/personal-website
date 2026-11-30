import { createFileRoute } from '@tanstack/react-router'
import { NotFound } from '@/components/NotFound'
import { notFound } from '@/content/site'
import { pageHead } from '@/lib/seo'

/** Prerendered to /404.html. Unknown URLs at runtime render the same component with a 404 status. */
export const Route = createFileRoute('/404')({
  head: () => pageHead({ ...notFound.meta, path: '/404', noindex: true }),
  component: NotFound,
})
