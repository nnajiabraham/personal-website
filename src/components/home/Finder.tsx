import { Link } from '@tanstack/react-router'
import { Fragment, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { Glyph } from '@/components/Glyph'
import { Highlight } from '@/components/Highlight'
import { WorkDetails } from '@/components/WorkDetails'
import { WritingRow } from '@/components/WritingRow'
import type { IndexEntry, IndexGroup } from '@/content/home-index'
import { home } from '@/content/site'
import { ALBUM_PLAY_EVENT } from '@/lib/motion'

type Kind = 'all' | IndexGroup

const KINDS: Kind[] = ['all', 'writing', 'work', 'music']
const LEGEND_KEYS = new Set(['/', 'ArrowUp', 'ArrowDown', 'j', 'k', 'Enter'])
const PRIMARY = 'a.row, button.row, .cover, iframe'
const copy = home.index

const isKind = (value: string): value is IndexGroup =>
  value === 'writing' || value === 'work' || value === 'music'

function subscribeToHash(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

/** `/#work`, `/#writing` and `/#music` preselect a chip. Empty on the server so hydration matches. */
function useHashKind(): IndexGroup | null {
  const hash = useSyncExternalStore(
    subscribeToHash,
    () => window.location.hash.slice(1),
    () => '',
  )
  return isKind(hash) ? hash : null
}

/** Moves the selection bars to the selected row. Snaps when they first appear, slides after that. */
function useSelectionBars(
  listRef: React.RefObject<HTMLDivElement | null>,
  selected: string | null,
) {
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const bars = [...list.querySelectorAll<HTMLElement>('.sel-bg, .sel-bar')]
    const row = selected ? list.querySelector<HTMLElement>(`[data-entry="${selected}"]`) : null
    if (!row) {
      for (const bar of bars) bar.classList.remove('on')
      return
    }
    const place = (snap: boolean) => {
      for (const bar of bars) {
        if (snap) bar.style.transition = 'none'
        bar.style.transform = `translateY(${row.offsetTop}px)`
        bar.style.height = `${row.offsetHeight}px`
        if (snap) {
          void bar.offsetHeight
          bar.style.transition = ''
        }
        bar.classList.add('on')
      }
    }
    place(!bars[0]?.classList.contains('on'))
    const observer = new ResizeObserver(() => place(false))
    observer.observe(list)
    return () => observer.disconnect()
  })
}

function MusicRow({
  playing,
  onPlay,
  tokens,
}: {
  playing: boolean
  onPlay: () => void
  tokens: readonly string[]
}) {
  const { music } = copy
  return (
    <div className="row row--music">
      <span className="kind">
        {copy.kind.music}{' '}
        <span className="eq" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </span>
      <span className="main">
        <span className="t">
          <Highlight text={music.title} tokens={tokens} />
        </span>
        <span className="d">
          {music.description.before}
          <a className="link" href={music.youtubeUrl}>
            {music.description.youtubeLabel}
          </a>
          {music.description.between}
          <a className="link" href={music.artistUrl}>
            {music.description.artistLabel}
          </a>
          {music.description.after}
        </span>
        <span className="credits">{music.meta}</span>
      </span>
      {playing ? (
        <iframe
          src={music.embedUrl}
          title={music.embedTitle}
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        />
      ) : (
        <button className="cover" type="button" aria-label={music.playAriaLabel} onClick={onPlay}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
      )}
    </div>
  )
}

/** The Home index: one mixed list of writing, work and music with a filter box and keyboard selection. */
export function Finder({ entries }: { entries: IndexEntry[] }) {
  const [query, setQuery] = useState('')
  const [chosenKind, setChosenKind] = useState<Kind | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const [focused, setFocused] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(new Set())
  const [playing, setPlaying] = useState(false)
  const [filtered, setFiltered] = useState(false)
  const [pressedKey, setPressedKey] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  const hashKind = useHashKind()
  const kind = chosenKind ?? hashKind ?? 'all'
  const tokens = useMemo(() => query.trim().toLowerCase().split(/\s+/).filter(Boolean), [query])
  const visible = useMemo(
    () =>
      entries.filter(
        (entry) =>
          (kind === 'all' || entry.group === kind) &&
          tokens.every((token) => entry.search.includes(token)),
      ),
    [entries, kind, tokens],
  )
  const isVisible = (id: string | null) =>
    id !== null && visible.some((entry) => entry.id === id) ? id : null
  const selected =
    isVisible(hovered) ?? isVisible(focused) ?? (tokens.length ? (visible[0]?.id ?? null) : null)

  useSelectionBars(listRef, selected)

  useEffect(() => {
    if (hashKind) sectionRef.current?.scrollIntoView()
  }, [hashKind])

  const changeQuery = (value: string) => {
    setQuery(value)
    setFiltered(true)
  }
  const changeKind = (value: Kind) => {
    setChosenKind(value)
    setFiltered(true)
  }
  const toggle = (id: string) =>
    setExpanded((open) => {
      const next = new Set(open)
      if (!next.delete(id)) next.add(id)
      return next
    })
  const play = () => {
    setPlaying(true)
    document.dispatchEvent(new CustomEvent(ALBUM_PLAY_EVENT))
  }

  useEffect(() => {
    const primaryOf = (id: string | undefined) =>
      id
        ? listRef.current
            ?.querySelector<HTMLElement>(`[data-entry="${id}"]`)
            ?.querySelector<HTMLElement>(PRIMARY)
        : null
    const go = (id: string | undefined) => {
      const target = primaryOf(id)
      if (!target) return null
      setHovered(null)
      target.focus()
      target.scrollIntoView({ block: 'nearest' })
      return target
    }
    let release = 0
    const onKeyDown = (e: KeyboardEvent) => {
      if (LEGEND_KEYS.has(e.key)) {
        setPressedKey(e.key)
        window.clearTimeout(release)
        release = window.setTimeout(() => setPressedKey(null), 160)
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const target = e.target as HTMLElement
      const input = inputRef.current
      if (target === input) {
        if (e.key === 'ArrowDown') {
          e.preventDefault()
          go(visible[0]?.id)
        } else if (e.key === 'Enter') {
          e.preventDefault()
          go(selected ?? visible[0]?.id)?.click()
        } else if (e.key === 'Escape') {
          if (query) changeQuery('')
          else input?.blur()
        }
        return
      }
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable) return
      if (e.key === '/') {
        e.preventDefault()
        input?.focus()
        input?.select()
        return
      }
      const down = e.key === 'ArrowDown' || e.key === 'j'
      const up = e.key === 'ArrowUp' || e.key === 'k'
      if (!down && !up) return
      const currentId = target.closest?.<HTMLElement>('[data-entry]')?.dataset.entry
      // Arrow keys outside the list keep scrolling the page.
      if (!currentId && e.key.startsWith('Arrow')) return
      e.preventDefault()
      const i = visible.findIndex((entry) => entry.id === currentId)
      if (down) go(visible[Math.min(i + 1, visible.length - 1)]?.id)
      else if (i <= 0) input?.focus()
      else go(visible[i - 1]?.id)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(release)
    }
  }, [visible, selected, query])

  const entryIdOf = (target: EventTarget | null) =>
    (target as HTMLElement | null)?.closest?.<HTMLElement>('[data-entry]')?.dataset.entry ?? null
  const keycap = (key: string, label: string, ariaLabel?: string) => (
    <kbd className={pressedKey === key ? 'is-down' : undefined} aria-label={ariaLabel}>
      {label}
    </kbd>
  )
  const count =
    visible.length === entries.length
      ? copy.count.all.replace('{n}', String(entries.length))
      : copy.count.filtered
          .replace('{n}', String(visible.length))
          .replace('{total}', String(entries.length))

  return (
    <section className="wrap sheet index" id="index" aria-labelledby="index-title" ref={sectionRef}>
      <h2 id="index-title" className="sr-only">
        {copy.srHeading}
      </h2>

      <div className="finder">
        {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- the whole field is a pointer target for the input it wraps; keyboard users reach the input directly */}
        <div className="field" onClick={() => inputRef.current?.focus()}>
          <svg className="field-icon" viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="5.5" />
            <path d="M12.6 12.6 L17 17" />
          </svg>
          <label className="sr-only" htmlFor="q">
            {copy.search.label}
          </label>
          <input
            id="q"
            ref={inputRef}
            type="search"
            placeholder={copy.search.placeholder}
            autoComplete="off"
            spellCheck={false}
            aria-controls="entries"
            aria-describedby="count keys-legend"
            value={query}
            onChange={(e) => changeQuery(e.target.value)}
          />
          <span className="count mono" id="count" aria-live="polite">
            {count}
          </span>
          <kbd className="hint" aria-hidden="true">
            <span className="k-slash">/</span>
            <span className="k-esc">esc</span>
          </kbd>
        </div>
        <div className="bar">
          <div className="chips" role="group" aria-label={copy.chips.ariaLabel}>
            {KINDS.map((value) => (
              <button
                key={value}
                type="button"
                className="chip"
                aria-pressed={kind === value}
                onClick={() => changeKind(value)}
              >
                {copy.chips[value]}{' '}
                <span className="n">
                  {value === 'all'
                    ? entries.length
                    : entries.filter((entry) => entry.group === value).length}
                </span>
              </button>
            ))}
          </div>
          <p className="legend" id="keys-legend">
            <span>
              {keycap('/', '/')} {copy.legend.filter}
            </span>
            <span>
              {keycap('ArrowUp', '↑', 'Up arrow')}
              {keycap('ArrowDown', '↓', 'Down arrow')} or {keycap('j', 'j')}
              {keycap('k', 'k')} {copy.legend.move}
            </span>
            <span>
              {keycap('Enter', '↵', 'Enter')} {copy.legend.open}
            </span>
          </p>
        </div>
      </div>

      <div className="list" ref={listRef}>
        <span className="sel-bg" aria-hidden="true" />
        <span className="sel-bar" aria-hidden="true" />
        <ul
          className={filtered ? 'entries is-filtered' : 'entries'}
          id="entries"
          onMouseOver={(e) => setHovered(entryIdOf(e.target))}
          onMouseLeave={() => setHovered(null)}
          onFocus={(e) => setFocused(entryIdOf(e.target))}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setFocused(null)
          }}
        >
          {visible.map((entry) => {
            const classes = [
              'entry',
              entry.group === 'music' && 'entry--music',
              entry.id === selected && 'is-sel',
            ]
            if (entry.group === 'music' && playing) classes.push('is-playing')
            return (
              <li
                key={entry.id}
                className={classes.filter(Boolean).join(' ')}
                data-entry={entry.id}
                id={entry.group === 'music' ? 'music' : undefined}
              >
                {entry.group === 'writing' && <WritingRow item={entry.item} tokens={tokens} />}
                {entry.group === 'music' && (
                  <MusicRow playing={playing} onPlay={play} tokens={tokens} />
                )}
                {entry.group === 'work' && (
                  <>
                    <button
                      className="row"
                      type="button"
                      aria-expanded={expanded.has(entry.id)}
                      aria-controls={`${entry.id}-panel`}
                      onClick={() => toggle(entry.id)}
                    >
                      <span className="kind">{copy.kind.work}</span>
                      <span className="main">
                        <span className="t">
                          <Highlight text={entry.work.title} tokens={tokens} />
                        </span>
                        <span className="d">
                          <Highlight text={entry.work.summary} tokens={tokens} />
                        </span>
                      </span>
                      <span className="meta">
                        <span>{entry.work.meta[0]}</span>
                        <span>{entry.work.meta[1]}</span>
                      </span>
                      <Glyph kind="plus" />
                    </button>
                    <div className="panel" id={`${entry.id}-panel`}>
                      <div>
                        <WorkDetails entry={entry.work} tokens={tokens} />
                      </div>
                    </div>
                  </>
                )}
              </li>
            )
          })}
        </ul>
        {visible.length === 0 && (
          <p className="empty">
            {copy.empty.prefix}{' '}
            {copy.empty.suggestions.map((suggestion, i, all) => (
              <Fragment key={suggestion}>
                {i > 0 && (i === all.length - 1 ? ', or ' : ', ')}
                <button
                  type="button"
                  className="try"
                  onClick={() => {
                    changeQuery(suggestion)
                    changeKind('all')
                    inputRef.current?.focus()
                  }}
                >
                  {suggestion}
                </button>
              </Fragment>
            ))}
            .
          </p>
        )}
      </div>

      <p className="footnote">
        <span className="stamp">{copy.footnote.stamp}</span>
        <span>{copy.footnote.text}</span>
        <span className="more">
          <Link className="link" to={copy.moreWork.to}>
            {copy.moreWork.label}
          </Link>
          <Link className="link" to={copy.moreWriting.to}>
            {copy.moreWriting.label}
          </Link>
        </span>
      </p>
    </section>
  )
}
