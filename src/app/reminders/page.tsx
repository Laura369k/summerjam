'use client'

import { useEffect, useRef, useState } from 'react'
import { usePets } from '@/context/PetContext'
import {
  notificationsSupported,
  permission,
  requestPermission,
  notify,
  nextFireDelay,
  nextFireDate,
  describeDays,
} from '@/lib/reminders'
import { PageHeader, Card, NoPet } from '@/components/ui'
import type { Reminder } from '@/types'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function Reminders() {
  const { activePet, remindersFor, addReminder, updateReminder, removeReminder } = usePets()
  // Start from a stable value for SSR; read the real permission on mount.
  const [perm, setPerm] = useState<NotificationPermission>('default')
  const [supported, setSupported] = useState(true)
  const [label, setLabel] = useState('Feed ')
  const [time, setTime] = useState('08:00')
  const [days, setDays] = useState<number[]>([])
  const timers = useRef<number[]>([])

  const pet = activePet
  const list = pet ? remindersFor(pet.id) : []

  useEffect(() => {
    setSupported(notificationsSupported())
    setPerm(permission())
  }, [])

  // Prefill the label with the active pet's name once it has loaded.
  useEffect(() => {
    if (activePet) setLabel((l) => (l === '' || l === 'Feed ') ? 'Feed ' + activePet.name : l)
  }, [activePet])

  // Schedule in-app notifications for the currently active pet's reminders.
  useEffect(() => {
    timers.current.forEach((t) => clearTimeout(t))
    timers.current = []
    if (perm !== 'granted') return
    for (const r of list) {
      const delay = nextFireDelay(r)
      if (delay == null) continue
      // cap scheduling to reminders within the next 24h to keep timers sane
      if (delay > 24 * 60 * 60 * 1000) continue
      const id = window.setTimeout(() => {
        notify(r.label, `Time to take care of ${pet?.name ?? 'your pet'} 🐾`)
      }, delay)
      timers.current.push(id)
    }
    return () => {
      timers.current.forEach((t) => clearTimeout(t))
      timers.current = []
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(list), perm])

  if (!pet) {
    return (
      <div>
        <PageHeader title="Feeding reminders" icon="⏰" />
        <NoPet />
      </div>
    )
  }

  async function enableNotifications() {
    const p = await requestPermission()
    setPerm(p)
  }

  function toggleDay(d: number) {
    setDays((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]))
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    addReminder({ petId: pet!.id, label: label || 'Feeding', time, days, enabled: true })
    setLabel('Feed ' + pet!.name)
    setTime('08:00')
    setDays([])
  }

  return (
    <div>
      <PageHeader
        title="Feeding reminders"
        icon="⏰"
        subtitle={`Custom notifications so you never miss a meal for ${pet.name}.`}
      />

      {!supported ? (
        <Card><p className="muted">This browser doesn't support notifications. Reminders will still be listed here with their next time.</p></Card>
      ) : perm !== 'granted' ? (
        <Card className="notice">
          <p>Enable browser notifications to get pop-up alerts at feeding time.</p>
          <button className="btn primary" onClick={enableNotifications}>Enable notifications</button>
          {perm === 'denied' && <p className="muted">Notifications are blocked in your browser settings — reminders will still show here.</p>}
        </Card>
      ) : (
        <Card className="notice ok">
          <p>✅ Notifications are on. Alerts fire while PawPlan is open.
            <button className="btn ghost sm" onClick={() => notify('Test reminder', `This is how ${pet.name}'s reminders will look 🐾`)}>Send a test</button>
          </p>
        </Card>
      )}

      <div className="two-col">
        <Card>
          <h2>New reminder</h2>
          <form onSubmit={submit} className="form-grid">
            <label className="full">
              Label
              <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="e.g. Morning feeding" />
            </label>
            <label>
              Time
              <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
            </label>
            <div className="full">
              <span className="field-label">Repeat on</span>
              <div className="day-picker">
                {DAYS.map((d, i) => (
                  <button
                    type="button"
                    key={d}
                    className={`day-chip${days.includes(i) ? ' active' : ''}`}
                    onClick={() => toggleDay(i)}
                  >
                    {d}
                  </button>
                ))}
              </div>
              <p className="muted sm">No days selected = every day.</p>
            </div>
            <div className="form-actions full">
              <button className="btn primary" type="submit">Add reminder</button>
            </div>
          </form>
        </Card>

        <Card>
          <h2>Scheduled</h2>
          {list.length ? (
            <ul className="reminder-list">
              {list.map((r: Reminder) => {
                const next = nextFireDate(r)
                return (
                  <li key={r.id} className={r.enabled ? '' : 'disabled'}>
                    <div className="reminder-main">
                      <b>{r.time}</b> <span>{r.label}</span>
                      <div className="muted sm">{describeDays(r.days)}{r.enabled && next ? ` · next ${next.toLocaleString([], { weekday: 'short', hour: '2-digit', minute: '2-digit' })}` : ''}</div>
                    </div>
                    <div className="reminder-actions">
                      <label className="switch" title={r.enabled ? 'Enabled' : 'Disabled'}>
                        <input type="checkbox" checked={r.enabled} onChange={(e) => updateReminder(r.id, { enabled: e.target.checked })} />
                        <span className="slider" />
                      </label>
                      <button className="btn danger-ghost sm" onClick={() => removeReminder(r.id)}>✕</button>
                    </div>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="muted">No reminders yet. Add one to get started.</p>
          )}
        </Card>
      </div>
    </div>
  )
}
