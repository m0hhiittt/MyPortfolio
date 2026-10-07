import { useEffect, useRef, useState } from 'react'

// Tells you when an element has scrolled into view (only the first time).
// Usage:  const [ref, inView] = useInView<HTMLDivElement>()
//         <div ref={ref} className={inView ? 'in' : ''} />
export function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect() // only animate once
        }
      },
      { rootMargin: '0px 0px -60px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, inView] as const
}
