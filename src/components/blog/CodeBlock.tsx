import { useRef, useState, type ComponentProps } from 'react'
import { site } from '@/content/site'

/** Wraps the static Shiki <pre> with a language bar and a copy button (M7). */
export function CodeBlock(props: ComponentProps<'pre'> & { 'data-language'?: string }) {
  const ref = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard?.writeText(ref.current?.innerText ?? '').catch(() => undefined)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1200)
  }
  return (
    <div className="codeblock">
      <div className="codebar">
        <span>{props['data-language'] ?? 'text'}</span>
        <button className={copied ? 'copy is-done' : 'copy'} type="button" onClick={copy}>
          {copied ? site.ui.copied : site.ui.copy}
        </button>
      </div>
      <pre {...props} ref={ref} />
    </div>
  )
}
