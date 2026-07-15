'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  ReferenceLine,
} from 'recharts'
import { usePets } from '@/context/PetContext'
import { dailyCalories } from '@/lib/weight'
import { PageHeader, Card, NoPet } from '@/components/ui'
import { DisclaimerInline } from '@/components/Disclaimer'

type Range = 'day' | 'week' | 'month'

function startOf(range: Range, from = new Date()): Date {
  const d = new Date(from)
  d.setHours(0, 0, 0, 0)
  if (range === 'week') d.setDate(d.getDate() - 6)
  else if (range === 'month') d.setDate(d.getDate() - 29)
  return d
}

export default function DietTracker() {
  const { activePet, mealsFor, weightsFor, addMeal, removeMeal, addWeight } = usePets()
  const [range, setRange] = useState<Range>('week')

  const [food, setFood] = useState('')
  const [offered, setOffered] = useState('')
  const [eaten, setEaten] = useState('')
  // Date defaults are set on the client to avoid SSR/CSR hydration mismatches.
  const [when, setWhen] = useState('')
  const [wDate, setWDate] = useState('')
  const [wKg, setWKg] = useState('')

  useEffect(() => {
    const now = new Date()
    setWhen(now.toISOString().slice(0, 16))
    setWDate(now.toISOString().slice(0, 10))
  }, [])

  const pet = activePet
  const meals = useMemo(() => (pet ? mealsFor(pet.id) : []), [pet, mealsFor])
  const weights = useMemo(() => (pet ? weightsFor(pet.id) : []), [pet, weightsFor])

  const intakeSeries = useMemo(() => {
    if (!pet) return []
    const since = startOf(range).getTime()
    const buckets = new Map<string, { offered: number; eaten: number }>()
    for (const m of meals) {
      const t = new Date(m.at).getTime()
      if (t < since) continue
      const key = m.at.slice(0, 10)
      const b = buckets.get(key) ?? { offered: 0, eaten: 0 }
      b.offered += m.offeredG
      b.eaten += m.eatenG
      buckets.set(key, b)
    }
    return [...buckets.entries()]
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([date, v]) => ({ date: date.slice(5), offered: v.offered, eaten: v.eaten }))
  }, [pet, meals, range])

  const weightSeries = useMemo(() => {
    if (!pet) return []
    const since = startOf(range).getTime()
    return weights
      .filter((w) => new Date(w.date).getTime() >= since || range === 'month')
      .map((w) => ({ date: w.date.slice(5), kg: w.weightKg }))
  }, [pet, weights, range])

  if (!pet) {
    return (
      <div>
        <PageHeader title="Diet tracking" icon="📊" />
        <NoPet />
      </div>
    )
  }

  const cal = dailyCalories(pet)
  const avgEaten = intakeSeries.length
    ? Math.round(intakeSeries.reduce((s, d) => s + d.eaten, 0) / intakeSeries.length)
    : 0
  const totalOffered = intakeSeries.reduce((s, d) => s + d.offered, 0)
  const totalEaten = intakeSeries.reduce((s, d) => s + d.eaten, 0)
  const eatenPct = totalOffered ? Math.round((totalEaten / totalOffered) * 100) : 0

  function submitMeal(e: React.FormEvent) {
    e.preventDefault()
    if (!food || !offered) return
    addMeal({
      petId: pet!.id,
      at: when ? new Date(when).toISOString() : new Date().toISOString(),
      food,
      offeredG: Number(offered),
      eatenG: Number(eaten || offered),
    })
    setFood('')
    setOffered('')
    setEaten('')
  }

  function submitWeight(e: React.FormEvent) {
    e.preventDefault()
    if (!wKg) return
    addWeight({ petId: pet!.id, date: wDate || new Date().toISOString().slice(0, 10), weightKg: Number(wKg) })
    setWKg('')
  }

  return (
    <div>
      <PageHeader
        title="Diet tracking"
        icon="📊"
        subtitle={`Meals, portions eaten, and weight over time for ${pet.name}.`}
      />

      <div className="range-tabs" role="tablist" aria-label="Time range">
        {(['day', 'week', 'month'] as Range[]).map((r) => (
          <button
            key={r}
            role="tab"
            aria-selected={range === r}
            className={`range-tab${range === r ? ' active' : ''}`}
            onClick={() => setRange(r)}
          >
            {r === 'day' ? 'Today' : r === 'week' ? 'Past week' : 'Past month'}
          </button>
        ))}
      </div>

      <div className="stat-row">
        <Card className="stat">
          <div className="stat-label">Avg. eaten / day</div>
          <div className="stat-value">{avgEaten} <span className="unit">g</span></div>
        </Card>
        <Card className="stat">
          <div className="stat-label">Portion finished</div>
          <div className="stat-value">{eatenPct}<span className="unit">%</span></div>
          <div className="stat-sub">{totalEaten}g of {totalOffered}g offered</div>
        </Card>
        <Card className="stat">
          <div className="stat-label">Calorie target</div>
          <div className="stat-value">{cal.target} <span className="unit">kcal</span></div>
        </Card>
      </div>

      <div className="two-col">
        <Card>
          <h2>Portions: offered vs. eaten</h2>
          {intakeSeries.length ? (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={intakeSeries} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--grid)" />
                <XAxis dataKey="date" stroke="var(--axis)" fontSize={12} />
                <YAxis stroke="var(--axis)" fontSize={12} unit="g" />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend />
                <Bar dataKey="offered" name="Offered" fill="var(--chart-2)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="eaten" name="Eaten" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="muted">No meals logged in this range yet.</p>
          )}
        </Card>

        <Card>
          <h2>Weight trend</h2>
          {weightSeries.length ? (
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={weightSeries} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--grid)" />
                <XAxis dataKey="date" stroke="var(--axis)" fontSize={12} />
                <YAxis stroke="var(--axis)" fontSize={12} unit="kg" domain={['dataMin - 0.5', 'dataMax + 0.5']} />
                <Tooltip contentStyle={tooltipStyle} />
                <ReferenceLine y={pet.weightKg} stroke="var(--chart-3)" strokeDasharray="4 4" />
                <Line type="monotone" dataKey="kg" name="Weight" stroke="var(--chart-1)" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="muted">Log a weight to see the trend.</p>
          )}
        </Card>
      </div>

      <div className="two-col">
        <Card>
          <h2>Log a meal</h2>
          <form onSubmit={submitMeal} className="form-grid">
            <label className="full">
              Food
              <input value={food} onChange={(e) => setFood(e.target.value)} placeholder="e.g. Pro Plan Weight Mgmt" required />
            </label>
            <label>
              Offered (g)
              <input type="number" min="0" value={offered} onChange={(e) => setOffered(e.target.value)} required />
            </label>
            <label>
              Eaten (g)
              <input type="number" min="0" value={eaten} onChange={(e) => setEaten(e.target.value)} placeholder="= offered" />
            </label>
            <label className="full">
              When
              <input type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} />
            </label>
            <div className="form-actions full">
              <button className="btn primary" type="submit">Add meal</button>
            </div>
          </form>
        </Card>

        <Card>
          <h2>Log a weight</h2>
          <form onSubmit={submitWeight} className="form-grid">
            <label>
              Date
              <input type="date" value={wDate} onChange={(e) => setWDate(e.target.value)} />
            </label>
            <label>
              Weight (kg)
              <input type="number" step="0.1" min="0" value={wKg} onChange={(e) => setWKg(e.target.value)} required />
            </label>
            <div className="form-actions full">
              <button className="btn primary" type="submit">Add weight</button>
            </div>
          </form>
          <DisclaimerInline topic="trend" />
        </Card>
      </div>

      <Card>
        <h2>Recent meals</h2>
        {meals.length ? (
          <table className="data-table">
            <thead>
              <tr><th>When</th><th>Food</th><th>Offered</th><th>Eaten</th><th></th></tr>
            </thead>
            <tbody>
              {[...meals].reverse().slice(0, 12).map((m) => (
                <tr key={m.id}>
                  <td>{new Date(m.at).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</td>
                  <td>{m.food}</td>
                  <td>{m.offeredG} g</td>
                  <td>{m.eatenG} g</td>
                  <td><button className="btn danger-ghost sm" onClick={() => removeMeal(m.id)}>✕</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="muted">No meals logged yet.</p>
        )}
      </Card>
    </div>
  )
}

const tooltipStyle = {
  background: 'var(--card)',
  border: '1px solid var(--border)',
  borderRadius: 8,
  color: 'var(--text)',
  fontSize: 13,
}
