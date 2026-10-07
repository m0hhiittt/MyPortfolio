import { useInView } from '../hooks/useInView'

type Props = { eyebrow: string; title: string; text?: string }

// Small label + big title + optional paragraph.
// The title is split into letters so each one can fly in (CSS does the animation).
export default function SectionHeading({ eyebrow, title, text }: Props) {
  const [ref, inView] = useInView<HTMLDivElement>()

  // Work out each letter's number so they animate one after another
  let count = 0
  const words = title.split(' ').map((word) => {
    const start = count
    count += word.length
    return { word, start }
  })

  return (
    <div ref={ref} className={`heading mb-12 max-w-3xl ${inView ? 'in' : ''}`}>
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
      <h2 className="mt-2 text-4xl font-bold tracking-tight md:text-6xl">
        {words.map(({ word, start }, w) => (
          <span key={w} className="mr-[.25em] inline-block whitespace-nowrap">
            {[...word].map((char, i) => (
              <span key={i} className="letter" style={{ ['--i' as string]: start + i }}>
                {char}
              </span>
            ))}
          </span>
        ))}
      </h2>
      {text && <p className="mt-4 text-slate-400">{text}</p>}
    </div>
  )
}
