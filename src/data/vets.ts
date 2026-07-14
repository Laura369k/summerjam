// Representative directory of veterinary offices. A production build would query
// a maps/places API using the user's location; this ships a sample set plus a
// helper that builds live map/search links from whatever location we detect.

export interface VetOffice {
  id: string
  name: string
  address: string
  phone: string
  hours: string
  emergency: boolean
  services: string[]
}

export const SAMPLE_VETS: VetOffice[] = [
  {
    id: 'v1',
    name: 'City Paws Veterinary Clinic',
    address: '128 Market St, Downtown',
    phone: '(555) 201-3344',
    hours: 'Mon–Fri 8:00–18:00, Sat 9:00–14:00',
    emergency: false,
    services: ['Wellness exams', 'Vaccinations', 'Dentistry', 'Nutrition counseling'],
  },
  {
    id: 'v2',
    name: 'Riverside Animal Hospital',
    address: '77 Riverside Ave',
    phone: '(555) 987-1200',
    hours: 'Daily 7:00–20:00',
    emergency: true,
    services: ['24/7 emergency', 'Surgery', 'Diagnostics', 'Weight management program'],
  },
  {
    id: 'v3',
    name: 'Green Meadow Vet Care',
    address: '450 Meadow Ln, Northside',
    phone: '(555) 664-8890',
    hours: 'Mon–Sat 9:00–17:00',
    emergency: false,
    services: ['Feline-friendly practice', 'Senior pet care', 'Grooming referrals'],
  },
  {
    id: 'v4',
    name: '24hr Pet Emergency Center',
    address: '900 Highway 6',
    phone: '(555) 111-9111',
    hours: 'Open 24 hours',
    emergency: true,
    services: ['Critical care', 'Poison control', 'Trauma', 'Overnight monitoring'],
  },
]

export interface DetectedLocation {
  lat: number
  lng: number
}

/** Build a maps search URL for nearby vets, centered on the user if we have coords. */
export function vetSearchUrl(loc?: DetectedLocation): string {
  if (loc) {
    return `https://www.google.com/maps/search/veterinarian/@${loc.lat},${loc.lng},14z`
  }
  return 'https://www.google.com/maps/search/veterinarian+near+me'
}

export function directionsUrl(address: string, loc?: DetectedLocation): string {
  const dest = encodeURIComponent(address)
  if (loc) {
    return `https://www.google.com/maps/dir/${loc.lat},${loc.lng}/${dest}`
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${dest}`
}
