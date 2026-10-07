import { useEffect, useRef } from 'react'
import ParticleCanvas from './ParticleCanvas'

// Everything that sits behind the page content:
// glowing colour blobs, a soft light that follows the mouse, and the particles.
export default function Background() {
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!glowRef.current) return
      glowRef.current.style.left = e.clientX + 'px'
      glowRef.current.style.top = e.clientY + 'px'
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <>
      <ParticleCanvas />
      <div
        ref={glowRef}
        className="pointer-events-none fixed z-0 hidden h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full md:block"
        style={{ background: 'radial-gradient(circle,rgba(99,102,241,.13),transparent 60%)' }}
      />
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <i className="aurora a1" />
        <i className="aurora a2" />
        <i className="aurora a3" />
      </div>
    </>
  )
}
