import { createFileRoute } from '@tanstack/react-router'
import { renderLlms } from '@/lib/feeds'

export const Route = createFileRoute('/llms.txt')({
  server: {
    handlers: {
      GET: () =>
        new Response(renderLlms(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }),
    },
  },
})
