import { useEffect, useRef, useState } from 'react'
import { keywordsBottom, keywordsTop } from '../data/portfolio'

// Two giant outlined text lines that drift sideways (in opposite directions)
// as this part of the page scrolls past. This is the only element that
// reacts to scrolling on purpose.
export default function KeywordBands() {
  const ref = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0) // 0 = just entered the screen, 1 = left it

  useEffect(() => {
    let raf = 0
    const update = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const element = ref.current
        if (!element) return
        const box = element.getBoundingClientRect()
        const p = (window.innerHeight - box.top) / (window.innerHeight + box.height)
        setProgress(Math.max(0, Math.min(1, p)))
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', update)
    }
  }, [])

  return (
    <div ref={ref} className="relative select-none space-y-2 overflow-hidden py-12" aria-hidden="true">
      <div className="keyword" style={{ transform: `translateX(${-(20 + progress * 30)}%)` }}>{keywordsTop}</div>
      <div className="keyword purple" style={{ transform: `translateX(${-(50 - progress * 30)}%)` }}>{keywordsBottom}</div>
    </div>
  )
}
