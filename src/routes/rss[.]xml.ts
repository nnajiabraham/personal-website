import { createFileRoute } from '@tanstack/react-router'
import { renderRss } from '@/lib/feeds'

export const Route = createFileRoute('/rss.xml')({
  server: {
    handlers: {
      GET: () =>
        new Response(renderRss(), {
          headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
        }),
    },
  },
})
