import { EXPERIENCES, DELHI_CITIES } from './data'
import type { ExperienceBar, ExperienceSelection } from '@/types'

/**
 * Bands are ordered [100–200, 200–300, 300+]; price per unit decreases as
 * guest count increases (bulk pricing). Guests below 100 have no catalogue
 * data, so they fall back to band 0 — the 100–200 band, which is the
 * highest per-guest price (economically correct: smallest order = priciest).
 */
export function bandIndex(guests: number): 0 | 1 | 2 {
  if (guests <= 200) return 0
  if (guests <= 300) return 1
  return 2
}

export function priceFor(exp: ExperienceBar, tierLabel: string, guests: number): number {
  if (!exp.tiers || !exp.bands) return 0
  const tierIdx = exp.tiers.findIndex(t => t.label === tierLabel)
  if (tierIdx === -1) return 0
  return exp.bands[bandIndex(guests)].prices[tierIdx] ?? 0
}

/** Cheapest tier at the current guest band — used for "From ₹X/guest" teasers. */
export function cheapestFrom(exp: ExperienceBar, guests: number): number | null {
  if (!exp.tiers || !exp.bands) return null
  return Math.min(...exp.bands[bandIndex(guests)].prices)
}

export interface QuoteLineItem {
  id: string
  name: string
  tierLabel: string
  tierUnit: string
  unitPrice: number
  lineTotal: number
}

export interface QuoteResult {
  lineItems: QuoteLineItem[]
  subtotal: number
  comboDiscount: number
  weddingDiscount: number
  totalDiscPct: number
  discountAmount: number
  afterDiscount: number
  setupFee: number
  travelFee: number
  total: number
  perGuest: number
}

export function calculateQuote(params: {
  eventType: string
  guests: number
  selections: ExperienceSelection[]
  city: string
}): QuoteResult {
  const { eventType, guests, selections, city } = params

  const lineItems: QuoteLineItem[] = selections.map(sel => {
    const exp = EXPERIENCES.find(e => e.id === sel.id)!
    const tier = exp.tiers!.find(t => t.label === sel.tier)!
    const unitPrice = priceFor(exp, sel.tier, guests)
    return { id: exp.id, name: exp.name, tierLabel: tier.label, tierUnit: tier.unit, unitPrice, lineTotal: unitPrice * guests }
  })

  const subtotal = lineItems.reduce((s, li) => s + li.lineTotal, 0)
  const comboDiscount = selections.length >= 3 ? 0.20 : selections.length === 2 ? 0.12 : 0
  const weddingDiscount = eventType === 'Wedding' ? 0.10 : 0
  const totalDiscPct = Math.min(comboDiscount + weddingDiscount, 0.30)
  const discountAmount = Math.round(subtotal * totalDiscPct)
  const afterDiscount = subtotal - discountAmount
  const setupFee = 5000
  const travelFee = !DELHI_CITIES.some(c => city.toLowerCase().includes(c)) ? 3000 : 0
  const total = afterDiscount + setupFee + travelFee
  const perGuest = guests > 0 ? Math.round(total / guests) : 0

  return { lineItems, subtotal, comboDiscount, weddingDiscount, totalDiscPct, discountAmount, afterDiscount, setupFee, travelFee, total, perGuest }
}
