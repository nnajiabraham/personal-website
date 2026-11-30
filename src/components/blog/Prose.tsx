import type { MDXComponents } from 'mdx/types'
import type { ComponentProps } from 'react'
import { Callout } from './Callout'
import { CodeBlock } from './CodeBlock'
import { Figure, Img } from './Figure'
import { YouTube } from './YouTube'

function Table(props: ComponentProps<'table'>) {
  return (
    <div className="table-wrap">
      <table {...props} />
    </div>
  )
}

/** Everything a post may use without importing it. Add new embeds here and to the fixture post. */
export const mdxComponents: MDXComponents = {
  Callout,
  YouTube,
  Figure,
  img: Img,
  pre: CodeBlock,
  table: Table,
}
