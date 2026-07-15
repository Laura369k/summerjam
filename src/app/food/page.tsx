'use client'

import Link from 'next/link'
import { usePets } from '@/context/PetContext'
import { recommendFoods, type FoodProduct } from '@/data/foods'
import { assessWeight, dailyCalories } from '@/lib/weight'
import { PageHeader, Card, NoPet } from '@/components/ui'
import { DisclaimerInline } from '@/components/Disclaimer'

const GOAL_LABEL = { lose: 'weight loss', maintain: 'maintenance', gain: 'weight gain' } as const
const TIER_LABEL = ['', 'Budget', 'Mid-range', 'Premium']

function FoodRow({ f, dailyKcal }: { f: FoodProduct; dailyKcal: number }) {
  // rough cups/day from the calorie target and this food's energy density
  const cups = dailyKcal / f.kcalPerCup
  return (
    <div className="food-item">
      <div className="food-item-head">
        <div>
          <h3>{f.brand} {f.product}</h3>
          <p className="muted">{f.notes}</p>
        </div>
        <span className={`badge tier-${f.priceTier}`}>{TIER_LABEL[f.priceTier]}</span>
      </div>
      <div className="food-nutrition">
        <span title="Crude protein">Protein <b>{f.protein}%</b></span>
        <span title="Crude fat">Fat <b>{f.fat}%</b></span>
        <span title="Crude fiber">Fiber <b>{f.fiber}%</b></span>
        <span>Energy <b>{f.kcalPerCup} kcal/cup</b></span>
        <span>Form <b>{f.form}</b></span>
      </div>
      <p className="food-portion">
        Approx. <b>{cups.toFixed(2)} cups/day</b> to hit the calorie target (split across meals; confirm with the bag's feeding chart).
      </p>
    </div>
  )
}

export default function FoodPicks() {
  const { activePet } = usePets()
  if (!activePet) {
    return (
      <div>
        <PageHeader title="Food recommendations" icon="🥣" />
        <NoPet />
      </div>
    )
  }
  const pet = activePet
  const { good, avoid } = recommendFoods(pet.species, pet.goal, pet.allergies)
  const cal = dailyCalories(pet)
  const a = assessWeight(pet)

  return (
    <div>
      <PageHeader
        title="Food recommendations"
        icon="🥣"
        subtitle={`Matched to ${pet.name}'s profile, ${GOAL_LABEL[pet.goal]} goal${pet.allergies.length ? `, and allergies` : ''}.`}
      />

      <Card>
        <h2>Why these picks</h2>
        <p>
          {pet.name} is a {pet.breed} with a <b>{GOAL_LABEL[pet.goal]}</b> goal and is currently{' '}
          <b>{a.status}</b>. We suggest foods that support that goal, then filter out anything containing your
          recorded allergens{pet.allergies.length ? ` (${pet.allergies.join(', ')})` : ''}. Recommendations are
          sorted with more affordable options first. Aim for about <b>{cal.target} kcal/day</b>.
        </p>
        <DisclaimerInline topic="recommendation" />
      </Card>

      <Card>
        <h2>Recommended for {pet.name}</h2>
        {good.length ? (
          <div className="food-list">
            {good.map((f) => <FoodRow key={f.brand + f.product} f={f} dailyKcal={cal.target} />)}
          </div>
        ) : (
          <p className="muted">
            No catalog match after filtering for allergens. Ask your vet about a therapeutic or novel-protein diet.
          </p>
        )}
      </Card>

      {avoid.length > 0 && (
        <Card>
          <h2>Skip these (allergen conflict)</h2>
          <ul className="avoid-list">
            {avoid.map((f) => (
              <li key={f.brand + f.product}>
                <b>{f.brand} {f.product}</b> — contains {f.contains.filter((c) => pet.allergies.some((al) => c.toLowerCase().includes(al.toLowerCase()) || al.toLowerCase().includes(c.toLowerCase()))).join(', ') || 'a recorded allergen'}
              </li>
            ))}
          </ul>
        </Card>
      )}

      <Card>
        <p className="muted">
          Looking to save money on any of these? Check{' '}
          <Link href="/shop">Where to buy →</Link> for price comparisons and deals.
        </p>
      </Card>
    </div>
  )
}
