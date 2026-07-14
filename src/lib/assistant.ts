import type { Pet } from '../types'
import { assessWeight, dailyCalories, ageInMonths } from './weight'
import { findBreed } from '../data/breeds'
import { recommendFoods } from '../data/foods'
import { guidesFor } from '../data/guides'

// The in-app assistant. By default it answers locally from the pet's profile so
// the feature works fully offline and privately. If the app is configured with
// a live LLM endpoint (see askRemote), it will use that instead and fall back to
// the local engine on any error.

export interface AssistantReply {
  text: string
  source: 'local' | 'ai'
}

const DISCLAIMER =
  '\n\n_This is general guidance, not veterinary advice. For weight, medical, or special-diet decisions, please consult your vet._'

interface Intent {
  test: RegExp
  answer: (pet: Pet, q: string) => string
}

function petSummary(pet: Pet): string {
  const months = ageInMonths(pet.birthDate)
  const years = Math.floor(months / 12)
  const age = years >= 1 ? `${years}y ${months % 12}m` : `${months} months`
  return `${pet.name} — ${pet.breed} ${pet.species}, ${age}, ${pet.weightKg} kg, ${pet.activity} activity, goal: ${pet.goal}.`
}

const INTENTS: Intent[] = [
  {
    test: /(over ?weight|too fat|obes|lose weight|diet plan|ideal weight|how much.*weigh)/i,
    answer: (pet) => {
      const a = assessWeight(pet)
      const cal = dailyCalories(pet)
      return `${a.headline}. ${a.detail}\n\nTo support this, aim for about **${cal.target} kcal/day** (${cal.factorLabel}). Split it across the meals you already log, weigh food with a kitchen scale rather than using a cup, and re-check weight every 2 weeks. Increase activity gradually alongside the diet.`
    },
  },
  {
    test: /(how much|how many|portion|feed|feeding amount|calorie|kcal)/i,
    answer: (pet) => {
      const cal = dailyCalories(pet)
      return `For ${pet.name}, a reasonable daily target is about **${cal.target} kcal/day** (resting need ~${cal.rer} kcal, adjusted for: ${cal.factorLabel}).\n\nCheck the kcal/cup on your food's label and divide by that to get the daily amount, then split across meals. Treats should stay under 10% of daily calories. Weigh portions on a scale for accuracy.`
    },
  },
  {
    test: /(what.*food|which food|recommend.*food|best food|brand|kibble|nutrition)/i,
    answer: (pet) => {
      const { good, avoid } = recommendFoods(pet.species, pet.goal, pet.allergies)
      const top = good.slice(0, 3).map((f) => `• **${f.brand} ${f.product}** — ${f.notes}`).join('\n')
      let msg = `Based on ${pet.name}'s goal (${pet.goal})${pet.allergies.length ? ` and allergies (${pet.allergies.join(', ')})` : ''}, some options:\n\n${top || 'No catalog match — ask your vet for a therapeutic option.'}`
      if (avoid.length) msg += `\n\nAvoid (allergen conflict): ${avoid.map((f) => `${f.brand} ${f.product}`).join(', ')}.`
      msg += `\n\nTransition to any new food over 7–10 days, mixing increasing amounts into the old food.`
      return msg
    },
  },
  {
    test: /(teeth|dental|tooth|breath|tartar)/i,
    answer: (pet) => {
      return `Dental care for ${pet.name}: brush daily (or at least 3× a week) with **pet-specific** enzymatic toothpaste — never human toothpaste (it can contain xylitol, which is toxic). Lift the lip and brush the outer surfaces at a 45° angle to the gum line; the cheek teeth and canines matter most. Build up slowly over several days so it stays positive. Bad breath, red gums, or trouble eating warrant a vet check. See the "Brushing teeth" care guide for the full step-by-step.`
    },
  },
  {
    test: /(brush|groom|fur|hair|coat|shed|mat|bath)/i,
    answer: (pet) => {
      const std = findBreed(pet.species, pet.breed)
      const coat = std?.coat ?? 'medium'
      const guides = guidesFor(pet.species, coat)
      const g = guides.find((x) => x.id.startsWith('brush-fur'))
      const freq = g?.frequency ?? 'weekly'
      return `${pet.name} has a ${coat} coat. Recommended brushing: ${freq} Brush before any bath (wet mats tighten), work in small sections from the skin outward, and check behind the ears, armpits, and tail base where mats form first. The grooming guides in the app have full instructions tailored to this coat type.`
    },
  },
  {
    test: /(allerg|itch|sensitive stomach|intoleran)/i,
    answer: (pet) => {
      const known = pet.allergies.length ? `You've recorded: ${pet.allergies.join(', ')}. ` : 'You haven\'t recorded any allergies yet. '
      return `${known}Food sensitivities in pets usually show as itchy skin, ear infections, or digestive upset. The reliable way to identify a trigger is a vet-guided elimination diet (a novel or hydrolyzed protein for 8–12 weeks). When choosing food, the app filters out products containing your recorded allergens. Persistent itching or GI signs should be seen by a vet to rule out other causes.`
    },
  },
  {
    test: /(vet|veterinarian|emergency|sick|vomit|diarrh|lethargic|not eating)/i,
    answer: (pet) => {
      return `If ${pet.name} is showing worrying signs — repeated vomiting or diarrhea, not eating for over a day, lethargy, difficulty breathing, or a suspected toxin — treat it as urgent and contact a vet or emergency clinic now. Use the "Nearby vets" section to find the closest clinic and, if needed, a 24-hour emergency center. I can help with general care questions, but I can't diagnose or replace an exam.`
    },
  },
  {
    test: /(exercise|walk|play|activity|energy)/i,
    answer: (pet) => {
      const base = pet.species === 'dog'
        ? 'Most dogs need 30–120 minutes of activity daily depending on breed and age; high-energy breeds need the upper end plus mental work like training or puzzle toys.'
        : 'Most cats do best with several short (5–15 min) play sessions daily using wand or chase toys, plus vertical space to climb.'
      return `${base} For ${pet.name} (${pet.activity} activity, goal ${pet.goal}), pairing consistent exercise with the calorie target gives the best results. Increase intensity gradually, especially if overweight or older.`
    },
  },
  {
    test: /(age|old|senior|puppy|kitten|young)/i,
    answer: (pet) => {
      const months = ageInMonths(pet.birthDate)
      const std = findBreed(pet.species, pet.breed)
      const adult = std?.adultMonths ?? 12
      const stage = months < adult ? 'still growing' : months > adult * 7 ? 'a senior' : 'an adult'
      return `${pet.name} is about ${Math.floor(months / 12)}y ${months % 12}m old — ${stage}. ${months < adult ? 'Growing animals need energy-dense growth food and more frequent meals; their healthy weight target rises as they mature.' : months > adult * 7 ? 'Seniors often need fewer calories, joint support, and more frequent vet check-ups. Watch for weight and appetite changes.' : 'Feed an adult maintenance diet matched to activity and goal.'}`
    },
  },
]

function localAnswer(pet: Pet | null, question: string): string {
  if (!pet) {
    return 'Add a pet profile first and pick it as active — then I can give answers personalized to your animal\'s breed, age, weight, and goals.'
  }
  const intent = INTENTS.find((i) => i.test.test(question))
  if (intent) {
    return intent.answer(pet, question) + DISCLAIMER
  }
  // Generic fallback: summarize what we know and offer directions.
  return (
    `Here's what I know about your pet: ${petSummary(pet)}\n\n` +
    `Ask me about feeding amounts, weight and body condition, food recommendations, allergies, dental care, grooming for this coat type, exercise, or when to see a vet. For example: "How much should I feed ${pet.name}?" or "Is ${pet.name} overweight?"` +
    DISCLAIMER
  )
}

// Optional live-LLM hook. Configure by setting window.__PAWPLAN_AI_ENDPOINT__ to
// a URL that accepts { system, messages } and returns { text }. Left unset in
// the shipped app so everything runs locally and privately.
async function askRemote(system: string, question: string): Promise<string | null> {
  const endpoint = (globalThis as { __PAWPLAN_AI_ENDPOINT__?: string }).__PAWPLAN_AI_ENDPOINT__
  if (!endpoint) return null
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ system, messages: [{ role: 'user', content: question }] }),
    })
    if (!res.ok) return null
    const data = (await res.json()) as { text?: string }
    return data.text ? data.text + DISCLAIMER : null
  } catch {
    return null
  }
}

export async function ask(pet: Pet | null, question: string): Promise<AssistantReply> {
  if (pet) {
    const system =
      `You are a helpful, cautious pet-care assistant. The pet is: ${petSummary(pet)}. ` +
      `Give personalized, practical guidance and always remind the owner you don't replace a veterinarian.`
    const remote = await askRemote(system, question)
    if (remote) return { text: remote, source: 'ai' }
  }
  return { text: localAnswer(pet, question), source: 'local' }
}

export const SUGGESTED_QUESTIONS = [
  'How much should I feed my pet each day?',
  'Is my pet overweight, and what\'s the target?',
  'What food do you recommend for my pet?',
  'How often should I brush this coat?',
  'How do I brush my pet\'s teeth?',
  'How much exercise does my pet need?',
]
