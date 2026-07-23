export type Screen = 'home' | 'quiz' | 'result' | 'booking' | 'quote' | 'catalogue'
export type TransDir = 'forward' | 'back'
export type ProfileKey = 'SK' | 'RW' | 'VB' | 'MO'
export type VariantKey = 'primary' | 'outline' | 'ghost' | 'gold' | 'whatsapp'
export type ExperienceCategory = 'Fragrance' | 'Beauty & Glow' | 'Keepsakes' | 'Live Artists'

export interface PriceTier {
  label: string
  unit: string
}

export interface PriceBand {
  qty: string
  prices: number[]
}

export interface ExperienceBar {
  id: string
  name: string
  category: ExperienceCategory
  image: string
  blurb: string
  tiers?: PriceTier[]
  bands?: PriceBand[]
  pricingNote?: string
}

export interface SelectedSegment {
  type: 'family' | 'sub'
  id: string
  profile: ProfileKey
}

export interface ExperienceSelection {
  id: string
  tier: string
}

export interface BookingData {
  eventType: string
  guests: number
  selectedExperiences: ExperienceSelection[]
  name: string
  phone: string
  date: string
  city: string
}
