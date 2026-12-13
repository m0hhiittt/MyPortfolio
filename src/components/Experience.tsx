import { useEffect, useRef, useState } from 'react'
import { experience } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const [fill, setFill] = useState(0) // how much of the vertical line is coloured (0 to 1)

  useEffect(() => {
    let raf = 0
    const update = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const timeline = timelineRef.current
        if (!timeline) return
        const box = timeline.getBoundingClientRect()
        const p = (window.innerHeight * 0.65 - box.top) / box.height
        setFill(Math.max(0, Math.min(1, p)))
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', update)
    }
  }, [])

  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Experience" title="Professional journey" />

        <div ref={timelineRef} className="timeline">
          {/* The coloured part of the line, grows while you scroll */}
          <i
            className="absolute left-0 top-0 w-[2px] bg-gradient-to-b from-[#818cf8] to-[#c084fc] shadow-[0_0_12px_#818cf8]"
            style={{ height: `${fill * 100}%` }}
          />
          {experience.map((job) => (
            <Reveal key={job.role} className="relative mb-12 last:mb-0">
              <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-4 border-[#05070d] bg-accent shadow-[0_0_14px_#818cf8]" />
              <p className="text-sm text-accent">{job.date}</p>
              <h3 className="mt-1 text-2xl font-semibold">{job.role}</h3>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-400">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
