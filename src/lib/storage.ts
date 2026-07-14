import type { Pet, MealEntry, WeightEntry, Reminder, ChatMessage } from '../types'

// Simple, dependency-free persistence layer over localStorage.
// Each collection is namespaced under a versioned key.

const NS = 'pawplan.v1'

const KEYS = {
  pets: `${NS}.pets`,
  meals: `${NS}.meals`,
  weights: `${NS}.weights`,
  reminders: `${NS}.reminders`,
  chats: `${NS}.chats`,
  activePet: `${NS}.activePet`,
} as const

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function write<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // storage full / unavailable — fail silently in this offline demo
  }
}

export const store = {
  getPets: () => read<Pet[]>(KEYS.pets, []),
  setPets: (pets: Pet[]) => write(KEYS.pets, pets),

  getMeals: () => read<MealEntry[]>(KEYS.meals, []),
  setMeals: (meals: MealEntry[]) => write(KEYS.meals, meals),

  getWeights: () => read<WeightEntry[]>(KEYS.weights, []),
  setWeights: (weights: WeightEntry[]) => write(KEYS.weights, weights),

  getReminders: () => read<Reminder[]>(KEYS.reminders, []),
  setReminders: (reminders: Reminder[]) => write(KEYS.reminders, reminders),

  getChats: () => read<ChatMessage[]>(KEYS.chats, []),
  setChats: (chats: ChatMessage[]) => write(KEYS.chats, chats),

  getActivePet: () => read<string | null>(KEYS.activePet, null),
  setActivePet: (id: string | null) => write(KEYS.activePet, id),
}

export function uid(prefix = ''): string {
  const rand = Math.random().toString(36).slice(2, 9)
  const time = Date.now().toString(36)
  return `${prefix}${time}${rand}`
}
