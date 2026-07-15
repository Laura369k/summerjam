'use client'

import { useState } from 'react'
import { SAMPLE_VETS, vetSearchUrl, directionsUrl, type DetectedLocation } from '@/data/vets'
import { PageHeader, Card } from '@/components/ui'

export default function Vets() {
  const [loc, setLoc] = useState<DetectedLocation | null>(null)
  const [status, setStatus] = useState<'idle' | 'locating' | 'ok' | 'error'>('idle')
  const [emergencyOnly, setEmergencyOnly] = useState(false)

  function locate() {
    if (!('geolocation' in navigator)) {
      setStatus('error')
      return
    }
    setStatus('locating')
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLoc({ lat: pos.coords.latitude, lng: pos.coords.longitude })
        setStatus('ok')
      },
      () => setStatus('error'),
      { timeout: 10000 },
    )
  }

  const vets = SAMPLE_VETS.filter((v) => !emergencyOnly || v.emergency)

  return (
    <div>
      <PageHeader
        title="Nearby veterinary offices"
        icon="🏥"
        subtitle="Contact info, hours, and directions — plus a live map search for your exact area."
      />

      <Card>
        <div className="vet-controls">
          <button className="btn primary" onClick={locate} disabled={status === 'locating'}>
            {status === 'locating' ? 'Locating…' : '📍 Use my location'}
          </button>
          <a className="btn ghost" href={vetSearchUrl(loc ?? undefined)} target="_blank" rel="noreferrer">
            Open map search for vets
          </a>
          <label className="checkbox inline">
            <input type="checkbox" checked={emergencyOnly} onChange={(e) => setEmergencyOnly(e.target.checked)} />
            Emergency only
          </label>
        </div>
        {status === 'ok' && loc && (
          <p className="muted">Using your location — map links are now centered on you.</p>
        )}
        {status === 'error' && (
          <p className="muted">Couldn't get your location. You can still open the map search; it will use "near me".</p>
        )}
      </Card>

      <div className="vet-grid">
        {vets.map((v) => (
          <Card key={v.id} className="vet-card">
            <div className="vet-card-head">
              <h3>{v.name}</h3>
              {v.emergency && <span className="badge status-obese">24/7 Emergency</span>}
            </div>
            <p className="vet-addr">📍 {v.address}</p>
            <p className="vet-hours">🕒 {v.hours}</p>
            <p className="vet-phone">☎️ <a href={`tel:${v.phone.replace(/[^\d+]/g, '')}`}>{v.phone}</a></p>
            <div className="vet-services">
              {v.services.map((s) => <span key={s} className="tag">{s}</span>)}
            </div>
            <div className="vet-actions">
              <a className="btn ghost sm" href={directionsUrl(v.address, loc ?? undefined)} target="_blank" rel="noreferrer">Directions</a>
              <a className="btn ghost sm" href={`tel:${v.phone.replace(/[^\d+]/g, '')}`}>Call</a>
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <p className="disclaimer-inline">
          The clinics above are sample listings to demonstrate the feature. Use "Open map search for vets" to find
          real, currently-open offices near you. In an emergency, call the nearest emergency clinic immediately.
        </p>
      </Card>
    </div>
  )
}
