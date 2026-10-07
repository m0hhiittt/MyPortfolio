import type { MouseEvent, ReactNode } from 'react'

type CardProps = {
  children: ReactNode
  className?: string
  tilt?: boolean // tilt the card towards the mouse
  href?: string // makes the card a link
  download?: boolean
}

// The glass-style card used all over the site.
// On hover it shows a glow that follows the mouse (see .sp in index.css).
export default function Card({ children, className = '', tilt = false, href, download }: CardProps) {
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget
    const box = el.getBoundingClientRect()
    // Tell the CSS where the mouse is, so the glow can follow it
    el.style.setProperty('--x', e.clientX - box.left + 'px')
    el.style.setProperty('--y', e.clientY - box.top + 'px')
    if (tilt) {
      const x = (e.clientX - box.left) / box.width - 0.5
      const y = (e.clientY - box.top) / box.height - 0.5
      el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`
    }
  }
  const onLeave = (e: MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = ''
  }

  const shared = { className: `sp ${className}`, onMouseMove: onMove, onMouseLeave: onLeave }

  if (href) {
    const external = href.startsWith('http')
    return (
      <a
        href={href}
        download={download}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...shared}
      >
        {children}
      </a>
    )
  }
  return <div {...shared}>{children}</div>
}
