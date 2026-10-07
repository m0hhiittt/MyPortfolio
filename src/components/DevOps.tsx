import { useEffect, useState } from 'react'
import { devopsCards, pipelineStages } from '../data/portfolio'
import Card from './Card'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function DevOps() {
  // Which stage is lit up right now. Moves to the next one every 0.8s.
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setActive((a) => (a + 1) % pipelineStages.length), 800)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="devops" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="DevOps" title="From commit to production" text="Watch the pipeline run, stage by stage." />

        <Reveal>
          <Card className="sp-open p-6 md:p-10">
            <div className="flex flex-wrap items-center justify-center gap-y-6">
              {pipelineStages.map((stage, i) => (
                <div key={stage.name} className="flex items-center">
                  <div className={`node px-5 py-3 text-sm font-medium md:px-7 md:py-4 md:text-base ${i === active ? 'on' : ''}`} tabIndex={0}>
                    {stage.name}
                    <span className="tip">{stage.text}</span>
                  </div>
                  {/* the animated connector between two stages */}
                  {i < pipelineStages.length - 1 && <span className="link-line w-8 md:w-16" />}
                </div>
              ))}
            </div>
          </Card>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {devopsCards.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.08}>
              <Card className="h-full p-5">
                <h3 className="font-semibold text-accent">{card.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{card.text}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
