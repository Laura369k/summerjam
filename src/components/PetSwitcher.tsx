'use client'

import Link from 'next/link'
import { usePets } from '@/context/PetContext'

// Compact active-pet selector shown in the header so every screen operates on
// the currently selected animal.
export function PetSwitcher() {
  const { pets, activePetId, setActivePetId } = usePets()

  if (pets.length === 0) {
    return (
      <Link href="/pets" className="pet-switcher-empty">
        + Add your first pet
      </Link>
    )
  }

  return (
    <label className="pet-switcher">
      <span className="visually-hidden">Active pet</span>
      <select
        value={activePetId ?? ''}
        onChange={(e) => setActivePetId(e.target.value)}
        aria-label="Active pet"
      >
        {pets.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name} · {p.breed}
          </option>
        ))}
      </select>
    </label>
  )
}
