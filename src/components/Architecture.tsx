import { useState } from 'react'
import { archEdges, archLabels, archNodes, archZones } from '../data/architecture'
import { logos, type LogoKey } from '../data/images'
import Card from './Card'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const DEFAULT_CAPTION = 'Hover any component to see what it does.'

// The Azure diagram. It is an <svg> drawn from the lists in data/architecture.ts:
// zones (dashed boxes) -> arrows with moving dots -> labels -> component boxes.
export default function Architecture() {
  const [caption, setCaption] = useState(DEFAULT_CAPTION)

  return (
    <section id="architecture" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Cloud Architecture"
          title="TranscribeVideo on Azure"
          text="Production architecture on Azure. Hover any component; glowing dots show data moving between services."
        />

        <Reveal>
          <Card className="sp-open p-3 md:p-6">
            {/* The diagram scrolls sideways on small phones instead of shrinking too much */}
            <div className="overflow-x-auto">
              <div style={{ minWidth: 820 }}>
                <svg viewBox="0 0 1000 545" width="100%" role="img" aria-label="TranscribeVideo Azure architecture">
                  {/* Arrow heads (one purple, one blue) */}
                  <defs>
                    {[['ah0', '#818cf8'], ['ah1', '#38bdf8']].map(([id, color]) => (
                      <marker key={id} id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                        <path d="M0 0L10 5L0 10z" fill={color} />
                      </marker>
                    ))}
                  </defs>

                  {/* 1. Dashed zones */}
                  {archZones.map((z) => (
                    <g key={z.label}>
                      <rect x={z.x} y={z.y} width={z.w} height={z.h} rx={z.r} fill={z.color} fillOpacity=".04" stroke={z.color} strokeOpacity={z.opacity} strokeDasharray="6 5" />
                      <text className="arch-zone" x={z.lx} y={z.ly} style={z.labelColor ? { fill: z.labelColor } : undefined}>{z.label}</text>
                    </g>
                  ))}
                  <text className="arch-zone" x="176" y="420" style={{ fontSize: '9.5px' }}>CI/CD &amp; Infrastructure as Code</text>

                  {/* 2. Arrows, each with a dot travelling along it */}
                  {archEdges.map((edge, i) => (
                    <g key={i}>
                      <path
                        d={edge.path} fill="none" stroke={edge.dashed ? '#38bdf8' : '#818cf8'} strokeOpacity=".7" strokeWidth="1.6"
                        strokeDasharray={edge.dashed ? '5 4' : undefined} markerEnd={`url(#ah${edge.dashed ? 1 : 0})`}
                      />
                      <circle r="3.5" fill={edge.dashed ? '#7dd3fc' : '#c7d2fe'}>
                        <animateMotion dur={`${2.6 + (i % 4) * 0.6}s`} repeatCount="indefinite" path={edge.path} />
                      </circle>
                    </g>
                  ))}

                  {/* 3. Small text on the arrows */}
                  {archLabels.map(([x, y, text]) => (
                    <text key={text} className="arch-label" x={x} y={y}>{text}</text>
                  ))}

                  {/* 4. The component boxes */}
                  {archNodes.map((n) => {
                    const isLogo = n.icon in logos
                    return (
                      <g
                        key={n.title}
                        className="arch-node"
                        onMouseEnter={() => setCaption(`${n.title}: ${n.info}`)}
                        onMouseLeave={() => setCaption(DEFAULT_CAPTION)}
                        onClick={() => setCaption(`${n.title}: ${n.info}`)} // tap on phones
                      >
                        <rect className="arch-box" x={n.x} y={n.y} width={n.w} height={n.h} rx="12" />
                        {isLogo ? (
                          <>
                            <rect x={n.x + 9} y={n.y + n.h / 2 - 17} width="34" height="34" rx="8" fill="#fff" />
                            <image href={logos[n.icon as LogoKey]} x={n.x + 12} y={n.y + n.h / 2 - 14} width="28" height="28" />
                          </>
                        ) : (
                          <text x={n.x + 26} y={n.y + n.h / 2 + 8} fontSize="22" textAnchor="middle">{n.icon}</text>
                        )}
                        <text className="arch-title" x={n.x + 52} y={n.y + n.h / 2 - 2}>{n.title}</text>
                        <text className="arch-sub" x={n.x + 52} y={n.y + n.h / 2 + 13}>{n.sub}</text>
                      </g>
                    )
                  })}
                </svg>
              </div>
            </div>
            <p className="mt-3 min-h-[2.5rem] text-center text-sm text-slate-400">{caption}</p>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}
