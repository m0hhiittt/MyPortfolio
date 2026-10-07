import { pipelineStages, projects, marqueeRow1, marqueeRow2 } from '../data/portfolio'
import { useCountUp } from '../hooks/useCountUp'
import Card from './Card'
import Marquee from './Marquee'
import Reveal from './Reveal'

// The four numbers. Two of them are counted from the data lists,
// so they update automatically when you add/remove items there.
const stats = [
  { value: 3, label: 'User roles in Patient Care' },
  { value: projects.length, label: 'Featured projects' },
  { value: 9, label: 'Components in the Azure architecture' },
  { value: pipelineStages.length, label: 'CI/CD pipeline stages' },
]

function Stat({ value, label }: { value: number; label: string }) {
  const [ref, count] = useCountUp(value)
  return (
    <Card tilt className="h-full p-6">
      <p className="text-4xl font-bold md:text-5xl">
        <span ref={ref} className="gradient-text">{count}</span>
      </p>
      <p className="mt-2 text-sm text-slate-400">{label}</p>
    </Card>
  )
}

export default function Stats() {
  return (
    <section id="stats" className="px-6 pb-10">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <Stat {...s} />
          </Reveal>
        ))}
      </div>

      {/* Two rows of logos that slide on their own, in opposite directions */}
      <div
        className="mx-auto mt-12 max-w-6xl space-y-4"
        style={{
          maskImage: 'linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)',
          WebkitMaskImage: 'linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)',
        }}
      >
        <Marquee items={marqueeRow1} />
        <Marquee items={marqueeRow2} reverse />
      </div>
    </section>
  )
}
