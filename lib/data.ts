import type { ProfileKey, ExperienceBar, ExperienceCategory } from '@/types'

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

export const DELHI_CITIES = ['delhi', 'gurgaon', 'gurugram', 'noida', 'faridabad', 'ghaziabad', 'greater noida']

export const EXPERIENCE_CATEGORIES: ExperienceCategory[] = ['Fragrance', 'Beauty & Glow', 'Keepsakes', 'Live Artists']

export const EXPERIENCES: ExperienceBar[] = [
  {
    id: 'perfume-bar', name: 'Perfume Bar', category: 'Fragrance',
    image: '/catalogue/perfume-bar.jpg',
    blurb: 'Blend and bottle a custom eau de parfum on the spot.',
    tiers: [{ label: 'Silver', unit: '10 ml' }, { label: 'Gold', unit: '30 ml' }, { label: 'Platinum', unit: '50 ml' }],
    bands: [
      { qty: '100–200', prices: [250, 350, 450] },
      { qty: '200–300', prices: [225, 325, 425] },
      { qty: '300+', prices: [200, 300, 400] },
    ],
  },
  {
    id: 'ittar-bar', name: 'Ittar Bar', category: 'Fragrance',
    image: '/catalogue/ittar-bar.jpg',
    blurb: 'Traditional attar blending, poured into roll-on takeaways.',
    tiers: [{ label: 'Silver', unit: '10 ml roll-on' }],
    bands: [
      { qty: '100–200', prices: [300] },
      { qty: '200–300', prices: [275] },
      { qty: '300+', prices: [250] },
    ],
  },
  {
    id: 'car-perfume-bar', name: 'Car Perfume Bar', category: 'Fragrance',
    image: '/catalogue/car-perfume-bar.jpg',
    blurb: 'Hanging car diffusers, custom-scented and monogrammed.',
    tiers: [{ label: 'Standard', unit: '10 ml' }],
    bands: [
      { qty: '100–200', prices: [275] },
      { qty: '200–300', prices: [250] },
      { qty: '300+', prices: [225] },
    ],
  },
  {
    id: 'candle-bar', name: 'Candle Bar', category: 'Fragrance',
    image: '/catalogue/candle-bar.jpg',
    blurb: 'Pour and personalise a scented candle to take home.',
    tiers: [{ label: 'Silver', unit: 'decoration, per shot glass' }, { label: 'Gold', unit: 'DIY, per shell' }],
    bands: [
      { qty: '100–200', prices: [350, 400] },
      { qty: '200–300', prices: [325, 375] },
      { qty: '300+', prices: [300, 350] },
    ],
  },
  {
    id: 'potpourri-bar', name: 'Potpourri Bar', category: 'Fragrance',
    image: '/catalogue/potpourri-bar.jpg',
    blurb: 'Mix dried florals and botanicals into a scented potli.',
    tiers: [{ label: 'Silver', unit: '200 gms' }, { label: 'Gold', unit: '350 gms' }],
    bands: [
      { qty: '100–200', prices: [250, 350] },
      { qty: '200–300', prices: [225, 325] },
      { qty: '300+', prices: [200, 300] },
    ],
  },
  {
    id: 'bath-salts-bar', name: 'Bath Salts Bar', category: 'Fragrance',
    image: '/catalogue/bath-salts-bar.jpg',
    blurb: 'Layer aromatic salts and petals for an at-home soak.',
    tiers: [{ label: 'Silver', unit: '90 gms' }, { label: 'Gold', unit: '150 gms' }],
    bands: [
      { qty: '100–200', prices: [250, 325] },
      { qty: '200–300', prices: [225, 300] },
      { qty: '300+', prices: [200, 275] },
    ],
  },
  {
    id: 'glitter-bar', name: 'Glitter Bar', category: 'Beauty & Glow',
    image: '/catalogue/glitter-bar.jpg',
    blurb: 'Face gems and glow makeup for a party-ready look.',
    tiers: [{ label: 'Standard', unit: 'per person' }],
    bands: [
      { qty: '100–200', prices: [400] },
      { qty: '200–300', prices: [350] },
      { qty: '300+', prices: [300] },
    ],
  },
  {
    id: 'charm-bar', name: 'Charm Bar', category: 'Keepsakes',
    image: '/catalogue/charm-bar.jpg',
    blurb: 'Pick and clip charms onto a bag or keychain.',
    tiers: [{ label: 'Standard', unit: 'bag charms, per set' }],
    bands: [
      { qty: '100–200', prices: [350] },
      { qty: '200–300', prices: [325] },
      { qty: '300+', prices: [300] },
    ],
  },
  {
    id: 'polaroid-frame-bar', name: 'Polaroid Frame Bar', category: 'Keepsakes',
    image: '/catalogue/polaroid-frame-bar.jpg',
    blurb: 'Instant photos, framed with fresh florals on the spot.',
    tiers: [{ label: 'Silver', unit: 'hanging' }, { label: 'Gold', unit: 'standing' }],
    bands: [
      { qty: '100–200', prices: [450, 475] },
      { qty: '200–300', prices: [425, 450] },
      { qty: '300+', prices: [400, 425] },
    ],
  },
  {
    id: 'block-printing-bar', name: 'Block Printing Bar', category: 'Keepsakes',
    image: '/catalogue/block-printing-bar.jpg',
    blurb: 'Hand block-print totes and vanity kits, guest by guest.',
    tiers: [{ label: 'Silver', unit: 'vanity kit' }, { label: 'Gold', unit: 'tote bag' }, { label: 'Platinum', unit: 'tote bag, large' }],
    bands: [
      { qty: '100–200', prices: [300, 375, 425] },
      { qty: '200–300', prices: [275, 350, 400] },
      { qty: '300+', prices: [250, 325, 375] },
    ],
  },
  {
    id: 'patch-bar', name: 'Patch Bar', category: 'Keepsakes',
    image: '/catalogue/patch-bar.jpg',
    blurb: 'Iron-on patches to personalise totes and vanity kits.',
    tiers: [{ label: 'Silver', unit: 'vanity kit' }, { label: 'Gold', unit: 'tote bag' }],
    bands: [
      { qty: '100–200', prices: [375, 425] },
      { qty: '200–300', prices: [350, 400] },
      { qty: '300+', prices: [325, 375] },
    ],
  },
  {
    id: 'live-calligraphy', name: 'Live Calligraphy', category: 'Live Artists',
    image: '/catalogue/live-calligraphy.jpg',
    blurb: 'On-site hand lettering across tags, fans, hats and more.',
    pricingNote: 'Products offered include luggage tags, hand fans, hats, hair brushes, passport holders and jewellery boxes. Custom quotes available on request.',
  },
  {
    id: 'live-engraving', name: 'Live Engraving', category: 'Live Artists',
    image: '/catalogue/live-engraving.jpg',
    blurb: 'Names and dates engraved onto glassware and keepsakes.',
    pricingNote: 'Suitable for engraving on tumblers, shot glasses, coasters, pocket mirrors, mugs and perfume bottles. Custom quote available on request.',
  },
  {
    id: 'caricature', name: 'Caricature', category: 'Live Artists',
    image: '/catalogue/caricature.jpg',
    blurb: 'A live artist sketches personalised caricatures for guests.',
    pricingNote: 'Pricing starts at ₹20,000 per artist. Please get in touch for a customized quotation.',
  },
]
