import { transcribe } from '../data/images'
import { featuredChips, featuredFacts, liveDemoUrl, profile } from '../data/portfolio'
import Card from './Card'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

// Browser-window style frame: three coloured dots on top
function WindowDots() {
  return (
    <div className="flex items-center gap-2 px-3 py-2">
      <i className="h-3 w-3 rounded-full bg-red-400" />
      <i className="h-3 w-3 rounded-full bg-yellow-400" />
      <i className="h-3 w-3 rounded-full bg-green-400" />
    </div>
  )
}

export default function FeaturedProject() {
  return (
    <section id="featured" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Featured Project"
          title="TranscribeVideo"
          text="A full-stack video transcription platform that allows users to upload videos, process audio, generate transcripts, and manage transcription results through a modern web interface."
        />

        <Reveal>
          <Card tilt className="p-2">
            <WindowDots />
            <div className="overflow-hidden rounded-xl">
              <img src={transcribe} alt="TranscribeVideo application" loading="lazy" decoding="async" className="block h-auto w-full rounded-xl object-contain" />
            </div>
          </Card>
        </Reveal>

        <Reveal className="mt-6 flex flex-wrap items-center gap-3">
          {featuredChips.map((chip) => (
            <span key={chip} className="chip">{chip}</span>
          ))}
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost ml-auto">GitHub ↗</a>
          <a href={liveDemoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Live Demo ↗</a>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {featuredFacts.map((fact, i) => (
            <Reveal key={fact.label} delay={i * 0.08}>
              <Card className="h-full p-5">
                <p className="text-xs uppercase tracking-wider text-slate-500">{fact.label}</p>
                <p className="mt-1 font-semibold">{fact.value}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
