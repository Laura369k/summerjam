'use client'

import { useState } from 'react'
import { usePets } from '@/context/PetContext'
import { GUIDES, guidesFor, type CareGuide } from '@/data/guides'
import { findBreed } from '@/data/breeds'
import { PageHeader, Card } from '@/components/ui'

function GuideCard({ g, defaultOpen }: { g: CareGuide; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen)
  return (
    <Card className="guide-card">
      <button className="guide-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="guide-title">{g.title}</span>
        <span className="guide-chevron" aria-hidden>{open ? '▾' : '▸'}</span>
      </button>
      <p className="guide-summary">{g.summary}</p>
      {open && (
        <div className="guide-body">
          <p className="guide-freq"><b>How often:</b> {g.frequency}</p>
          {g.supplies.length > 0 && (
            <div className="guide-supplies">
              <b>You'll need:</b>
              <div className="tag-row">{g.supplies.map((s) => <span key={s} className="tag">{s}</span>)}</div>
            </div>
          )}
          <ol className="guide-steps">
            {g.steps.map((s) => (
              <li key={s.title}>
                <b>{s.title}.</b> {s.detail}
              </li>
            ))}
          </ol>
          {g.cautions.length > 0 && (
            <div className="guide-cautions">
              <b>⚠️ Cautions</b>
              <ul>{g.cautions.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          )}
        </div>
      )}
    </Card>
  )
}

export default function Guides() {
  const { activePet } = usePets()
  const std = activePet ? findBreed(activePet.species, activePet.breed) : undefined
  const coat = std?.coat

  const tailored = activePet ? guidesFor(activePet.species, coat) : []
  const tailoredIds = new Set(tailored.map((g) => g.id))
  const others = GUIDES.filter((g) => !tailoredIds.has(g.id))

  return (
    <div>
      <PageHeader
        title="Pet-care guides"
        icon="📖"
        subtitle={activePet ? `Grooming and hygiene basics tailored to ${activePet.name}'s ${coat} coat.` : 'Step-by-step grooming and hygiene basics.'}
      />

      {activePet && (
        <>
          <h2 className="section-title">Recommended for {activePet.name}</h2>
          {tailored.map((g, i) => <GuideCard key={g.id} g={g} defaultOpen={i === 0} />)}
          {others.length > 0 && <h2 className="section-title">More guides</h2>}
        </>
      )}

      {(activePet ? others : GUIDES).map((g) => <GuideCard key={g.id} g={g} />)}
    </div>
  )
}
