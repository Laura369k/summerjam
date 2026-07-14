// Illustrative price comparison data for finding affordable pet food.
// In a production build these would come from a live retailer price API;
// here we ship a representative snapshot so the feature is fully usable offline.

export interface StorePrice {
  store: string
  online: boolean
  /** price in USD for a standard bag/case */
  price: number
  unit: string
  deal?: string
  url?: string
}

export interface ProductPrices {
  product: string
  species: 'dog' | 'cat'
  sizeLabel: string
  prices: StorePrice[]
}

export const PRICE_COMPARISONS: ProductPrices[] = [
  {
    product: 'Purina Pro Plan Weight Management (Dog)',
    species: 'dog',
    sizeLabel: '30 lb bag',
    prices: [
      { store: 'Chewy', online: true, price: 54.98, unit: '30 lb', deal: 'Save 5% on autoship', url: 'https://www.chewy.com' },
      { store: 'Amazon', online: true, price: 56.99, unit: '30 lb', url: 'https://www.amazon.com' },
      { store: 'Walmart', online: true, price: 52.44, unit: '30 lb', deal: 'Lowest online', url: 'https://www.walmart.com' },
      { store: 'PetSmart', online: false, price: 59.99, unit: '30 lb' },
    ],
  },
  {
    product: 'Blue Buffalo Life Protection Adult (Dog)',
    species: 'dog',
    sizeLabel: '24 lb bag',
    prices: [
      { store: 'Chewy', online: true, price: 62.98, unit: '24 lb', url: 'https://www.chewy.com' },
      { store: 'Amazon', online: true, price: 64.48, unit: '24 lb', deal: 'Subscribe & save 10%', url: 'https://www.amazon.com' },
      { store: 'Petco', online: false, price: 67.99, unit: '24 lb' },
      { store: 'Tractor Supply', online: false, price: 59.99, unit: '24 lb', deal: 'In-store rollback' },
    ],
  },
  {
    product: 'Purina Dog Chow Complete Adult (Dog)',
    species: 'dog',
    sizeLabel: '44 lb bag',
    prices: [
      { store: 'Walmart', online: true, price: 34.98, unit: '44 lb', deal: 'Best value / lb', url: 'https://www.walmart.com' },
      { store: 'Amazon', online: true, price: 39.99, unit: '44 lb', url: 'https://www.amazon.com' },
      { store: 'Chewy', online: true, price: 38.48, unit: '44 lb', url: 'https://www.chewy.com' },
    ],
  },
  {
    product: 'Purina ONE Tender Selects Adult (Cat)',
    species: 'cat',
    sizeLabel: '16 lb bag',
    prices: [
      { store: 'Chewy', online: true, price: 27.98, unit: '16 lb', deal: 'Save 5% on autoship', url: 'https://www.chewy.com' },
      { store: 'Amazon', online: true, price: 26.49, unit: '16 lb', deal: 'Lowest online', url: 'https://www.amazon.com' },
      { store: 'Target', online: false, price: 29.99, unit: '16 lb' },
    ],
  },
  {
    product: 'Friskies Wet Variety Pack (Cat)',
    species: 'cat',
    sizeLabel: '32 can case',
    prices: [
      { store: 'Walmart', online: true, price: 13.98, unit: '32 cans', deal: 'Cheapest per can', url: 'https://www.walmart.com' },
      { store: 'Chewy', online: true, price: 15.48, unit: '32 cans', url: 'https://www.chewy.com' },
      { store: 'Amazon', online: true, price: 16.29, unit: '32 cans', url: 'https://www.amazon.com' },
    ],
  },
  {
    product: 'Hill\'s Science Diet Perfect Weight Cat',
    species: 'cat',
    sizeLabel: '15 lb bag',
    prices: [
      { store: 'Chewy', online: true, price: 66.99, unit: '15 lb', url: 'https://www.chewy.com' },
      { store: 'Petco', online: false, price: 71.99, unit: '15 lb' },
      { store: 'Amazon', online: true, price: 68.49, unit: '15 lb', deal: 'Subscribe & save', url: 'https://www.amazon.com' },
    ],
  },
]

export const MONEY_SAVING_TIPS: string[] = [
  'Buy the largest bag your pet can finish within ~6 weeks of opening — the per-pound price drops sharply, but food goes stale (and fats go rancid) after that.',
  'Set up retailer autoship/subscribe programs — most give 5–10% off plus free shipping over a threshold.',
  'Sign up for store loyalty programs (PetSmart Treats, Petco Vital Care, Tractor Supply Neighbor\'s Club) for points and members-only coupons.',
  'Compare cost per 1,000 kcal, not per bag — a cheaper bag with fewer calories can cost more to actually feed.',
  'Watch for manufacturer rebates on brand websites (Hill\'s, Royal Canin, Blue Buffalo frequently run them).',
  'Warehouse clubs (Costco Kirkland, Sam\'s Member\'s Mark) offer well-reviewed budget lines if you have a membership.',
  'Never switch to the cheapest option abruptly — transition over 7–10 days to avoid stomach upset.',
]
