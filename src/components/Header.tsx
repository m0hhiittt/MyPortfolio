import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data/portfolio'

// Floating navigation bar. The link of the section you are currently
// looking at is highlighted.
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    // Fires when a section crosses the middle of the screen
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    navLinks.forEach((l) => {
      const section = document.getElementById(l.id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className="site-header fixed left-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2"
      style={{ top: 'calc(env(safe-area-inset-top,0px) + 1rem)' }}
    >
      <div className="flex items-center justify-between rounded-full border border-white/10 bg-black/40 px-5 py-2 backdrop-blur-xl">
        <a href="#home" className="text-sm font-bold tracking-widest sm:text-base">
          {profile.firstName.toUpperCase()} {profile.lastName.toUpperCase()}
        </a>

        {/* Desktop menu */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={`nav-link ${active === l.id ? 'active' : ''}`}>
              {l.label}
            </a>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button className="text-xl lg:hidden" aria-label="menu" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="mt-2 rounded-2xl border border-white/10 bg-black/80 p-2 backdrop-blur-xl lg:hidden" onClick={() => setMenuOpen(false)}>
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={`nav-link block !rounded-xl !py-3 ${active === l.id ? 'active' : ''}`}>
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
