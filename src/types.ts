// Shared domain types for the premium pet-care app.

export type Species = 'dog' | 'cat'

export type ActivityLevel = 'low' | 'moderate' | 'high'

export type WeightGoal = 'lose' | 'maintain' | 'gain'

export interface Pet {
  id: string
  name: string
  species: Species
  breed: string
  /** ISO date string (YYYY-MM-DD) */
  birthDate: string
  sex: 'male' | 'female'
  neutered: boolean
  /** current weight in kilograms */
  weightKg: number
  /** height / length at withers in centimeters (optional, improves estimates) */
  heightCm?: number
  activity: ActivityLevel
  allergies: string[]
  goal: WeightGoal
  photo?: string
  notes?: string
  createdAt: string
}

export interface MealEntry {
  id: string
  petId: string
  /** ISO datetime string */
  at: string
  food: string
  /** grams offered */
  offeredG: number
  /** grams actually eaten */
  eatenG: number
  notes?: string
}

export interface WeightEntry {
  id: string
  petId: string
  /** ISO date string */
  date: string
  weightKg: number
  notes?: string
}

export interface Reminder {
  id: string
  petId: string
  label: string
  /** HH:MM 24h */
  time: string
  /** 0-6 (Sun-Sat); empty = every day */
  days: number[]
  enabled: boolean
}

export interface ChatMessage {
  id: string
  petId: string
  role: 'user' | 'assistant'
  text: string
  at: string
}

export interface BreedStandard {
  species: Species
  breed: string
  /** healthy adult weight range in kg */
  minKg: number
  maxKg: number
  /** typical adult height/length range in cm */
  minCm?: number
  maxCm?: number
  /** months until considered adult for growth context */
  adultMonths: number
  coat: 'short' | 'medium' | 'long' | 'double' | 'curly' | 'hairless'
  notes?: string
}
