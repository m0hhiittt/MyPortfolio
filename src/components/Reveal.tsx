import type { ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

// Wrap anything in <Reveal> and it fades/slides in when scrolled into view.
// `delay` (seconds) lets you stagger a row of cards.
export default function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className={`reveal ${inView ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}s` }}>
      {children}
    </div>
  )
}
