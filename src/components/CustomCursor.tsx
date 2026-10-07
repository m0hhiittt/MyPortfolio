import { useEffect, useRef } from 'react'

// A small dot that sticks to the mouse + a bigger ring that follows smoothly.
// The ring grows when you hover something clickable. (Hidden on touch screens.)
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot = dotRef.current!
    const ring = ringRef.current!
    let mouseX = 0, mouseY = 0 // where the mouse is
    let ringX = 0, ringY = 0 // where the ring is (lags behind)
    let raf = 0

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.translate = `${mouseX - 4}px ${mouseY - 4}px`
      const clickable = (e.target as Element).closest?.('a,button,.sp,input,textarea,[data-thumb]')
      ring.classList.toggle('big', !!clickable)
    }
    const follow = () => {
      ringX += (mouseX - ringX) * 0.15 // move 15% of the way each frame = smooth lag
      ringY += (mouseY - ringY) * 0.15
      ring.style.translate = `${ringX - 19}px ${ringY - 19}px`
      raf = requestAnimationFrame(follow)
    }
    window.addEventListener('mousemove', onMove)
    follow()
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
