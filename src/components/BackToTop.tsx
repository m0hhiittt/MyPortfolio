import { useScrollProgress } from '../hooks/useScrollProgress'

// Round "back to top" button with a ring that fills as you scroll.
export default function BackToTop() {
  const progress = useScrollProgress() // re-renders on scroll, so scrollY below is always fresh
  const visible = window.scrollY > 600

  return (
    <a
      href="#home"
      aria-label="Back to top"
      className={`fixed right-6 z-40 h-14 w-14 place-items-center rounded-full bg-black/60 text-lg backdrop-blur ${visible ? 'grid' : 'hidden'}`}
      style={{ bottom: 'calc(1.5rem + env(safe-area-inset-bottom,0px))' }}
    >
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 56 56">
        <circle cx="28" cy="28" r="25" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="3" />
        <circle
          cx="28" cy="28" r="25" fill="none" stroke="#a855f7" strokeWidth="3" strokeLinecap="round"
          strokeDasharray="157" strokeDashoffset={157 * (1 - progress)}
        />
      </svg>
      ↑
    </a>
  )
}
