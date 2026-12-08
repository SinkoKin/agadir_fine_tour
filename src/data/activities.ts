export type ActivityCategory = 'Desert' | 'Adventure' | 'Sea' | 'Nature'

export interface Activity {
  slug: string
  name: string
  category: ActivityCategory
  price: number | null
  priceLabel: string
  tagline: string
  about: string
  note: string
  bring: string[]
  image: string
  alt: string
  imagePosition?: string
}

/**
 * All activity copy, prices and practical notes below are verified against
 * agadirfine.com (activity pages, checked 8 Dec 2026). Do not add durations,
 * inclusions or policies here unless the business has confirmed them.
 */
export const activities: Activity[] = [
  {
    slug: 'camel-ride',
    name: 'Camel Ride',
    category: 'Desert',
    price: 18,
    priceLabel: 'From €18',
    tagline: 'Ride at a gentle pace and watch the light turn gold.',
    about:
      'There is no quicker way to feel you have arrived in Morocco than from the saddle of a camel. The pace is slow, the view is high and there is nothing to do but enjoy it.',
    note:
      'No experience is needed. Hold the handle and lean back as the camel stands, then relax into its rhythm.',
    bring: [
      'Long, comfortable trousers',
      'Closed shoes',
      'Sunglasses and sunscreen',
      'A light layer for late afternoon',
    ],
    image: '/images/camel-portrait.webp',
    alt: 'Camel riders silhouetted against the setting sun on the dunes near Agadir',
    imagePosition: 'center 55%',
  },
  {
    slug: 'quad-biking',
    name: 'Quad Biking',
    category: 'Adventure',
    price: 40,
    priceLabel: 'From €40',
    tagline: 'Take the handlebars and head off the road.',
    about:
      'For travellers who would rather drive than sit, a quad opens up tracks you cannot reach by car.',
    note:
      'Listen to the safety briefing, keep your distance and start slowly. Ask us about the minimum driver age before booking.',
    bring: ['Clothes that can get dusty', 'Closed shoes', 'Sunglasses', 'A scarf for your nose and mouth'],
    image: '/images/quad.webp',
    alt: 'Two guests in helmets sitting on quad bikes in sandy country near Agadir',
    imagePosition: 'center 45%',
  },
  {
    slug: 'paradise-valley',
    name: 'Paradise Valley',
    category: 'Nature',
    price: 20,
    priceLabel: 'From €20',
    tagline: 'Rock pools and palm trees in the mountains north of Agadir.',
    about:
      'Leave the beach for a morning of mountain air. Paradise Valley is a gorge with palms and natural pools.',
    note:
      'Water levels depend on the season and recent rain, so ask us about current conditions before you go.',
    bring: ['Shoes with good grip', 'Swimwear and towel', 'Drinking water', 'Sunscreen'],
    image: '/images/paradise.webp',
    alt: 'Rock pools, cliffs and palms at Paradise Valley north of Agadir',
    imagePosition: 'center',
  },
  {
    slug: 'camel-ride-bbq',
    name: 'Camel Ride & BBQ',
    category: 'Desert',
    price: 25,
    priceLabel: 'From €25',
    tagline: 'A camel ride followed by a barbecue.',
    about:
      'Start on camelback and finish around the food. This is the relaxed choice for people who want an outing and a meal in one.',
    note:
      'Tell us about children, vegetarian wishes or allergies in your message so we can answer before you come.',
    bring: ['Comfortable clothes', 'Closed shoes', 'A jacket for the evening', 'Your camera or phone'],
    image: '/images/camel-bbq.webp',
    alt: 'Camels resting on the dunes as the sun sets behind them near Agadir',
    imagePosition: 'center 58%',
  },
  {
    slug: 'horse-riding',
    name: 'Horse Riding',
    category: 'Nature',
    price: 20,
    priceLabel: 'From €20',
    tagline: 'See the countryside from horseback, beginners welcome.',
    about:
      'A ride on horseback shows you a quieter side of Agadir, away from traffic and crowds.',
    note: 'Tell us your riding level when you book so the outing suits you.',
    bring: ['Long trousers', 'Closed shoes', 'Sun protection', 'Water'],
    image: '/images/horse.webp',
    alt: 'A smiling guest riding a brown horse through the countryside near Agadir',
    imagePosition: 'center 32%',
  },
  {
    slug: 'surf-lessons',
    name: 'Surf Lessons',
    category: 'Sea',
    price: null,
    priceLabel: 'Ask for price',
    tagline: 'Catch your first wave on the Atlantic coast.',
    about: 'The Atlantic coast around Agadir is a popular place to learn to surf.',
    note:
      'Send us your level, your dates and your group size and we will answer with the price and availability.',
    bring: ['Swimwear', 'Towel', 'Water-resistant sunscreen', 'Dry clothes'],
    image: '/images/surf.webp',
    alt: 'A surfer carrying a yellow board into the Atlantic waves near Agadir',
    imagePosition: 'center 60%',
  },
  {
    slug: 'jet-ski',
    name: 'Jet Ski',
    category: 'Sea',
    price: null,
    priceLabel: 'Ask for price',
    tagline: 'Speed across the bay with the Atlantic spray on your face.',
    about:
      'For a burst of speed, take to the water on a jet ski and see the Agadir coast from the sea.',
    note:
      'Sea conditions decide when it is possible to go out. Send us your date and we will confirm price, duration and age requirements.',
    bring: ['Swimwear', 'Towel', 'Water-resistant sunscreen', 'Dry clothes'],
    image: '/images/jetski.webp',
    alt: 'Jet skis crossing the Atlantic off the coast of Agadir',
    imagePosition: 'center 55%',
  },
  {
    slug: 'boat-tour',
    name: 'Boat Tour',
    category: 'Sea',
    price: null,
    priceLabel: 'Ask for price',
    tagline: 'See Agadir and its coast from the water.',
    about: 'See the marina, the bay and the hill of the old Kasbah from a different angle.',
    note: 'Departures depend on the sea. Send us your date and we will confirm price and conditions.',
    bring: ['A windproof layer', 'Sunscreen and hat', 'Non-slip shoes', 'Seasickness remedy if you need it'],
    image: '/images/boat.webp',
    alt: 'Boats moored in Agadir marina below white buildings and the old Kasbah hill',
    imagePosition: 'center 55%',
  },
]

export const categories: Array<'All' | ActivityCategory> = [
  'All',
  'Desert',
  'Adventure',
  'Sea',
  'Nature',
]

export function getActivity(slug: string): Activity | undefined {
  return activities.find((activity) => activity.slug === slug)
}
