import { Fragment } from 'react'

/** Renders `text` with every occurrence of the filter tokens wrapped in <mark>. */
export function Highlight({ text, tokens }: { text: string; tokens: readonly string[] }) {
  if (!tokens.length) return text
  const lower = text.toLowerCase()
  const ranges: [number, number][] = []
  for (const token of tokens)
    for (let i = lower.indexOf(token); token && i > -1; i = lower.indexOf(token, i + token.length))
      ranges.push([i, i + token.length])
  if (!ranges.length) return text
  ranges.sort((a, b) => a[0] - b[0])

  const parts: React.ReactNode[] = []
  let at = 0
  for (const [from, to] of ranges) {
    const start = Math.max(from, at)
    if (start >= to) continue
    parts.push(
      <Fragment key={`t${at}`}>{text.slice(at, start)}</Fragment>,
      <mark key={`m${start}`}>{text.slice(start, to)}</mark>,
    )
    at = to
  }
  parts.push(<Fragment key="rest">{text.slice(at)}</Fragment>)
  return parts
}
