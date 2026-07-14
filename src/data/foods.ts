import type { Species, WeightGoal } from '../types'

export interface FoodProduct {
  brand: string
  product: string
  species: Species
  /** which goals this food best supports */
  goals: WeightGoal[]
  form: 'dry' | 'wet' | 'both'
  /** ingredients to avoid this food for (allergen keywords) */
  contains: string[]
  /** headline nutrition per typical serving */
  protein: number // % crude protein
  fat: number // % crude fat
  fiber: number // % crude fiber
  kcalPerCup: number
  priceTier: 1 | 2 | 3 // 1 = budget, 3 = premium
  notes: string
}

// A curated, illustrative catalogue. Real availability and formulas change —
// always confirm the current label and check with your vet before switching diets.
export const FOODS: FoodProduct[] = [
  // ---- Dog: weight loss ----
  { brand: 'Hill\'s', product: 'Science Diet Perfect Weight', species: 'dog', goals: ['lose'], form: 'both', contains: ['chicken', 'grain'], protein: 25, fat: 9, fiber: 12, kcalPerCup: 290, priceTier: 3, notes: 'Higher fiber + L-carnitine to support fat loss while keeping the pet full.' },
  { brand: 'Royal Canin', product: 'Satiety Weight Management', species: 'dog', goals: ['lose'], form: 'both', contains: ['chicken', 'grain'], protein: 30, fat: 10, fiber: 16, kcalPerCup: 260, priceTier: 3, notes: 'Very high fiber; therapeutic line often sold via vets.' },
  { brand: 'Purina', product: 'Pro Plan Weight Management', species: 'dog', goals: ['lose', 'maintain'], form: 'dry', contains: ['chicken', 'grain'], protein: 27, fat: 12, fiber: 6, kcalPerCup: 360, priceTier: 2, notes: 'Widely available mid-tier option.' },

  // ---- Dog: maintenance ----
  { brand: 'Purina', product: 'Dog Chow Complete Adult', species: 'dog', goals: ['maintain'], form: 'dry', contains: ['chicken', 'beef', 'grain'], protein: 21, fat: 10, fiber: 4.5, kcalPerCup: 370, priceTier: 1, notes: 'Budget everyday complete diet.' },
  { brand: 'Blue Buffalo', product: 'Life Protection Adult', species: 'dog', goals: ['maintain'], form: 'both', contains: ['chicken', 'grain'], protein: 24, fat: 14, fiber: 5, kcalPerCup: 375, priceTier: 2, notes: 'No poultry by-product meal; added antioxidants.' },
  { brand: 'Wellness', product: 'CORE Grain-Free Original', species: 'dog', goals: ['maintain'], form: 'dry', contains: ['turkey', 'chicken'], protein: 34, fat: 16, fiber: 4, kcalPerCup: 400, priceTier: 3, notes: 'Grain-free; useful when grain sensitivity is suspected.' },

  // ---- Dog: weight gain / high energy ----
  { brand: 'Purina', product: 'Pro Plan Sport 30/20', species: 'dog', goals: ['gain', 'maintain'], form: 'dry', contains: ['chicken', 'grain'], protein: 30, fat: 20, fiber: 3, kcalPerCup: 475, priceTier: 2, notes: 'Calorie-dense for underweight or highly active dogs.' },
  { brand: 'Hill\'s', product: 'Science Diet Puppy', species: 'dog', goals: ['gain'], form: 'both', contains: ['chicken', 'grain'], protein: 28, fat: 17, fiber: 3, kcalPerCup: 420, priceTier: 3, notes: 'Growth formula; also used to rebuild condition under vet guidance.' },

  // ---- Cat: weight loss ----
  { brand: 'Hill\'s', product: 'Science Diet Perfect Weight Cat', species: 'cat', goals: ['lose'], form: 'both', contains: ['chicken', 'grain'], protein: 38, fat: 11, fiber: 9, kcalPerCup: 290, priceTier: 3, notes: 'Formulated for indoor overweight cats.' },
  { brand: 'Royal Canin', product: 'Weight Care Cat', species: 'cat', goals: ['lose', 'maintain'], form: 'both', contains: ['chicken', 'grain'], protein: 32, fat: 10, fiber: 8, kcalPerCup: 300, priceTier: 3, notes: 'Reduced fat, satiety-focused.' },

  // ---- Cat: maintenance ----
  { brand: 'Purina', product: 'ONE Tender Selects Adult', species: 'cat', goals: ['maintain'], form: 'dry', contains: ['chicken', 'grain'], protein: 34, fat: 13, fiber: 2, kcalPerCup: 425, priceTier: 2, notes: 'Real-meat first ingredient, mid-tier.' },
  { brand: 'Friskies', product: 'Surfin\' & Turfin\' Favorites (wet)', species: 'cat', goals: ['maintain'], form: 'wet', contains: ['fish', 'chicken'], protein: 11, fat: 3, fiber: 1.5, kcalPerCup: 170, priceTier: 1, notes: 'Budget wet food; wet diets aid hydration.' },
  { brand: 'Blue Buffalo', product: 'Wilderness Chicken (grain-free)', species: 'cat', goals: ['maintain', 'gain'], form: 'both', contains: ['chicken'], protein: 40, fat: 18, fiber: 4, kcalPerCup: 440, priceTier: 3, notes: 'High-protein, grain-free.' },

  // ---- Cat: weight gain ----
  { brand: 'Royal Canin', product: 'Kitten', species: 'cat', goals: ['gain'], form: 'both', contains: ['chicken', 'grain'], protein: 36, fat: 20, fiber: 4, kcalPerCup: 470, priceTier: 3, notes: 'Energy-dense growth diet; used to rebuild condition under vet care.' },
]

export function recommendFoods(
  species: Species,
  goal: WeightGoal,
  allergies: string[],
): { good: FoodProduct[]; avoid: FoodProduct[] } {
  const allergensLower = allergies.map((a) => a.trim().toLowerCase()).filter(Boolean)
  const bySpecies = FOODS.filter((f) => f.species === species)
  const matchesGoal = bySpecies.filter((f) => f.goals.includes(goal))

  const good: FoodProduct[] = []
  const avoid: FoodProduct[] = []
  for (const f of matchesGoal) {
    const clash = f.contains.some((ing) =>
      allergensLower.some((al) => ing.toLowerCase().includes(al) || al.includes(ing.toLowerCase())),
    )
    if (clash) avoid.push(f)
    else good.push(f)
  }
  // Sort recommendations by price (budget first) so affordability is visible.
  good.sort((a, b) => a.priceTier - b.priceTier)
  return { good, avoid }
}
