import { useEffect, useRef } from 'react'
import { ALBUM_PLAY_EVENT } from '@/lib/motion'

/**
 * The thin waveform under the intro. Idles slowly, swells near the pointer while it is
 * over the hero, and livens when the album player loads. One still frame under reduced motion.
 */
export function Wave() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wave = ref.current
    const svg = wave?.querySelector('svg')
    const path = wave?.querySelector<SVGPathElement>('.wave-line')
    if (!wave || !svg || !path) return
    const marks = [...wave.querySelectorAll<SVGCircleElement>('.wave-mark')]
    const hero = wave.closest<HTMLElement>('.hero')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const speed = fine ? 1 : 0.55
    const markX = [0, 0, 0]
    let width = 1000
    let height = 76
    let t = 0
    let raf = 0
    let last = 0
    let onscreen = true
    let pointerX = 0
    let pointerY = 1
    let active = false
    let env = 0
    let boost = 0
    let playing = 0
    let stillMode = false

    function size() {
      width = Math.max(1, wave!.clientWidth)
      height = Math.max(1, wave!.clientHeight)
      svg!.setAttribute('viewBox', `0 0 ${width} ${height}`)
    }
    function amp(x: number) {
      const drift = (((t * 0.045) % 1.5) - 0.25) * width
      let a =
        (fine ? 3 : 4) + 8 * Math.exp(-((x - drift) ** 2) / (2 * (width * 0.11) ** 2)) * (1 - env)
      if (env > 0.001) a += 24 * env * Math.exp(-((x - pointerX) ** 2) / (2 * 120 * 120))
      a =
        a * ((stillMode ? 1.9 : 1) + boost * 1.2 + playing * 0.35) +
        boost * 13 * (0.65 + 0.35 * Math.sin(x * 0.005 + t))
      return Math.min(a, height / 2 - 4)
    }
    function yAt(x: number) {
      const s =
        Math.sin(x * 0.019 + t * 1.6) * 0.55 +
        Math.sin(x * 0.047 - t * 2.3) * 0.3 +
        Math.sin(x * 0.0063 + t * 0.8) * 0.15
      const taper = Math.min(1, x / 80, (width - x) / 80)
      return height / 2 - s * amp(x) * taper
    }
    function draw(snap: boolean) {
      const step = 4
      const ys: number[] = []
      let d = ''
      for (let x = 0; x <= width + step; x += step) {
        const xx = Math.min(x, width)
        const yy = yAt(xx)
        ys.push(yy)
        d += `${x ? 'L' : 'M'}${xx.toFixed(1)} ${yy.toFixed(1)}`
      }
      path!.setAttribute('d', d)
      // Each mark rides the highest peak in its third of the line.
      marks.forEach((mark, i) => {
        const from = Math.floor((ys.length * i) / 3)
        const to = Math.floor((ys.length * (i + 1)) / 3)
        let best = from
        for (let j = from + 2; j < to - 2; j++) if (ys[j]! < ys[best]!) best = j
        const target = best * step
        markX[i] = snap || !markX[i] ? target : markX[i]! + (target - markX[i]!) * 0.12
        mark.setAttribute('cx', markX[i]!.toFixed(1))
        mark.setAttribute('cy', yAt(markX[i]!).toFixed(1))
      })
    }
    function tick(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
      last = now
      t += dt * speed * (1 + boost * 1.6 + playing * 0.25)
      const target = active ? 0.4 + 0.6 * Math.max(0, 1 - Math.abs(pointerY) / 420) : 0
      env += (target - env) * 0.06
      boost = Math.max(0, boost - dt / 5)
      draw(false)
      raf = requestAnimationFrame(tick)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    const start = () => {
      if (raf || motion.matches || !onscreen || document.hidden) return
      last = performance.now()
      raf = requestAnimationFrame(tick)
    }
    const still = () => {
      stop()
      stillMode = true
      t = 18.9
      env = 0
      boost = 0
      draw(true)
      stillMode = false
    }
    const sync = () => (motion.matches ? still() : start())

    const onResize = () => {
      size()
      if (motion.matches) still()
    }
    const onVisibility = () => (document.hidden ? stop() : start())
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = wave.getBoundingClientRect()
      pointerX = e.clientX - r.left
      pointerY = e.clientY - (r.top + r.height / 2)
      active = true
    }
    const onPointerLeave = () => {
      active = false
    }
    const onPlay = () => {
      boost = 1
      playing = 1
      if (motion.matches) still()
    }
    const observer = new IntersectionObserver((entries) => {
      onscreen = entries[0]!.isIntersecting
      if (onscreen) start()
      else stop()
    })

    size()
    sync()
    if (!motion.matches) draw(true)
    observer.observe(wave)
    motion.addEventListener('change', sync)
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    document.addEventListener(ALBUM_PLAY_EVENT, onPlay)
    if (fine && hero) {
      hero.addEventListener('pointermove', onPointerMove)
      hero.addEventListener('pointerleave', onPointerLeave)
    }
    return () => {
      stop()
      observer.disconnect()
      motion.removeEventListener('change', sync)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      document.removeEventListener(ALBUM_PLAY_EVENT, onPlay)
      hero?.removeEventListener('pointermove', onPointerMove)
      hero?.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [])

  return (
    <div className="wave" aria-hidden="true" ref={ref}>
      <svg viewBox="0 0 1000 76" preserveAspectRatio="none" focusable="false">
        <path className="wave-line" d="M0 38 L1000 38" />
        <circle className="wave-mark" cx="-10" cy="38" r="3" />
        <circle className="wave-mark" cx="-10" cy="38" r="3" />
        <circle className="wave-mark" cx="-10" cy="38" r="3" />
      </svg>
    </div>
  )
}
