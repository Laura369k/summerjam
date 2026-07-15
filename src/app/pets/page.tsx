'use client'

import { useState } from 'react'
import { usePets } from '@/context/PetContext'
import { breedsFor } from '@/data/breeds'
import { ageInMonths } from '@/lib/weight'
import type { Pet, Species, ActivityLevel, WeightGoal } from '@/types'
import { PageHeader, Card } from '@/components/ui'

type FormState = Omit<Pet, 'id' | 'createdAt'>

function emptyForm(): FormState {
  return {
    name: '',
    species: 'dog',
    breed: 'Mixed / Unknown',
    birthDate: '',
    sex: 'male',
    neutered: true,
    weightKg: 0,
    heightCm: undefined,
    activity: 'moderate',
    allergies: [],
    goal: 'maintain',
    notes: '',
  }
}

function petToForm(p: Pet): FormState {
  const { id: _id, createdAt: _c, ...rest } = p
  return rest
}

export default function PetsPage() {
  const { pets, addPet, updatePet, removePet, setActivePetId, activePetId } = usePets()
  const [editing, setEditing] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<FormState>(emptyForm())
  const [allergyText, setAllergyText] = useState('')

  const breeds = breedsFor(form.species)

  function startAdd() {
    setForm(emptyForm())
    setAllergyText('')
    setEditing(null)
    setShowForm(true)
  }

  function startEdit(p: Pet) {
    setForm(petToForm(p))
    setAllergyText(p.allergies.join(', '))
    setEditing(p.id)
    setShowForm(true)
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const allergies = allergyText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    const payload = { ...form, allergies, weightKg: Number(form.weightKg) || 0 }
    if (editing) updatePet(editing, payload)
    else addPet(payload)
    setShowForm(false)
    setEditing(null)
  }

  function set<K extends keyof FormState>(key: K, val: FormState[K]) {
    setForm((f) => {
      const next = { ...f, [key]: val }
      // reset breed to the first valid one when switching species
      if (key === 'species') {
        const list = breedsFor(val as Species)
        next.breed = list[0]?.breed ?? 'Mixed / Unknown'
      }
      return next
    })
  }

  return (
    <div>
      <PageHeader title="Your pets" icon="🐾" subtitle="Rich profiles power every personalized feature in the app." />

      <div className="toolbar">
        <button className="btn primary" onClick={startAdd}>+ Add pet</button>
      </div>

      {pets.length === 0 && !showForm && (
        <Card>
          <p>No pets yet. Add your first companion to get started.</p>
        </Card>
      )}

      <div className="pet-grid">
        {pets.map((p) => {
          const months = ageInMonths(p.birthDate)
          const years = Math.floor(months / 12)
          return (
            <Card key={p.id} className={p.id === activePetId ? 'pet-card active' : 'pet-card'}>
              <div className="pet-card-head">
                <span className="pet-avatar" aria-hidden>{p.species === 'cat' ? '🐱' : '🐶'}</span>
                <div>
                  <h3>{p.name}</h3>
                  <p className="muted">{p.breed}</p>
                </div>
              </div>
              <ul className="pet-facts">
                <li><span>Age</span><b>{years >= 1 ? `${years}y ${months % 12}m` : `${months}m`}</b></li>
                <li><span>Weight</span><b>{p.weightKg} kg</b></li>
                {p.heightCm ? <li><span>Height</span><b>{p.heightCm} cm</b></li> : null}
                <li><span>Sex</span><b>{p.sex}{p.neutered ? ', fixed' : ''}</b></li>
                <li><span>Activity</span><b>{p.activity}</b></li>
                <li><span>Goal</span><b>{p.goal}</b></li>
                <li><span>Allergies</span><b>{p.allergies.length ? p.allergies.join(', ') : 'none'}</b></li>
              </ul>
              {p.notes && <p className="pet-notes">{p.notes}</p>}
              <div className="pet-card-actions">
                {p.id === activePetId ? (
                  <span className="badge status-healthy">Active</span>
                ) : (
                  <button className="btn ghost" onClick={() => setActivePetId(p.id)}>Set active</button>
                )}
                <button className="btn ghost" onClick={() => startEdit(p)}>Edit</button>
                <button
                  className="btn danger-ghost"
                  onClick={() => {
                    if (confirm(`Remove ${p.name} and all their logs? This can't be undone.`)) removePet(p.id)
                  }}
                >
                  Delete
                </button>
              </div>
            </Card>
          )
        })}
      </div>

      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editing ? 'Edit pet' : 'Add a pet'}</h2>
            <form onSubmit={submit} className="form-grid">
              <label>
                Name
                <input required value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="e.g. Bella" />
              </label>
              <label>
                Species
                <select value={form.species} onChange={(e) => set('species', e.target.value as Species)}>
                  <option value="dog">Dog</option>
                  <option value="cat">Cat</option>
                </select>
              </label>
              <label>
                Breed
                <select value={form.breed} onChange={(e) => set('breed', e.target.value)}>
                  {breeds.map((b) => (
                    <option key={b.breed} value={b.breed}>{b.breed}</option>
                  ))}
                </select>
              </label>
              <label>
                Birth date
                <input type="date" value={form.birthDate} onChange={(e) => set('birthDate', e.target.value)} />
              </label>
              <label>
                Sex
                <select value={form.sex} onChange={(e) => set('sex', e.target.value as 'male' | 'female')}>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </label>
              <label className="checkbox">
                <input type="checkbox" checked={form.neutered} onChange={(e) => set('neutered', e.target.checked)} />
                Neutered / spayed
              </label>
              <label>
                Weight (kg)
                <input type="number" step="0.1" min="0" required value={form.weightKg || ''} onChange={(e) => set('weightKg', Number(e.target.value))} />
              </label>
              <label>
                Height / length (cm, optional)
                <input type="number" step="1" min="0" value={form.heightCm ?? ''} onChange={(e) => set('heightCm', e.target.value ? Number(e.target.value) : undefined)} />
              </label>
              <label>
                Activity level
                <select value={form.activity} onChange={(e) => set('activity', e.target.value as ActivityLevel)}>
                  <option value="low">Low</option>
                  <option value="moderate">Moderate</option>
                  <option value="high">High</option>
                </select>
              </label>
              <label>
                Weight goal
                <select value={form.goal} onChange={(e) => set('goal', e.target.value as WeightGoal)}>
                  <option value="lose">Lose weight</option>
                  <option value="maintain">Maintain</option>
                  <option value="gain">Gain weight</option>
                </select>
              </label>
              <label className="full">
                Allergies / intolerances (comma-separated)
                <input value={allergyText} onChange={(e) => setAllergyText(e.target.value)} placeholder="e.g. chicken, grain" />
              </label>
              <label className="full">
                Notes
                <textarea value={form.notes ?? ''} onChange={(e) => set('notes', e.target.value)} rows={2} placeholder="Anything else worth remembering" />
              </label>
              <div className="form-actions full">
                <button type="button" className="btn ghost" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="btn primary">{editing ? 'Save changes' : 'Add pet'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
