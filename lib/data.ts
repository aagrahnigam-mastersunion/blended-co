import type { ProfileKey } from '@/types'

export const FAMILIES = [
  { id: 'Floral', start: -45,  end: 45,  color: '#B88A8A', selColor: '#C09898', profile: 'RW' as ProfileKey,
    tip: 'Romantic & feminine — roses, jasmine and peony in full bloom. A timeless, soft presence.' },
  { id: 'Fresh',  start: 45,   end: 135, color: '#6A9D92', selColor: '#7AADA0', profile: 'SK' as ProfileKey,
    tip: 'Light & uplifting — citrus zest, clean air and morning dew. Energising and effortless.' },
  { id: 'Woody',  start: 135,  end: 225, color: '#7A6040', selColor: '#8A7050', profile: 'MO' as ProfileKey,
    tip: 'Grounded & warm — cedarwood, sandalwood and earthy vetiver. Quiet strength and depth.' },
  { id: 'Amber',  start: 225,  end: 315, color: '#B09060', selColor: '#C0A070', profile: 'VB' as ProfileKey,
    tip: 'Rich & sensual — golden resins, warm vanilla and oriental spice. Enveloping and luxurious.' },
]

export const SUB_SEGMENTS = [
  { id: 'Rose & Peony',    family: 'Floral', start: -45, end: 0,   color: '#C8989A', textColor: '#3D1818',
    tip: 'Dewy petals and powdery softness — the quintessential romantic scent.' },
  { id: 'Citrus',          family: 'Floral', start: 0,   end: 45,  color: '#B08888', textColor: '#fff',
    tip: 'Sparkling bergamot, lemon zest and grapefruit — instant brightness and energy.' },
  { id: 'Aquatic',         family: 'Fresh',  start: 45,  end: 90,  color: '#88C0B4', textColor: '#1A3830',
    tip: 'Sea breeze and water lily — cool, airy and endlessly clean.' },
  { id: 'Green & Herbal',  family: 'Fresh',  start: 90,  end: 135, color: '#689888', textColor: '#fff',
    tip: 'Cut grass, basil and green leaves — crisp, natural and alive.' },
  { id: 'Cedarwood',       family: 'Woody',  start: 135, end: 180, color: '#886040', textColor: '#fff',
    tip: 'Dry pencil shavings and forest air — quiet, strong and reliable.' },
  { id: 'Sandalwood',      family: 'Woody',  start: 180, end: 225, color: '#987050', textColor: '#fff',
    tip: 'Creamy wood and soft incense — gentle warmth with meditative depth.' },
  { id: 'Oud & Spice',     family: 'Amber',  start: 225, end: 270, color: '#785838', textColor: '#fff',
    tip: 'Smoky resinous oud with dark spice — bold, mysterious and unforgettable.' },
  { id: 'Vanilla & Amber', family: 'Amber',  start: 270, end: 315, color: '#C8A060', textColor: '#3D2808',
    tip: 'Sweet golden warmth and soft amber resin — comforting, inviting, timeless.' },
]

export const PROFILES: Record<ProfileKey, {
  name: string; tagline: string; description: string
  notes: string[]; color: string; textColor: string
}> = {
  SK: {
    name: 'Sugar Kiss', tagline: 'Citrus · Fresh · Playful',
    description: 'Light and uplifting with a sparkling freshness. Sugar Kiss opens with juicy citrus and white florals, settling into a clean, airy musk — the scent of someone who lights up every room.',
    notes: ['Bergamot', 'White Musk', 'Lychee'], color: '#F2C4A8', textColor: '#3D2020',
  },
  RW: {
    name: 'Rose Wanderer', tagline: 'Floral · Romantic · Feminine',
    description: 'A tender bouquet of petals and poetry. Rose Wanderer weaves dewy rose with soft peony and a hint of warm sandalwood — effortlessly graceful and timelessly romantic.',
    notes: ['Damask Rose', 'Peony', 'Sandalwood'], color: '#E8BDCF', textColor: '#3D2020',
  },
  VB: {
    name: 'Velvet Bloom', tagline: 'Warm · Spiced · Sensual',
    description: 'Richly layered and deeply comforting. Velvet Bloom opens with cardamom and saffron, blooming into amber and warm woods — a scent that wraps you like your favourite cashmere.',
    notes: ['Cardamom', 'Amber', 'Saffron'], color: '#C8956A', textColor: '#fff',
  },
  MO: {
    name: 'Midnight Oud', tagline: 'Bold · Oriental · Mysterious',
    description: 'Commanding and unforgettable. Midnight Oud opens with dark rose and spice, deepening into precious oud, labdanum and smoky musk — for those who leave a lasting impression.',
    notes: ['Oud', 'Dark Rose', 'Labdanum'], color: '#3D2020', textColor: '#FBF7F4',
  },
}

export const EVENT_TYPES = ['Wedding', 'Birthday', 'Corporate', 'Pop-up'] as const

export const PRODUCTS = [
  { id: 'perfume',   label: 'Perfume Bar',   price: 180, desc: '₹180/guest' },
  { id: 'candle',    label: 'Candle Bar',    price: 220, desc: '₹220/guest' },
  { id: 'potpourri', label: 'Potpourri Bar', price: 130, desc: '₹130/guest' },
] as const

export const DELHI_CITIES = ['delhi', 'gurgaon', 'gurugram', 'noida', 'faridabad', 'ghaziabad', 'greater noida']
