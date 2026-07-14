import type { BreedStandard, Species } from '../types'

// Reference healthy-weight ranges compiled from widely published breed guides.
// These are general guidance figures, not diagnostic thresholds — individual
// animals vary, and a veterinarian's body-condition score is the real standard.
export const BREEDS: BreedStandard[] = [
  // ---- Dogs ----
  { species: 'dog', breed: 'Mixed / Unknown', minKg: 5, maxKg: 30, adultMonths: 12, coat: 'medium' },
  { species: 'dog', breed: 'Labrador Retriever', minKg: 25, maxKg: 36, minCm: 55, maxCm: 62, adultMonths: 18, coat: 'double', notes: 'Prone to obesity; food-motivated.' },
  { species: 'dog', breed: 'Golden Retriever', minKg: 25, maxKg: 34, minCm: 51, maxCm: 61, adultMonths: 18, coat: 'double' },
  { species: 'dog', breed: 'German Shepherd', minKg: 22, maxKg: 40, minCm: 55, maxCm: 65, adultMonths: 18, coat: 'double' },
  { species: 'dog', breed: 'French Bulldog', minKg: 8, maxKg: 14, minCm: 28, maxCm: 33, adultMonths: 12, coat: 'short', notes: 'Brachycephalic; keep lean to protect breathing.' },
  { species: 'dog', breed: 'Bulldog', minKg: 18, maxKg: 25, minCm: 31, maxCm: 40, adultMonths: 12, coat: 'short', notes: 'Brachycephalic.' },
  { species: 'dog', breed: 'Poodle (Standard)', minKg: 20, maxKg: 32, minCm: 45, maxCm: 60, adultMonths: 18, coat: 'curly' },
  { species: 'dog', breed: 'Poodle (Miniature)', minKg: 5, maxKg: 9, minCm: 28, maxCm: 38, adultMonths: 12, coat: 'curly' },
  { species: 'dog', breed: 'Beagle', minKg: 9, maxKg: 15, minCm: 33, maxCm: 41, adultMonths: 12, coat: 'short', notes: 'Prone to obesity.' },
  { species: 'dog', breed: 'Dachshund', minKg: 7, maxKg: 15, minCm: 20, maxCm: 27, adultMonths: 12, coat: 'short', notes: 'Excess weight strains the back.' },
  { species: 'dog', breed: 'Yorkshire Terrier', minKg: 2, maxKg: 3.5, minCm: 18, maxCm: 23, adultMonths: 10, coat: 'long' },
  { species: 'dog', breed: 'Chihuahua', minKg: 1.5, maxKg: 3, minCm: 15, maxCm: 23, adultMonths: 10, coat: 'short' },
  { species: 'dog', breed: 'Border Collie', minKg: 12, maxKg: 20, minCm: 46, maxCm: 56, adultMonths: 15, coat: 'double', notes: 'Very high energy needs.' },
  { species: 'dog', breed: 'Shih Tzu', minKg: 4, maxKg: 7.5, minCm: 20, maxCm: 28, adultMonths: 12, coat: 'long' },
  { species: 'dog', breed: 'Pug', minKg: 6, maxKg: 9, minCm: 25, maxCm: 33, adultMonths: 12, coat: 'short', notes: 'Brachycephalic; obesity-prone.' },
  { species: 'dog', breed: 'Siberian Husky', minKg: 16, maxKg: 27, minCm: 50, maxCm: 60, adultMonths: 15, coat: 'double' },
  { species: 'dog', breed: 'Rottweiler', minKg: 35, maxKg: 60, minCm: 56, maxCm: 69, adultMonths: 24, coat: 'short' },
  { species: 'dog', breed: 'Cavalier King Charles Spaniel', minKg: 5.5, maxKg: 8, minCm: 30, maxCm: 33, adultMonths: 12, coat: 'medium' },

  // ---- Cats ----
  { species: 'cat', breed: 'Mixed / Domestic Shorthair', minKg: 3.5, maxKg: 5.5, minCm: 23, maxCm: 25, adultMonths: 12, coat: 'short' },
  { species: 'cat', breed: 'Domestic Longhair', minKg: 3.5, maxKg: 6, minCm: 23, maxCm: 25, adultMonths: 12, coat: 'long' },
  { species: 'cat', breed: 'Maine Coon', minKg: 5.5, maxKg: 9, minCm: 25, maxCm: 40, adultMonths: 36, coat: 'long', notes: 'Large, slow-maturing breed.' },
  { species: 'cat', breed: 'Siamese', minKg: 3, maxKg: 5, minCm: 21, maxCm: 25, adultMonths: 12, coat: 'short' },
  { species: 'cat', breed: 'Persian', minKg: 3, maxKg: 5.5, minCm: 25, maxCm: 38, adultMonths: 24, coat: 'long', notes: 'Daily coat care essential.' },
  { species: 'cat', breed: 'Ragdoll', minKg: 4.5, maxKg: 9, minCm: 23, maxCm: 28, adultMonths: 36, coat: 'long' },
  { species: 'cat', breed: 'British Shorthair', minKg: 4, maxKg: 8, minCm: 23, maxCm: 28, adultMonths: 36, coat: 'double', notes: 'Stocky; obesity-prone.' },
  { species: 'cat', breed: 'Bengal', minKg: 4, maxKg: 7, minCm: 23, maxCm: 30, adultMonths: 18, coat: 'short', notes: 'Very active.' },
  { species: 'cat', breed: 'Sphynx', minKg: 3, maxKg: 5, minCm: 20, maxCm: 25, adultMonths: 12, coat: 'hairless', notes: 'Needs regular bathing.' },
  { species: 'cat', breed: 'Scottish Fold', minKg: 3, maxKg: 6, minCm: 20, maxCm: 25, adultMonths: 18, coat: 'short' },
]

export function breedsFor(species: Species): BreedStandard[] {
  return BREEDS.filter((b) => b.species === species)
}

export function findBreed(species: Species, breed: string): BreedStandard | undefined {
  return (
    BREEDS.find((b) => b.species === species && b.breed === breed) ??
    BREEDS.find((b) => b.species === species && b.breed.startsWith('Mixed'))
  )
}
