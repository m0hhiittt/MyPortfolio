import { useEffect, useRef, useState } from 'react'
import type { LogoKey } from '../data/images'
import Logo from './Logo'

type Item = { logo: LogoKey; name: string }

// How many times the list is repeated to fill the screen width
const COPIES = 3
// The speed in pixels per second. Change this one number to make
// both rows faster or slower.
const SPEED = 100

// A row of logos that slides sideways forever.
//
// IMPORTANT: the movement is a plain CSS animation (.marquee-track in index.css).
// No JavaScript touches it while you scroll, so scrolling the page does NOT
// change its speed. JavaScript only measures the row once, to pick the
// animation duration that gives exactly SPEED pixels per second.
export default function Marquee({ items, reverse = false }: { items: Item[]; reverse?: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [duration, setDuration] = useState(30) // seconds for one full loop

  const half = Array.from({ length: COPIES }, () => items).flat()
  // The second half is an exact copy of the first, so when the animation
  // reaches -50% it jumps back to 0 without any visible jump.
  const track = [...half, ...half]

  useEffect(() => {
    const el = trackRef.current!
    // distance travelled in one loop = half the track width
    const measure = () => setDuration(el.scrollWidth / 2 / SPEED)
    measure()
    const observer = new ResizeObserver(measure) // re-measure if fonts load / window resizes
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="marquee-wrap overflow-hidden">
      <div ref={trackRef} className={`marquee-track ${reverse ? 'reverse' : ''}`} style={{ animationDuration: `${duration}s` }}>
        {track.map((item, i) => (
          <span
            key={i}
            className="mr-4 flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-1.5 pr-5 text-sm text-slate-300"
          >
            <Logo name={item.logo} size="h-8 w-8" />
            {item.name}
          </span>
        ))}
      </div>
    </div>
  )
}
