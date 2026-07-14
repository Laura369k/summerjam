import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Pet, MealEntry, WeightEntry, Reminder, ChatMessage } from '../types'
import { store, uid } from '../lib/storage'

interface PetContextValue {
  pets: Pet[]
  activePet: Pet | null
  activePetId: string | null
  setActivePetId: (id: string | null) => void

  addPet: (pet: Omit<Pet, 'id' | 'createdAt'>) => Pet
  updatePet: (id: string, patch: Partial<Pet>) => void
  removePet: (id: string) => void

  meals: MealEntry[]
  mealsFor: (petId: string) => MealEntry[]
  addMeal: (meal: Omit<MealEntry, 'id'>) => void
  removeMeal: (id: string) => void

  weights: WeightEntry[]
  weightsFor: (petId: string) => WeightEntry[]
  addWeight: (entry: Omit<WeightEntry, 'id'>) => void
  removeWeight: (id: string) => void

  reminders: Reminder[]
  remindersFor: (petId: string) => Reminder[]
  addReminder: (r: Omit<Reminder, 'id'>) => void
  updateReminder: (id: string, patch: Partial<Reminder>) => void
  removeReminder: (id: string) => void

  chats: ChatMessage[]
  chatsFor: (petId: string) => ChatMessage[]
  addChat: (m: Omit<ChatMessage, 'id'>) => void
  clearChats: (petId: string) => void
}

const PetContext = createContext<PetContextValue | null>(null)

export function PetProvider({ children }: { children: ReactNode }) {
  const [pets, setPets] = useState<Pet[]>(() => store.getPets())
  const [meals, setMeals] = useState<MealEntry[]>(() => store.getMeals())
  const [weights, setWeights] = useState<WeightEntry[]>(() => store.getWeights())
  const [reminders, setReminders] = useState<Reminder[]>(() => store.getReminders())
  const [chats, setChats] = useState<ChatMessage[]>(() => store.getChats())
  const [activePetId, setActivePetIdState] = useState<string | null>(() => store.getActivePet())

  // Persist on change.
  useEffect(() => store.setPets(pets), [pets])
  useEffect(() => store.setMeals(meals), [meals])
  useEffect(() => store.setWeights(weights), [weights])
  useEffect(() => store.setReminders(reminders), [reminders])
  useEffect(() => store.setChats(chats), [chats])
  useEffect(() => store.setActivePet(activePetId), [activePetId])

  // Keep an active pet selected whenever possible.
  useEffect(() => {
    if (pets.length === 0) {
      if (activePetId !== null) setActivePetIdState(null)
      return
    }
    if (!activePetId || !pets.some((p) => p.id === activePetId)) {
      setActivePetIdState(pets[0].id)
    }
  }, [pets, activePetId])

  const setActivePetId = (id: string | null) => setActivePetIdState(id)

  const value = useMemo<PetContextValue>(() => {
    const activePet = pets.find((p) => p.id === activePetId) ?? null

    return {
      pets,
      activePet,
      activePetId,
      setActivePetId,

      addPet: (data) => {
        const pet: Pet = { ...data, id: uid('pet_'), createdAt: new Date().toISOString() }
        setPets((prev) => [...prev, pet])
        setActivePetIdState(pet.id)
        // seed an initial weight point so charts have a starting value
        setWeights((prev) => [
          ...prev,
          { id: uid('w_'), petId: pet.id, date: new Date().toISOString().slice(0, 10), weightKg: pet.weightKg },
        ])
        return pet
      },
      updatePet: (id, patch) =>
        setPets((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p))),
      removePet: (id) => {
        setPets((prev) => prev.filter((p) => p.id !== id))
        setMeals((prev) => prev.filter((m) => m.petId !== id))
        setWeights((prev) => prev.filter((w) => w.petId !== id))
        setReminders((prev) => prev.filter((r) => r.petId !== id))
        setChats((prev) => prev.filter((c) => c.petId !== id))
      },

      meals,
      mealsFor: (petId) =>
        meals.filter((m) => m.petId === petId).sort((a, b) => a.at.localeCompare(b.at)),
      addMeal: (meal) => setMeals((prev) => [...prev, { ...meal, id: uid('m_') }]),
      removeMeal: (id) => setMeals((prev) => prev.filter((m) => m.id !== id)),

      weights,
      weightsFor: (petId) =>
        weights.filter((w) => w.petId === petId).sort((a, b) => a.date.localeCompare(b.date)),
      addWeight: (entry) => {
        setWeights((prev) => [...prev, { ...entry, id: uid('w_') }])
        // keep the pet's headline weight in sync with the latest entry
        setPets((prev) => prev.map((p) => (p.id === entry.petId ? { ...p, weightKg: entry.weightKg } : p)))
      },
      removeWeight: (id) => setWeights((prev) => prev.filter((w) => w.id !== id)),

      reminders,
      remindersFor: (petId) => reminders.filter((r) => r.petId === petId),
      addReminder: (r) => setReminders((prev) => [...prev, { ...r, id: uid('r_') }]),
      updateReminder: (id, patch) =>
        setReminders((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r))),
      removeReminder: (id) => setReminders((prev) => prev.filter((r) => r.id !== id)),

      chats,
      chatsFor: (petId) => chats.filter((c) => c.petId === petId).sort((a, b) => a.at.localeCompare(b.at)),
      addChat: (m) => setChats((prev) => [...prev, { ...m, id: uid('c_') }]),
      clearChats: (petId) => setChats((prev) => prev.filter((c) => c.petId !== petId)),
    }
  }, [pets, meals, weights, reminders, chats, activePetId])

  return <PetContext.Provider value={value}>{children}</PetContext.Provider>
}

export function usePets(): PetContextValue {
  const ctx = useContext(PetContext)
  if (!ctx) throw new Error('usePets must be used within a PetProvider')
  return ctx
}
