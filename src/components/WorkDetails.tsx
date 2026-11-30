import { projects } from '@/content/site'
import type { WorkEntry } from '@/content/work'
import { Highlight } from './Highlight'

const NO_TOKENS: readonly string[] = []

/** Problem, what I did, outcome, and tags for one work entry. */
export function WorkDetails({
  entry,
  tokens = NO_TOKENS,
}: {
  entry: WorkEntry
  tokens?: readonly string[]
}) {
  const rows = [
    [projects.field.problem, entry.problem],
    [projects.field.did, entry.did],
    [projects.field.outcome, entry.outcome],
  ] as const
  return (
    <>
      <dl className="pwo">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <ul className="tags">
        {entry.tags.map((tag) => (
          <li className="tag" key={tag}>
            <Highlight text={tag} tokens={tokens} />
          </li>
        ))}
      </ul>
    </>
  )
}
