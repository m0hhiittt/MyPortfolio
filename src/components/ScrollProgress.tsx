import { useScrollProgress } from '../hooks/useScrollProgress'

// The thin coloured line at the very top that fills as you scroll.
export default function ScrollProgress() {
  const progress = useScrollProgress()
  return (
    <div
      className="fixed left-0 top-0 z-[70] h-1 w-full origin-left bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-400"
      style={{ transform: `scaleX(${progress})` }}
    />
  )
}
