import { techStack } from '../data/portfolio'
import Card from './Card'
import Logo from './Logo'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function TechStack() {
  return (
    <section id="stack" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Tools I work with"
          text="Technologies I use to design, build, and ship applications."
        />

        {/* flex + justify-center keeps the last (shorter) row centred */}
        <div className="flex flex-wrap justify-center gap-4">
          {techStack.map((tech, i) => (
            <Reveal key={tech.name} delay={(i % 4) * 0.08} className="h-48 w-[calc(50%-0.5rem)] md:w-[calc(25%-0.75rem)]">
              <Card tilt className="h-full p-6">
                {tech.logo ? (
                  <Logo name={tech.logo} />
                ) : (
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#3178c6] font-bold">TS</div>
                )}
                <h3 className="mt-4 text-lg font-semibold">{tech.name}</h3>
                <p className="mt-1 text-sm text-slate-400">{tech.text}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
