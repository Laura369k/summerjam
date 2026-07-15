'use client'

import Link from 'next/link'
import { usePets } from '@/context/PetContext'
import { assessWeight, dailyCalories, ageInMonths } from '@/lib/weight'
import { nextFireDate, describeDays } from '@/lib/reminders'
import { PageHeader, Card, NoPet, StatusBadge } from '@/components/ui'

export default function Dashboard() {
  const { activePet, mealsFor, weightsFor, remindersFor } = usePets()

  if (!activePet) {
    return (
      <div>
        <PageHeader title="Welcome to PawPlan Premium" icon="🐾" subtitle="Your ad-free companion for diet, health, and everyday care." />
        <NoPet />
      </div>
    )
  }

  const pet = activePet
  const assessment = assessWeight(pet)
  const cal = dailyCalories(pet)
  const months = ageInMonths(pet.birthDate)

  const today = new Date().toISOString().slice(0, 10)
  const meals = mealsFor(pet.id)
  const todaysMeals = meals.filter((m) => m.at.slice(0, 10) === today)
  const eatenToday = todaysMeals.reduce((s, m) => s + m.eatenG, 0)

  const weights = weightsFor(pet.id)
  const firstW = weights[0]?.weightKg
  const lastW = weights[weights.length - 1]?.weightKg
  const weightTrend = firstW != null && lastW != null ? lastW - firstW : 0

  const reminders = remindersFor(pet.id).filter((r) => r.enabled)
  const upcoming = reminders
    .map((r) => ({ r, when: nextFireDate(r) }))
    .filter((x) => x.when)
    .sort((a, b) => a.when!.getTime() - b.when!.getTime())[0]

  return (
    <div>
      <PageHeader
        title={`${pet.name}'s dashboard`}
        icon={pet.species === 'cat' ? '🐱' : '🐶'}
        subtitle={`${pet.breed} · ${months >= 12 ? `${Math.floor(months / 12)}y ${months % 12}m` : `${months} months`} · ${pet.weightKg} kg`}
      />

      <div className="stat-row">
        <Card className="stat">
          <div className="stat-label">Body condition</div>
          <div className="stat-value"><StatusBadge status={assessment.status} /></div>
          <div className="stat-sub">{Math.abs(assessment.percentFromIdeal).toFixed(0)}% {assessment.percentFromIdeal >= 0 ? 'above' : 'below'} ideal ({assessment.idealKg.toFixed(1)} kg)</div>
        </Card>
        <Card className="stat">
          <div className="stat-label">Daily calorie target</div>
          <div className="stat-value">{cal.target} <span className="unit">kcal</span></div>
          <div className="stat-sub">{cal.factorLabel}</div>
        </Card>
        <Card className="stat">
          <div className="stat-label">Eaten today</div>
          <div className="stat-value">{eatenToday} <span className="unit">g</span></div>
          <div className="stat-sub">{todaysMeals.length} meal{todaysMeals.length === 1 ? '' : 's'} logged</div>
        </Card>
        <Card className="stat">
          <div className="stat-label">Weight trend</div>
          <div className="stat-value">
            {weightTrend === 0 ? '—' : `${weightTrend > 0 ? '+' : ''}${weightTrend.toFixed(1)}`} <span className="unit">kg</span>
          </div>
          <div className="stat-sub">since first entry</div>
        </Card>
      </div>

      <div className="two-col">
        <Card>
          <h2>Health snapshot</h2>
          <p>{assessment.detail}</p>
          <div className="inline-actions">
            <Link href="/weight" className="btn ghost">Full weight check</Link>
            <Link href="/food" className="btn ghost">Food picks</Link>
          </div>
        </Card>

        <Card>
          <h2>Next feeding reminder</h2>
          {upcoming ? (
            <div>
              <p className="big-time">{upcoming.when!.toLocaleString([], { weekday: 'short', hour: '2-digit', minute: '2-digit' })}</p>
              <p className="muted">{upcoming.r.label} · {describeDays(upcoming.r.days)}</p>
            </div>
          ) : (
            <p className="muted">No active reminders. <Link href="/reminders">Set one up →</Link></p>
          )}
        </Card>
      </div>

      <Card>
        <h2>Jump back in</h2>
        <div className="quick-links">
          <Link href="/diet" className="quick-link"><span aria-hidden>📊</span> Log a meal</Link>
          <Link href="/assistant" className="quick-link"><span aria-hidden>💬</span> Ask the assistant</Link>
          <Link href="/shop" className="quick-link"><span aria-hidden>🛒</span> Find cheap food</Link>
          <Link href="/vets" className="quick-link"><span aria-hidden>🏥</span> Nearby vets</Link>
          <Link href="/guides" className="quick-link"><span aria-hidden>📖</span> Care guides</Link>
        </div>
      </Card>
    </div>
  )
}
