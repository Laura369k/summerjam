import type { Species } from '../types'

export interface GuideStep {
  title: string
  detail: string
}

export interface CareGuide {
  id: string
  title: string
  species: Species | 'both'
  /** which coat types this guide is most relevant to; empty = all */
  coats?: string[]
  summary: string
  frequency: string
  supplies: string[]
  steps: GuideStep[]
  cautions: string[]
}

export const GUIDES: CareGuide[] = [
  {
    id: 'brush-fur-short',
    title: 'Brushing a short / smooth coat',
    species: 'both',
    coats: ['short', 'hairless'],
    summary: 'Short coats need less work but still shed and benefit from regular brushing to spread skin oils and catch loose hair.',
    frequency: 'Once a week (more during seasonal shedding).',
    supplies: ['Rubber curry brush or grooming mitt', 'Bristle brush', 'Damp cloth'],
    steps: [
      { title: 'Warm up', detail: 'Pet your animal and let it sniff the brush so the session starts calm.' },
      { title: 'Loosen with a curry', detail: 'Work a rubber curry brush in small circles, following the direction of hair growth, to lift loose fur and dander.' },
      { title: 'Finish with bristles', detail: 'Sweep a bristle brush from head to tail to remove the loosened hair and bring out shine.' },
      { title: 'Wipe down', detail: 'Finish with a slightly damp cloth to pick up remaining loose hair.' },
      { title: 'Reward', detail: 'Give a treat and praise so grooming stays a positive routine.' },
    ],
    cautions: ['Press lightly — curry brushes can irritate skin if scrubbed hard.', 'Hairless breeds (e.g. Sphynx) skip brushing but need weekly bathing to remove skin oils.'],
  },
  {
    id: 'brush-fur-long',
    title: 'Brushing a long / double coat',
    species: 'both',
    coats: ['long', 'double', 'medium'],
    summary: 'Long and double coats mat easily. Regular line-brushing prevents painful tangles and reduces shedding around the home.',
    frequency: 'Long coats: daily. Double coats: 2–3× per week, daily while blowing coat.',
    supplies: ['Slicker brush', 'Steel comb', 'Detangling / dematting spray', 'Undercoat rake (double coats)'],
    steps: [
      { title: 'Detangle first', detail: 'Mist lightly with detangling spray. Never brush a bone-dry matted coat — it pulls and hurts.' },
      { title: 'Line-brush in sections', detail: 'Part the coat and brush small sections from the skin outward with a slicker brush, working from the bottom of each section up.' },
      { title: 'Rake the undercoat', detail: 'For double coats, follow with an undercoat rake to pull loose fluff from beneath the topcoat.' },
      { title: 'Comb through', detail: 'Run a steel comb through to confirm no tangles remain — it should glide freely.' },
      { title: 'Check hot spots', detail: 'Pay extra attention behind ears, armpits, belly, and tail base where mats form fastest.' },
    ],
    cautions: [
      'Do not cut out mats with scissors — skin sits closer to the surface than you think. Severe mats need a groomer or vet.',
      'Persians and other flat-faced long-hairs need daily face and eye-area cleaning too.',
    ],
  },
  {
    id: 'brush-teeth',
    title: 'Brushing your pet\'s teeth',
    species: 'both',
    summary: 'Dental disease is one of the most common health problems in pets. Daily brushing is the single most effective home step.',
    frequency: 'Daily is ideal; at minimum 3× per week.',
    supplies: ['Pet toothbrush or finger brush', 'Enzymatic PET toothpaste (never human toothpaste)', 'A tasty treat'],
    steps: [
      { title: 'Build up slowly', detail: 'Over several days, let your pet lick a little pet toothpaste off your finger so they associate it with something good.' },
      { title: 'Touch the gums', detail: 'Once comfortable, gently rub a finger or finger brush along the outer gum line for a few seconds.' },
      { title: 'Introduce the brush', detail: 'Lift the lip and brush the outer surfaces at a 45° angle to the gum line in small circles. The outer surfaces matter most.' },
      { title: 'Work back to front', detail: 'Focus on the large cheek teeth and canines where tartar builds. You rarely need to brush the inner surfaces.' },
      { title: 'Keep it short & reward', detail: 'Aim for 30–60 seconds total at first, then reward. Consistency beats duration.' },
    ],
    cautions: [
      'Human toothpaste contains fluoride and sometimes xylitol, both toxic to pets. Only use pet toothpaste.',
      'Bad breath, red gums, or reluctance to eat may signal dental disease — see your vet.',
    ],
  },
  {
    id: 'nails',
    title: 'Trimming nails',
    species: 'both',
    summary: 'Overgrown nails change your pet\'s gait and can grow into the paw pad. Keep them short enough not to click loudly on the floor.',
    frequency: 'Every 3–4 weeks, adjusted to how fast they grow.',
    supplies: ['Pet nail clippers or a nail grinder', 'Styptic powder (stops bleeding if you cut too far)', 'Treats'],
    steps: [
      { title: 'Handle the paws', detail: 'Get your pet used to having paws held and toes spread before you ever clip.' },
      { title: 'Find the quick', detail: 'On light nails the pink quick is visible — stay well ahead of it. On dark nails, trim tiny slivers until you see a pale circle.' },
      { title: 'Clip a little at a time', detail: 'Take small amounts at a 45° angle. It is far safer to trim often and lightly than to take too much.' },
      { title: 'Don\'t forget dew claws', detail: 'Check the inner-leg dew claws — they don\'t wear down and can curl into the skin.' },
    ],
    cautions: ['If you nick the quick, apply styptic powder and press gently. Stay calm and reward.', 'Cats: trim only the sharp clear tip; never the pink base.'],
  },
  {
    id: 'ears-eyes',
    title: 'Ear & eye hygiene',
    species: 'both',
    summary: 'Routine checks catch infections early, especially in floppy-eared dogs and flat-faced breeds prone to tear staining.',
    frequency: 'Check weekly; clean as needed.',
    supplies: ['Vet-approved ear cleaner', 'Cotton balls or pads', 'Sterile saline eye wipes'],
    steps: [
      { title: 'Inspect ears', detail: 'Healthy ears are pale pink and nearly odorless. Redness, dark waxy buildup, or a yeasty smell means see the vet.' },
      { title: 'Clean gently', detail: 'Fill the ear canal with cleaner, massage the base for 20–30s, let your pet shake, then wipe the outer ear with a cotton ball.' },
      { title: 'Wipe eyes', detail: 'Use a fresh saline-dampened wipe per eye, wiping away from the inner corner to clear discharge and tear stains.' },
    ],
    cautions: ['Never push cotton swabs into the ear canal.', 'Squinting, cloudiness, or thick colored discharge needs a vet, not home care.'],
  },
  {
    id: 'bath',
    title: 'Bathing',
    species: 'both',
    summary: 'Bathing removes dirt and allergens, but over-bathing strips protective skin oils. Match frequency to coat and lifestyle.',
    frequency: 'Most dogs: every 4–8 weeks. Most cats: rarely (self-grooming); hairless cats weekly.',
    supplies: ['Pet shampoo (pH-balanced for animals)', 'Non-slip mat', 'Towels', 'Cotton balls for ears'],
    steps: [
      { title: 'Brush first', detail: 'Remove loose hair and mats before water — wet mats tighten and are much harder to remove.' },
      { title: 'Lukewarm water', detail: 'Wet the coat thoroughly with lukewarm water, avoiding eyes and the inside of ears.' },
      { title: 'Lather & rinse well', detail: 'Massage in pet shampoo, then rinse until the water runs completely clear — leftover soap irritates skin.' },
      { title: 'Dry thoroughly', detail: 'Towel dry; for double coats, dry down to the skin to prevent hot spots. Keep your pet warm until fully dry.' },
    ],
    cautions: ['Human shampoo has the wrong pH and can cause irritation.', 'Cats find baths stressful — for most, regular brushing is enough.'],
  },
]

export function guidesFor(species: Species, coat?: string): CareGuide[] {
  return GUIDES.filter((g) => {
    if (g.species !== 'both' && g.species !== species) return false
    if (coat && g.coats && g.coats.length && !g.coats.includes(coat)) return false
    return true
  })
}
