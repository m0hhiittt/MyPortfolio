import { useState } from 'react'
import { screens } from '../data/images'
import { caseStudyRoles, caseStudyShots } from '../data/portfolio'
import Card from './Card'
import Lightbox from './Lightbox'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

// Screenshot gallery for the Digital Patient Care project.
// Tabs filter by user role; thumbnails pick the big screenshot.
export default function CaseStudy() {
  const [role, setRole] = useState('All')
  const [index, setIndex] = useState(0)
  const [zoomed, setZoomed] = useState(false)

  const shots = caseStudyShots.filter((s) => role === 'All' || s.role === role)
  const current = shots[index]

  const changeRole = (r: string) => {
    setRole(r)
    setIndex(0) // start from the first screenshot of the new tab
  }

  return (
    <div id="patient-care" className="mt-24 scroll-mt-24">
      <SectionHeading
        eyebrow="Case Study"
        title="Digital Patient Care"
        text="A role-based clinic system. Admins manage doctors, departments, billing and medicine. Doctors handle patients, appointments and prescriptions. Patients book appointments and view their records."
      />

      <Reveal>
        {/* Role tabs */}
        <div className="mb-4 flex flex-wrap gap-2">
          {caseStudyRoles.map((r) => (
            <button key={r} onClick={() => changeRole(r)} className={`btn btn-sm ${r === role ? 'btn-primary' : 'btn-ghost'}`}>
              {r}
            </button>
          ))}
        </div>

        {/* Big screenshot */}
        <Card>
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2">
            <i className="h-3 w-3 rounded-full bg-red-400" />
            <i className="h-3 w-3 rounded-full bg-yellow-400" />
            <i className="h-3 w-3 rounded-full bg-green-400" />
            <span className="ml-3 text-xs text-slate-400">{current.role} · {current.title}</span>
          </div>
          <img
            key={current.image} /* new key = fade-in animation replays on every change */
            src={screens[current.image]}
            alt={current.title}
            loading="lazy"
            decoding="async"
            className="w-full cursor-zoom-in"
            style={{ animation: 'fade .3s' }}
            onClick={() => setZoomed(true)}
          />
        </Card>

        {/* Thumbnails */}
        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
          {shots.map((shot, i) => (
            <img
              key={shot.image}
              data-thumb
              src={screens[shot.image]}
              alt={shot.title}
              loading="lazy"
              decoding="async"
              onClick={() => setIndex(i)}
              className={`aspect-video cursor-pointer rounded-lg border-2 object-cover object-top transition ${
                i === index ? 'border-accent' : 'border-white/10 opacity-60 hover:opacity-100'
              }`}
            />
          ))}
        </div>
      </Reveal>

      {zoomed && <Lightbox src={screens[current.image]} alt={current.title} onClose={() => setZoomed(false)} />}
    </div>
  )
}
