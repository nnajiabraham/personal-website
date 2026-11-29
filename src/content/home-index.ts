import { getFeaturedWriting, type WritingItem } from './index'
import { home } from './site'
import { work, type WorkEntry } from './work'

export type IndexGroup = 'writing' | 'work' | 'music'

/** One row of the Home index. `search` is the lowercased text the filter box matches against. */
export type IndexEntry = { id: string; search: string } & (
  | { group: 'writing'; item: WritingItem }
  | { group: 'work'; work: WorkEntry }
  | { group: 'music' }
)

const searchable = (...parts: (string | readonly string[])[]) =>
  parts.flat().join(' ').toLowerCase().replace(/\s+/g, ' ')

function writingEntry(item: WritingItem): IndexEntry {
  const search =
    item.source === 'post'
      ? searchable('writing', item.post.template, item.post.title, item.post.description, item.post.tags)
      : searchable('writing external', item.entry.kind, item.entry.title, item.entry.description, item.entry.publication, item.entry.tags)
  return { group: 'writing', id: `writing-${item.id}`, search, item }
}

function workEntry(entry: WorkEntry): IndexEntry {
  return {
    group: 'work',
    id: `work-${entry.id}`,
    search: searchable('work', entry.title, entry.summary, entry.meta, entry.problem, entry.did, entry.outcome, entry.tags),
    work: entry,
  }
}

export function getHomeEntries(): IndexEntry[] {
  const { music, order, recentPosts } = home.index
  const queues: Record<IndexGroup, IndexEntry[]> = {
    writing: getFeaturedWriting(recentPosts).map(writingEntry),
    work: work.filter((entry) => entry.featured).map(workEntry),
    music: [{ group: 'music', id: 'music', search: searchable('music', music.title, music.meta, music.search) }],
  }
  const ordered = order.flatMap((group) => queues[group].splice(0, 1))
  return [...ordered, ...queues.writing, ...queues.work, ...queues.music]
}
