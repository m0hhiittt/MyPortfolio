import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio'

// Short progress animation, then the two panels slide away to reveal the site.
export default function Intro({ onDone }: { onDone: () => void }) {
  const [percent, setPercent] = useState(0)
  const [phase, setPhase] = useState<'loading' | 'leaving' | 'gone'>('loading')

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []
    let raf = 0
    const start = performance.now()

    const tick = (now: number) => {
      const t = Math.min((now - start) / 650, 1)
      setPercent(Math.round((1 - Math.pow(1 - t, 3)) * 100))
      if (t < 1) {
        raf = requestAnimationFrame(tick)
        return
      }
      setPhase('leaving')
      onDone()
      timers.push(setTimeout(() => setPhase('gone'), 500))
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      timers.forEach(clearTimeout)
    }
  }, [onDone])

  if (phase === 'gone') return null
  const leaving = phase === 'leaving'

  return (
    <div className="fixed inset-0 z-[100]" style={{ pointerEvents: leaving ? 'none' : 'auto' }}>
      <div className="intro-panel absolute inset-x-0 top-0 h-1/2 bg-[#05070d]" style={{ transform: leaving ? 'translateY(-100%)' : '' }} />
      <div className="intro-panel absolute inset-x-0 bottom-0 h-1/2 bg-[#05070d]" style={{ transform: leaving ? 'translateY(100%)' : '' }} />
      <div
        className="absolute inset-0 flex flex-col items-center justify-center gap-6"
        style={{
          opacity: phase === 'loading' ? 1 : 0,
          transform: phase === 'loading' ? '' : 'scale(1.08)',
          transition: 'opacity .2s, transform .3s',
        }}
      >
        <p className="intro-name text-3xl font-extrabold sm:text-5xl md:text-7xl">
          {profile.firstName.toUpperCase()} {profile.lastName.toUpperCase()}
        </p>
        <div className="h-[3px] w-56 overflow-hidden rounded bg-white/10">
          <i className="block h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-400" style={{ width: `${percent}%` }} />
        </div>
        <p className="font-mono text-xs text-slate-500">{percent}%</p>
      </div>
    </div>
  )
}
