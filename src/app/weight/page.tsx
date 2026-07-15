'use client'

import { usePets } from '@/context/PetContext'
import { assessWeight, dailyCalories } from '@/lib/weight'
import { findBreed } from '@/data/breeds'
import { PageHeader, Card, NoPet, StatusBadge } from '@/components/ui'
import { DisclaimerInline } from '@/components/Disclaimer'

export default function WeightCheck() {
  const { activePet } = usePets()
  if (!activePet) {
    return (
      <div>
        <PageHeader title="Overweight assessment" icon="⚖️" />
        <NoPet />
      </div>
    )
  }

  const pet = activePet
  const a = assessWeight(pet)
  const cal = dailyCalories(pet)
  const std = findBreed(pet.species, pet.breed)

  // position of current weight on a bar spanning the healthy range +/- a margin
  const lo = a.rangeMinKg * 0.8
  const hi = a.rangeMaxKg * 1.3
  const pct = (v: number) => Math.max(0, Math.min(100, ((v - lo) / (hi - lo)) * 100))
  const target = a.status === 'underweight' ? a.rangeMinKg : a.status === 'healthy' ? pet.weightKg : a.rangeMaxKg

  return (
    <div>
      <PageHeader
        title="Overweight assessment"
        icon="⚖️"
        subtitle={`Based on ${pet.name}'s breed, age, weight${pet.heightCm ? ', and height' : ''}.`}
      />

      <Card>
        <div className="assessment-head">
          <StatusBadge status={a.status} />
          <h2>{a.headline}</h2>
        </div>
        <p>{a.detail}</p>

        <div className="weight-scale" aria-hidden>
          <div className="scale-track">
            <div
              className="scale-healthy"
              style={{ left: `${pct(a.rangeMinKg)}%`, width: `${pct(a.rangeMaxKg) - pct(a.rangeMinKg)}%` }}
            />
            <div className="scale-marker current" style={{ left: `${pct(pet.weightKg)}%` }}>
              <span className="scale-flag">{pet.weightKg} kg</span>
            </div>
            <div className="scale-marker ideal" style={{ left: `${pct(a.idealKg)}%` }} />
          </div>
          <div className="scale-legend">
            <span><i className="dot healthy" /> Healthy range {a.rangeMinKg.toFixed(1)}–{a.rangeMaxKg.toFixed(1)} kg</span>
            <span><i className="dot current" /> Current</span>
            <span><i className="dot ideal" /> Ideal {a.idealKg.toFixed(1)} kg</span>
          </div>
        </div>
      </Card>

      <div className="stat-row">
        <Card className="stat">
          <div className="stat-label">Target weight</div>
          <div className="stat-value">{target.toFixed(1)} <span className="unit">kg</span></div>
          <div className="stat-sub">nearest healthy edge</div>
        </Card>
        <Card className="stat">
          <div className="stat-label">{a.deltaKg >= 0 ? 'To lose' : 'To gain'}</div>
          <div className="stat-value">{Math.abs(a.deltaKg).toFixed(1)} <span className="unit">kg</span></div>
          <div className="stat-sub">{Math.abs(a.percentFromIdeal).toFixed(0)}% from ideal</div>
        </Card>
        <Card className="stat">
          <div className="stat-label">Realistic timeline</div>
          <div className="stat-value">{a.status === 'healthy' ? '—' : `~${a.weeksToTarget}`} <span className="unit">wk</span></div>
          <div className="stat-sub">at a safe {(a.weeklyRateKg).toFixed(2)} kg/wk</div>
        </Card>
        <Card className="stat">
          <div className="stat-label">Calorie target</div>
          <div className="stat-value">{cal.target} <span className="unit">kcal</span></div>
          <div className="stat-sub">{cal.factorLabel}</div>
        </Card>
      </div>

      <div className="two-col">
        <Card>
          <h2>How this is calculated</h2>
          <ul className="explain-list">
            <li><b>Breed range:</b> {pet.breed} healthy adult weight is {std ? `${std.minKg}–${std.maxKg} kg` : 'estimated'}{std?.minCm ? `, typical height ${std.minCm}–${std.maxCm} cm` : ''}.</li>
            <li><b>Age adjustment:</b> the range is scaled down for growing animals so puppies/kittens aren't wrongly flagged as underweight.</li>
            <li><b>Ideal weight:</b> the midpoint of the healthy range ({a.idealKg.toFixed(1)} kg).</li>
            <li><b>Status thresholds:</b> within range = healthy; up to 20% over ideal = overweight; more than 20% over = obese.</li>
            <li><b>Safe pace:</b> {pet.species === 'cat' ? '~0.8%' : '~1.5%'} of body weight per week — faster loss can be dangerous, especially for cats (risk of hepatic lipidosis).</li>
          </ul>
        </Card>
        <Card>
          <h2>Next steps</h2>
          <ol className="explain-list">
            <li>Feed to the calorie target above, weighing portions with a scale.</li>
            <li>Log meals and weekly weigh-ins under Diet tracking to watch the trend.</li>
            <li>Check the Food picks tab for diets matched to this goal.</li>
            <li>Recheck body condition every 2–4 weeks and adjust.</li>
          </ol>
          <DisclaimerInline topic="assessment" />
        </Card>
      </div>
    </div>
  )
}
