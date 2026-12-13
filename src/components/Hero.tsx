import { profile as photo, type LogoKey } from '../data/images'
import { profile, typedWords } from '../data/portfolio'
import { useTyped } from '../hooks/useTyped'
import Logo from './Logo'

// Logos that float around the hero: [logo, right %, top %, animation delay (s)]
const floating: [LogoKey, string, string, number][] = [
  ['net', '12%', '20%', 0],
  ['react', '26%', '62%', 1.5],
  ['azure', '4%', '48%', 3],
  ['docker', '36%', '30%', 4.5],
]

// Splits a word into letters that fly in one after another.
// `offset` continues the numbering from the previous word.
function Letters({ text, offset = 0, gradient = false }: { text: string; offset?: number; gradient?: boolean }) {
  return (
    <span className="inline-block whitespace-nowrap">
      {[...text].map((char, i) => (
        <span key={i} className={`hero-letter ${gradient ? 'gradient-text' : ''}`} style={{ ['--i' as string]: offset + i }}>
          {char}
        </span>
      ))}
    </span>
  )
}

export default function Hero() {
  const typed = useTyped(typedWords)

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24">
      {/* Profile photo, faded out on the left */}
      <div className="hero-photo pointer-events-none absolute inset-0" style={{ animation: 'fade 1.5s .3s both' }}>
        <img
          src={photo}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute bottom-0 right-0 h-full w-full object-contain object-[75%_bottom] opacity-30 md:object-right-bottom md:opacity-55"
          style={{
            WebkitMaskImage: 'linear-gradient(to left,#000 40%,transparent 100%)',
            maskImage: 'linear-gradient(to left,#000 40%,transparent 100%)',
          }}
        />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#05070d] to-transparent" />

      {/* Floating tech logos (desktop only) */}
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        {floating.map(([name, right, top, delay], i) => (
          <div
            key={name}
            className="floating-logo absolute"
            style={{ right, top, animation: `float 7s ease-in-out ${delay}s infinite`, ['--bd' as string]: `${1.7 + i * 0.2}s` }}
          >
            <Logo name={name} size="h-14 w-14" />
          </div>
        ))}
      </div>

      <div className="relative mx-auto w-full max-w-6xl">
        <p className="word inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
          Open to opportunities
        </p>

        <h1 className="mt-6 text-6xl font-extrabold leading-[1.05] tracking-tight md:text-8xl" style={{ perspective: '800px' }}>
          <Letters text={profile.firstName} /> <Letters text={profile.lastName} offset={profile.firstName.length} gradient />
        </h1>

        <h2 className="word mt-4 text-lg text-slate-300 md:text-2xl" style={{ animationDelay: '.6s' }}>
          {profile.title} <span className="text-slate-600">|</span> {profile.subtitle}
        </h2>

        <p className="word mt-3 h-6 font-mono text-sm text-accent" style={{ animationDelay: '.8s' }}>
          {'> I build '}{typed}▍
        </p>

        <p className="word mt-5 max-w-xl text-slate-400" style={{ animationDelay: '.95s' }}>
          {profile.intro}
        </p>

        <div className="word mt-8 flex flex-wrap gap-4" style={{ animationDelay: '1.1s' }}>
          <a href="#projects" className="btn btn-primary">View Projects →</a>
          {/* "download" tells the browser to save the PDF instead of opening it */}
          <a href={profile.resumeUrl} download="Mohan_Arora_Resume.pdf" className="btn btn-ghost">⬇ Download Resume</a>
        </div>

        <div className="word mt-6 flex gap-5 text-sm text-slate-400" style={{ animationDelay: '1.25s' }}>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn ↗</a>
        </div>
      </div>

      <a href="#stats" className="absolute bottom-6 left-1/2 text-center text-xs text-slate-500" style={{ animation: 'bounce-x 1.8s infinite' }}>
        Scroll to explore ↓
      </a>
    </section>
  )
}
