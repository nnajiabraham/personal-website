import { useEffect, useRef } from 'react'

/** Marching-squares edge pairs per cell case. Digits name the cell edges: 0 top, 1 right, 2 bottom, 3 left. */
const EDGES = [
  '',
  '32',
  '21',
  '31',
  '01',
  '0132',
  '02',
  '30',
  '30',
  '02',
  '3021',
  '01',
  '31',
  '21',
  '32',
  '',
]

function hash(x: number, y: number, z: number) {
  let n = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1440662683)) | 0
  n = Math.imul(n ^ (n >>> 13), 1274126177)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}

const smooth = (t: number) => t * t * (3 - 2 * t)

function noise(x: number, y: number, z: number) {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const zi = Math.floor(z)
  const xf = smooth(x - xi)
  const yf = smooth(y - yi)
  const zf = smooth(z - zi)
  const layer = (k: number) => {
    const a = hash(xi, yi, k)
    const b = hash(xi + 1, yi, k)
    const c = hash(xi, yi + 1, k)
    const e = hash(xi + 1, yi + 1, k)
    return a + (b - a) * xf + (c - a + (e - c - b + a) * xf) * yf
  }
  const p = layer(zi)
  return p + (layer(zi + 1) - p) * zf
}

/**
 * The page background: faint topographic contours over slow value noise.
 * A fine pointer raises a small hill. Draws one still frame under reduced motion
 * and stops animating while the tab is hidden or the canvas is off screen.
 */
export function Contour() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return

    const styles = getComputedStyle(document.documentElement)
    const token = (name: string) => styles.getPropertyValue(name).trim()
    const rgb = (hex: string) =>
      [0, 2, 4].map((i) => parseInt(hex.replace('#', '').slice(i, i + 2), 16))
    const inkRgb = rgb(token('--color-ink'))
    const paperRgb = rgb(token('--color-paper'))
    const mix = (p: number) =>
      `rgb(${inkRgb.map((v, i) => Math.round(v * p + paperRgb[i]! * (1 - p))).join(',')})`
    const minor = mix(0.09)
    const major = mix(0.16)
    const ink = token('--color-ink')
    const accent = token('--color-accent')

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const cell = fine ? 9 : 12
    const frameGap = fine ? 33 : 50
    const start0 = performance.now()
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, a: 0, ta: 0, seen: false }
    let width = 0
    let height = 0
    let dpr = 1
    let cols = 0
    let rows = 0
    let field = new Float32Array(0)
    let raf = 0
    let last = 0
    let onscreen = true

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = cv!.clientWidth
      height = cv!.clientHeight
      cv!.width = width * dpr
      cv!.height = height * dpr
      cols = Math.ceil(width / cell) + 2
      rows = Math.ceil(height / cell) + 2
      field = new Float32Array(cols * rows)
    }

    function trace(level: number) {
      for (let j = 0; j < rows - 1; j++)
        for (let i = 0; i < cols - 1; i++) {
          const o = j * cols + i
          const a = field[o]!
          const b = field[o + 1]!
          const c = field[o + cols + 1]!
          const e = field[o + cols]!
          const segs =
            EDGES[
              (Number(a > level) << 3) |
                (Number(b > level) << 2) |
                (Number(c > level) << 1) |
                Number(e > level)
            ]!
          for (let q = 0; q < segs.length; q += 2)
            for (let r = 0; r < 2; r++) {
              const edge = segs[q + r]
              let x: number
              let y: number
              if (edge === '0') [x, y] = [i + (level - a) / (b - a), j]
              else if (edge === '1') [x, y] = [i + 1, j + (level - b) / (c - b)]
              else if (edge === '2') [x, y] = [i + (level - e) / (c - e), j + 1]
              else [x, y] = [i, j + (level - a) / (e - a)]
              if (r) ctx!.lineTo(x * cell, y * cell)
              else ctx!.moveTo(x * cell, y * cell)
            }
        }
    }

    function frame(now: number) {
      const z = (now - start0) / 52000
      const spread = 2 * 125 * 125
      pointer.x += (pointer.tx - pointer.x) * 0.12
      pointer.y += (pointer.ty - pointer.y) * 0.12
      pointer.a += (pointer.ta - pointer.a) * 0.05
      for (let j = 0; j < rows; j++)
        for (let i = 0; i < cols; i++) {
          const x = i * cell
          const y = j * cell
          let f =
            0.7 * noise(x / 280 + z * 0.15, y / 280, z) +
            0.3 * noise(x / 120 + 31, y / 120 + 17, z * 1.4)
          if (pointer.a > 0.01) {
            const dx = x - pointer.x
            const dy = y - pointer.y
            f += 0.46 * pointer.a * Math.exp(-(dx * dx + dy * dy) / spread)
          }
          field[j * cols + i] = f
        }
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx!.clearRect(0, 0, width, height)
      ctx!.lineWidth = 1
      for (const isMajor of [false, true]) {
        ctx!.beginPath()
        for (let k = 1; k < 16; k++) if ((k % 5 === 0) === isMajor) trace(k / 12)
        const base = isMajor ? major : minor
        if (pointer.a > 0.02) {
          const near = ctx!.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 260)
          near.addColorStop(0, mix((isMajor ? 0.16 : 0.09) + 0.12 * pointer.a))
          near.addColorStop(1, base)
          ctx!.strokeStyle = near
        } else ctx!.strokeStyle = base
        ctx!.stroke()
      }
      if (pointer.a > 0.04) {
        ctx!.globalAlpha = Math.min(1, pointer.a * 1.2)
        ctx!.beginPath()
        ctx!.arc(pointer.x, pointer.y, 3.5, 0, 7)
        ctx!.fillStyle = accent
        ctx!.fill()
        ctx!.strokeStyle = ink
        ctx!.stroke()
        ctx!.globalAlpha = 1
      }
    }

    function loop(now: number) {
      raf = requestAnimationFrame(loop)
      if (now - last < frameGap) return
      last = now
      frame(now)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    const start = () => {
      if (!raf && !motion.matches && onscreen && !document.hidden) raf = requestAnimationFrame(loop)
    }
    const still = () => {
      stop()
      pointer.a = pointer.ta = 0
      frame(start0)
    }

    let resizeRaf = 0
    const onResize = () => {
      if (resizeRaf) return
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0
        size()
        frame(motion.matches ? start0 : performance.now())
      })
    }
    const onVisibility = () => (document.hidden ? stop() : start())
    const onMotion = () => (motion.matches ? still() : start())
    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = e.clientX
      pointer.ty = e.clientY
      if (!pointer.seen) {
        pointer.x = pointer.tx
        pointer.y = pointer.ty
        pointer.seen = true
      }
      pointer.ta = 1
    }
    const onPointerGone = () => {
      pointer.ta = 0
    }
    const observer = new IntersectionObserver((entries) => {
      onscreen = entries[0]!.isIntersecting
      if (onscreen) start()
      else stop()
    })

    size()
    frame(start0)
    start()
    observer.observe(cv)
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    motion.addEventListener('change', onMotion)
    if (fine) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      document.documentElement.addEventListener('mouseleave', onPointerGone)
    }
    return () => {
      stop()
      cancelAnimationFrame(resizeRaf)
      observer.disconnect()
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      motion.removeEventListener('change', onMotion)
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('mouseleave', onPointerGone)
    }
  }, [])

  return <canvas ref={ref} className="contour" aria-hidden="true" />
}
