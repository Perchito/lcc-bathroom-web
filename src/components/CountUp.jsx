import { useEffect, useRef, useState } from 'react'

// Counts a stat like "378+" or "30+ years" up from zero the first time it's on screen.
// The real value is what's prerendered (and what search engines and screen readers get);
// small numbers ("1-year", "£5m") aren't worth counting and stay as they are.
const PARTS = /^(\D*)(\d[\d,]*)(.*)$/

export default function CountUp({ value, duration = 1400 }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(value)

  useEffect(() => {
    const m = PARTS.exec(value)
    const end = m ? Number(m[2].replace(/,/g, '')) : 0
    if (end < 10 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let raf = 0
    const run = () => {
      let t0 = 0
      const tick = (t) => {
        t0 ||= t
        const p = Math.min(1, (t - t0) / duration)
        const n = Math.round(end * (1 - Math.pow(1 - p, 3)))
        setShown(m[1] + n.toLocaleString('en-GB') + m[3])
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }
    setShown(m[1] + '0' + m[3])
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        io.disconnect()
        run()
      }
    })
    io.observe(ref.current)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value, duration])

  return (
    <span ref={ref} className="countup">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  )
}
