import { screens, transcribe } from '../data/images'
import { profile, projects } from '../data/portfolio'
import Card from './Card'
import CaseStudy from './CaseStudy'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Projects" title="Things I've built" />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => {
            const image = project.image === 'transcribe' ? transcribe : screens[project.image]
            const external = project.buttonUrl.startsWith('http')
            return (
              <Reveal key={project.title} delay={i * 0.15} className="h-full">
                <Card tilt className="group h-full">
                  <div className="overflow-hidden">
                    <img src={image} alt={project.title} loading="lazy" decoding="async" className="h-56 w-full object-cover object-top transition duration-700 group-hover:scale-110" />
                  </div>
                  <div className="space-y-4 p-6">
                    <h3 className="text-xl font-semibold">{project.title}</h3>
                    <p className="text-sm text-slate-400">{project.text}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.chips.map((chip) => (
                        <span key={chip} className="chip">{chip}</span>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">GitHub</a>
                      <a
                        href={project.buttonUrl}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noopener noreferrer' : undefined}
                        className="btn btn-primary btn-sm"
                      >
                        {project.buttonLabel}
                      </a>
                    </div>
                  </div>
                </Card>
              </Reveal>
            )
          })}
        </div>

        {/* The Patient Care screenshots live inside the Projects section */}
        <CaseStudy />
      </div>
    </section>
  )
}
