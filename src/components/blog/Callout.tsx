import type { ReactNode } from 'react'

const LABELS = { note: 'Note', tip: 'Tip', warn: 'Warn' }

export function Callout({
  kind = 'note',
  title,
  children,
}: {
  kind?: keyof typeof LABELS
  title?: string
  children: ReactNode
}) {
  return (
    <aside className={`callout callout-${kind}`}>
      <span className="kind">{LABELS[kind]}</span>
      <div>
        {title && <p className="callout-title">{title}</p>}
        {children}
      </div>
    </aside>
  )
}
