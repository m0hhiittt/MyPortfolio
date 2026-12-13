import { useEffect, useRef } from 'react'

// The floating dots + connecting lines in the background.
// Drawn on a <canvas>; dots run away from the mouse, and the colour
// slowly changes as you scroll down the page.
export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    // Skip the continuously repainting canvas on touch devices.
    if (window.matchMedia('(hover: none)').matches) return

    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    const dpr = Math.min(window.devicePixelRatio || 1, 2) // sharper on retina screens
    const mouse = { x: -999, y: -999 }
    let width = 0
    let height = 0

    const resize = () => {
      width = canvas.width = window.innerWidth * dpr
      height = canvas.height = window.innerHeight * dpr
    }
    resize()

    // Create the dots (fewer on phones)
    const count = window.innerWidth < 700 ? 32 : 75
    const dots = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4 * dpr,
      vy: (Math.random() - 0.5) * 0.4 * dpr,
      r: (Math.random() * 1.6 + 0.6) * dpr,
    }))

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX * dpr
      mouse.y = e.clientY * dpr
    }
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove)

    let raf = 0
    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight || 1
      const hue = 230 + (window.scrollY / maxScroll) * 100

      // 1. move and draw each dot
      for (const d of dots) {
        d.x += d.vx
        d.y += d.vy
        if (d.x < 0 || d.x > width) d.vx *= -1
        if (d.y < 0 || d.y > height) d.vy *= -1
        const dx = d.x - mouse.x
        const dy = d.y - mouse.y
        const dist = Math.hypot(dx, dy)
        if (dist < 160 * dpr && dist > 0) {
          d.x += (dx / dist) * 1.2 * dpr // push away from the mouse
          d.y += (dy / dist) * 1.2 * dpr
        }
        ctx.fillStyle = `hsla(${hue},90%,70%,.7)`
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // 2. draw a line between dots that are close together
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dist = Math.hypot(dots[i].x - dots[j].x, dots[i].y - dots[j].y)
          if (dist < 130 * dpr) {
            ctx.strokeStyle = `hsla(${hue},90%,70%,${(1 - dist / (130 * dpr)) * 0.25})`
            ctx.lineWidth = dpr
            ctx.beginPath()
            ctx.moveTo(dots[i].x, dots[i].y)
            ctx.lineTo(dots[j].x, dots[j].y)
            ctx.stroke()
          }
        }
      }
      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[5]" />
}
