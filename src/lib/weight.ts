import type { Pet } from '../types'
import { findBreed } from '../data/breeds'

export type WeightStatus = 'underweight' | 'healthy' | 'overweight' | 'obese'

export interface WeightAssessment {
  status: WeightStatus
  /** ideal weight (midpoint of the healthy range) in kg */
  idealKg: number
  /** healthy range for context */
  rangeMinKg: number
  rangeMaxKg: number
  /** signed percent difference from the ideal (positive = above) */
  percentFromIdeal: number
  /** absolute kg to lose (positive) or gain (negative -> gain) to reach ideal */
  deltaKg: number
  /** suggested weekly change rate in kg (safe) */
  weeklyRateKg: number
  /** estimated weeks to reach ideal at the safe rate */
  weeksToTarget: number
  headline: string
  detail: string
}

export function ageInMonths(birthDate: string, today = new Date()): number {
  const b = new Date(birthDate)
  if (isNaN(b.getTime())) return 0
  const months =
    (today.getFullYear() - b.getFullYear()) * 12 + (today.getMonth() - b.getMonth())
  return Math.max(0, months)
}

/**
 * Assess whether the pet is under/healthy/over weight relative to its breed
 * standard, adjusted for whether it has reached adult age.
 *
 * Thresholds follow the common veterinary convention that ~10–20% above ideal
 * is "overweight" and >20% above is "obese".
 */
export function assessWeight(pet: Pet, today = new Date()): WeightAssessment {
  const std = findBreed(pet.species, pet.breed)
  const months = ageInMonths(pet.birthDate, today)

  // Fallbacks if breed unknown.
  let rangeMinKg = std?.minKg ?? (pet.species === 'cat' ? 3.5 : 5)
  let rangeMaxKg = std?.maxKg ?? (pet.species === 'cat' ? 5.5 : 30)
  const adultMonths = std?.adultMonths ?? 12

  // Puppies/kittens: scale the expected range down by growth fraction so a
  // young animal isn't flagged "underweight" just for being small.
  const isAdult = months >= adultMonths
  let growthNote = ''
  if (!isAdult && months > 0) {
    const frac = Math.min(1, Math.max(0.2, months / adultMonths))
    rangeMinKg = rangeMinKg * frac
    rangeMaxKg = rangeMaxKg * frac
    growthNote =
      ' This is a growing animal, so the healthy range is scaled to its age — expect the target to rise as it matures.'
  }

  const idealKg = (rangeMinKg + rangeMaxKg) / 2
  const percentFromIdeal = ((pet.weightKg - idealKg) / idealKg) * 100

  let status: WeightStatus
  if (pet.weightKg < rangeMinKg) status = 'underweight'
  else if (pet.weightKg <= rangeMaxKg) status = 'healthy'
  else if (percentFromIdeal <= 20) status = 'overweight'
  else status = 'obese'

  // Target: for healthy pets, stay at current weight; otherwise move to the
  // nearest edge of the healthy range (a realistic, non-drastic goal).
  let targetKg = pet.weightKg
  if (status === 'underweight') targetKg = rangeMinKg
  else if (status === 'overweight' || status === 'obese') targetKg = rangeMaxKg
  const deltaKg = pet.weightKg - targetKg // positive => needs to lose

  // Safe rate: cats ~0.5–1% of body weight/week, dogs ~1–2%/week.
  const weeklyPct = pet.species === 'cat' ? 0.008 : 0.015
  const weeklyRateKg = Math.max(0.02, pet.weightKg * weeklyPct)
  const weeksToTarget = Math.ceil(Math.abs(deltaKg) / weeklyRateKg)

  const pctAbs = Math.abs(percentFromIdeal)
  let headline: string
  let detail: string
  switch (status) {
    case 'healthy':
      headline = `${pet.name} is at a healthy weight`
      detail = `At ${pet.weightKg} kg, ${pet.name} sits within the healthy range of ${rangeMinKg.toFixed(1)}–${rangeMaxKg.toFixed(1)} kg for a ${pet.breed}. Keep doing what you're doing.${growthNote}`
      break
    case 'underweight':
      headline = `${pet.name} is ${pctAbs.toFixed(0)}% below ideal weight`
      detail = `At ${pet.weightKg} kg, ${pet.name} is under the healthy range (${rangeMinKg.toFixed(1)}–${rangeMaxKg.toFixed(1)} kg). Aim to gain about ${Math.abs(deltaKg).toFixed(1)} kg to reach ${targetKg.toFixed(1)} kg, roughly ${weeksToTarget} week(s) at a safe pace.${growthNote}`
      break
    case 'overweight':
      headline = `${pet.name} is ${pctAbs.toFixed(0)}% above ideal weight`
      detail = `At ${pet.weightKg} kg, ${pet.name} is above the healthy range (${rangeMinKg.toFixed(1)}–${rangeMaxKg.toFixed(1)} kg). Aim to lose about ${deltaKg.toFixed(1)} kg to reach ${targetKg.toFixed(1)} kg, roughly ${weeksToTarget} week(s) at a safe ~${(weeklyPct * 100).toFixed(1)}%/week pace.${growthNote}`
      break
    default: // obese
      headline = `${pet.name} is ${pctAbs.toFixed(0)}% above ideal weight`
      detail = `At ${pet.weightKg} kg, ${pet.name} is well above the healthy range (${rangeMinKg.toFixed(1)}–${rangeMaxKg.toFixed(1)} kg). A gradual loss of about ${deltaKg.toFixed(1)} kg to reach ${targetKg.toFixed(1)} kg is the goal — around ${weeksToTarget} week(s) at a safe pace. Because this is a larger change, plan it with your veterinarian.${growthNote}`
      break
  }

  return {
    status,
    idealKg,
    rangeMinKg,
    rangeMaxKg,
    percentFromIdeal,
    deltaKg,
    weeklyRateKg,
    weeksToTarget,
    headline,
    detail,
  }
}

/**
 * Resting energy requirement and daily calorie target (kcal/day).
 * RER = 70 * (weight_kg ^ 0.75); daily need = RER * activity/goal factor.
 */
export function dailyCalories(pet: Pet): { rer: number; target: number; factorLabel: string } {
  const rer = 70 * Math.pow(pet.weightKg, 0.75)
  let factor = 1.6
  let label = 'neutered adult, moderate activity'

  if (!pet.neutered) {
    factor = 1.8
    label = 'intact adult'
  }
  if (pet.activity === 'low') {
    factor = pet.neutered ? 1.4 : 1.6
    label = 'low activity'
  } else if (pet.activity === 'high') {
    factor = 2.0
    label = 'high activity'
  }
  if (pet.goal === 'lose') {
    factor = 1.0
    label = 'weight loss (feed to target weight)'
  } else if (pet.goal === 'gain') {
    factor = 1.8
    label = 'weight gain'
  }

  return { rer: Math.round(rer), target: Math.round(rer * factor), factorLabel: label }
}
