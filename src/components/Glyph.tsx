const PATHS = {
  arrow: 'M3 8 H13 M9 4 L13 8 L9 12',
  external: 'M5 11 L11 5 M6 5 H11 V10',
  plus: 'M8 3 V13 M3 8 H13',
}

const CLASSES = { arrow: 'glyph arrow-g', external: 'glyph arrow-x', plus: 'glyph plus' }

export function Glyph({ kind }: { kind: keyof typeof PATHS }) {
  return (
    <svg className={CLASSES[kind]} viewBox="0 0 16 16" aria-hidden="true">
      <path d={PATHS[kind]} />
    </svg>
  )
}
