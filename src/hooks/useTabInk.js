import { useLayoutEffect, useRef, useState } from 'react'

// One indicator that slides between tabs instead of jumping: measures the selected
// tab (matched by `selector`) inside the returned ref, re-measuring on resize.
// `ink` stays null until measured, so the prerendered page keeps its static style.
export default function useTabInk(activeKey, selector = '[aria-selected="true"]') {
  const ref = useRef(null)
  const [ink, setInk] = useState(null)

  useLayoutEffect(() => {
    const box = ref.current
    if (!box) return undefined
    const el = box.querySelector(selector)
    const measure = () =>
      setInk(el ? { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight } : null)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(box)
    if (el) ro.observe(el)
    return () => ro.disconnect()
  }, [activeKey, selector])

  return [ref, ink]
}
