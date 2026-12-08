// Pointer microinteractions, wired once for the whole page by event delegation,
// so any element can opt in with an attribute:
//   data-magnetic  — leans up to 10px toward the mouse while it's over the element
//   data-spotlight — gets --mx / --my (cursor position inside it) for a CSS glow
// Mouse only: touch and pen never trigger them, and "reduce motion" turns the lean off.
const MAX_LEAN = 10

export function initMicro() {
  if (typeof window === 'undefined' || !window.matchMedia) return
  const still = window.matchMedia('(prefers-reduced-motion: reduce)')
  let magnet = null
  let base = null // the magnet's rect before it moved, so the lean doesn't feed back on itself

  const release = () => {
    if (magnet) magnet.style.translate = ''
    magnet = null
  }

  document.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return
      const t = e.target instanceof Element ? e.target : null

      const spot = t?.closest('[data-spotlight]')
      if (spot) {
        const r = spot.getBoundingClientRect()
        spot.style.setProperty('--mx', `${e.clientX - r.left}px`)
        spot.style.setProperty('--my', `${e.clientY - r.top}px`)
      }

      const m = still.matches ? null : t?.closest('[data-magnetic]')
      if (m !== magnet) {
        release()
        if (!m) return
        magnet = m
        base = m.getBoundingClientRect()
      }
      if (!m) return
      const dx = (e.clientX - (base.left + base.width / 2)) / (base.width / 2)
      const dy = (e.clientY - (base.top + base.height / 2)) / (base.height / 2)
      const clamp = (v) => Math.max(-1, Math.min(1, v)) * MAX_LEAN
      m.style.translate = `${clamp(dx).toFixed(1)}px ${(clamp(dy) * 0.6).toFixed(1)}px`
    },
    { passive: true },
  )
  document.documentElement.addEventListener('pointerleave', release)
  window.addEventListener('blur', release)
}
