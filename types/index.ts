export type Screen = 'home' | 'quiz' | 'result' | 'booking' | 'quote'
export type TransDir = 'forward' | 'back'
export type ProfileKey = 'SK' | 'RW' | 'VB' | 'MO'
export type VariantKey = 'primary' | 'outline' | 'ghost' | 'gold' | 'whatsapp'

export interface SelectedSegment {
  type: 'family' | 'sub'
  id: string
  profile: ProfileKey
}

export interface BookingData {
  eventType: string
  guests: number
  selectedProducts: string[]
  name: string
  phone: string
  date: string
  city: string
}
