import { HeadContent, Outlet, Scripts, createRootRoute, useLocation } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import displayFont from '@fontsource-variable/red-hat-display/files/red-hat-display-latin-wght-normal.woff2?url'
import textFont from '@fontsource-variable/red-hat-text/files/red-hat-text-latin-wght-normal.woff2?url'
import { Contour } from '@/components/Contour'
import { Footer } from '@/components/Footer'
import { Nav } from '@/components/Nav'
import { NotFound } from '@/components/NotFound'
import { site } from '@/content/site'
import appCss from '@/styles/app.css?url'

const fontPreload = (href: string) => ({
  rel: 'preload',
  as: 'font',
  type: 'font/woff2',
  href,
  crossOrigin: 'anonymous' as const,
})

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#F5F0E6' },
      { name: 'author', content: site.name },
    ],
    links: [
      fontPreload(displayFont),
      fontPreload(textFont),
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', type: 'image/svg+xml', href: '/an-favicon.svg' },
      { rel: 'alternate', type: 'application/rss+xml', title: site.name, href: site.rss.url },
    ],
  }),
  shellComponent: Document,
  component: Layout,
  notFoundComponent: NotFound,
})

/** Column width of the nav and footer, matched to the page's main column. */
function widthClassFor(pathname: string) {
  if (pathname === '/') return ''
  if (/^\/blog\/(?!tags\/)[^/]+\/?$/.test(pathname)) return 'wrap--wide'
  return 'wrap--read'
}

function Document({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        {/* Marks the document as scripted before first paint, so no-JS visitors keep work panels open. */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

function Layout() {
  const pathname = useLocation({ select: (location) => location.pathname })
  const widthClass = widthClassFor(pathname)
  return (
    <>
      <a className="skip" href="#main">
        {site.skipLink}
      </a>
      <Contour />
      <Nav widthClass={widthClass} />
      <main id="main">
        <Outlet />
      </main>
      <Footer widthClass={widthClass} showContact={!pathname.startsWith('/contact')} />
    </>
  )
}
