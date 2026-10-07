import { useEffect, useRef, useState } from 'react'

// Counts from 0 up to `target` once the element is visible.
export function useCountUp(target: number, duration = 1300) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1)
        setValue(Math.round(target * (1 - Math.pow(1 - t, 3)))) // ease-out
        if (t < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return [ref, value] as const
}
