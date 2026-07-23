'use client'

import { useState } from 'react'
import { TransDir, BookingData, ExperienceSelection } from '@/types'
import { EVENT_TYPES, EXPERIENCES, EXPERIENCE_CATEGORIES } from '@/lib/data'
import { calculateQuote, priceFor, cheapestFrom } from '@/lib/pricing'
import type { LeadPayload } from '@/app/api/leads/route'
import Shell from '@/components/ui/Shell'
import BrandLogo from '@/components/ui/BrandLogo'
import BackBtn from '@/components/ui/BackBtn'
import Btn from '@/components/ui/Btn'
import Divider from '@/components/ui/Divider'

type Errors = Partial<Record<'name' | 'phone' | 'date' | 'city' | 'products', string>>

interface BookingScreenProps {
  onBack: () => void
  onQuote: (data: BookingData) => void
  leadSource: LeadPayload['source']
  transDir: TransDir
}

const BOOKABLE_CATEGORIES = EXPERIENCE_CATEGORIES.filter(c => c !== 'Live Artists')

export default function BookingScreen({ onBack, onQuote, leadSource, transDir }: BookingScreenProps) {
  const [eventType, setEventType] = useState('Wedding')
  const [guests, setGuests] = useState(100)
  const [selections, setSelections] = useState<ExperienceSelection[]>([{ id: 'perfume-bar', tier: 'Silver' }])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState('')
  const [city, setCity] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)

  const toggleExperience = (id: string, firstTier: string) =>
    setSelections(prev =>
      prev.some(s => s.id === id) ? prev.filter(s => s.id !== id) : [...prev, { id, tier: firstTier }]
    )

  const setTier = (id: string, tier: string) =>
    setSelections(prev => prev.map(s => (s.id === id ? { ...s, tier } : s)))

  const validate = (): Errors => {
    const e: Errors = {}
    if (!name.trim()) e.name = 'Please enter your name'
    if (!phone.trim() || !/^\+?[0-9]{10,13}$/.test(phone.replace(/\s/g, ''))) e.phone = 'Valid phone number required'
    if (!date) e.date = 'Please select a date'
    if (!city.trim()) e.city = 'Please enter city'
    if (selections.length === 0) e.products = 'Select at least one experience'
    return e
  }

  const handleContinue = async () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }

    setSubmitting(true)

    const result = calculateQuote({ eventType, guests, selections, city })

    const lead: LeadPayload = {
      name, phone, eventType, eventDate: date, city, guests,
      products: result.lineItems.map(li => `${li.name} — ${li.tierLabel} (${li.tierUnit})`),
      estimatedTotal: result.total,
      perGuestPrice: result.perGuest,
      source: leadSource,
    }

    // Fire-and-forget — never block the user on a CRM write
    fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
    }).catch(() => { /* silently swallow network errors */ })

    setSubmitting(false)
    onQuote({ eventType, guests, selectedExperiences: selections, name, phone, date, city })
  }

  const labelCls = 'font-sans text-xs text-taupe tracking-[0.06em] uppercase block mb-2'
  const inputBorder = (field: keyof Errors) => errors[field] ? 'border-coral' : 'border-peach'
  const inputCls = (field: keyof Errors) =>
    `w-full font-sans text-[15px] bg-cream border-[1.5px] ${inputBorder(field)} rounded-brand px-4 py-[14px] text-espresso outline-none transition-colors duration-[180ms] focus:border-rosewood`

  const fillPct = ((guests - 20) / (500 - 20)) * 100

  return (
    <Shell>
      <div className={transDir === 'back' ? 'animate-slide-back' : 'animate-slide-forward'}>
        {/* Nav */}
        <div className="px-6 pt-7 flex items-center justify-between">
          <BackBtn onClick={onBack} />
          <BrandLogo size="sm" />
          <div className="w-10" />
        </div>

        {/* Header */}
        <div className="px-6 pt-[30px]">
          <h1 className="font-serif text-[30px] font-normal text-espresso">Book your experience</h1>
          <p className="font-sans text-sm text-taupe mt-[7px] leading-[1.55]">
            Fill in the details below and we'll generate a personalised quote.
          </p>
        </div>

        <div className="px-6 pb-6 flex flex-col gap-[26px] pt-[30px]">

          {/* Event type */}
          <div className="animate-booking-section" style={{ animationDelay: '0.05s' }}>
            <label className={labelCls}>Event type</label>
            <div className="grid grid-cols-2 gap-2.5">
              {EVENT_TYPES.map(et => (
                <button
                  key={et}
                  onClick={() => setEventType(et)}
                  className="rounded-brand py-3.5 font-sans text-sm cursor-pointer border-[1.5px] transition-all duration-[220ms]"
                  style={{
                    background: eventType === et ? '#3D2020' : '#F2E4DC',
                    color: eventType === et ? '#FBF7F4' : '#3D2020',
                    borderColor: eventType === et ? '#3D2020' : 'transparent',
                    transform: eventType === et ? 'scale(1.02)' : 'scale(1)',
                  }}
                >
                  {et}
                </button>
              ))}
            </div>
          </div>

          {/* Guest count */}
          <div className="animate-booking-section" style={{ animationDelay: '0.12s' }}>
            <label className={labelCls}>Guest count</label>
            <div className="bg-peach rounded-brand px-5 pt-5 pb-4">
              <div className="flex justify-between items-baseline mb-4">
                <span
                  key={guests}
                  className="font-serif text-[42px] font-normal text-espresso inline-block animate-guest-num-pop"
                >
                  {guests}
                </span>
                <span className="font-sans text-[13px] text-taupe">guests</span>
              </div>
              <div className="relative">
                <div
                  className="absolute top-1/2 left-0 h-0.5 rounded bg-coral -translate-y-1/2 pointer-events-none transition-[width] duration-100"
                  style={{ width: `${fillPct}%` }}
                />
                <input
                  type="range" min={20} max={500} step={5} value={guests}
                  onChange={e => setGuests(Number(e.target.value))}
                />
              </div>
              <div className="flex justify-between mt-2.5">
                <span className="font-sans text-[11px] text-taupe">20 guests</span>
                <span className="font-sans text-[11px] text-taupe">500 guests</span>
              </div>
            </div>
          </div>

          {/* Experience bars */}
          <div className="animate-booking-section" style={{ animationDelay: '0.19s' }}>
            <label className={labelCls}>Experience bars</label>
            {errors.products && <div className="font-sans text-xs text-coral mb-2">{errors.products}</div>}

            {BOOKABLE_CATEGORIES.map(cat => {
              const items = EXPERIENCES.filter(exp => exp.category === cat && exp.tiers)
              if (!items.length) return null
              return (
                <div key={cat} className="mb-4 last:mb-0">
                  <div className="font-sans text-[11px] text-taupe/80 tracking-[0.1em] uppercase mb-2">{cat}</div>
                  <div className="flex flex-col gap-2.5">
                    {items.map(exp => {
                      const sel = selections.find(s => s.id === exp.id)
                      const price = sel ? priceFor(exp, sel.tier, guests) : cheapestFrom(exp, guests)!
                      const multiTier = (exp.tiers?.length ?? 0) > 1

                      return (
                        <div
                          key={exp.id}
                          className="rounded-brand overflow-hidden border-[1.5px] transition-all duration-[240ms]"
                          style={{
                            background: sel ? '#3D2020' : '#F2E4DC',
                            borderColor: sel ? '#3D2020' : 'transparent',
                          }}
                        >
                          <button
                            onClick={() => toggleExperience(exp.id, exp.tiers![0].label)}
                            className="w-full cursor-pointer flex items-center justify-between px-5 py-[18px]"
                          >
                            <div className="text-left">
                              <div
                                className="font-sans text-sm font-medium transition-colors duration-200"
                                style={{ color: sel ? '#FBF7F4' : '#3D2020' }}
                              >
                                {exp.name}
                              </div>
                              <div
                                className="font-sans text-xs mt-[3px] transition-colors duration-200"
                                style={{ color: sel ? 'rgba(251,247,244,0.55)' : '#9A7468' }}
                              >
                                {sel ? `₹${price}/guest · ${sel.tier}` : `From ₹${price}/guest`}
                              </div>
                            </div>
                            <div
                              className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 border-[1.5px] transition-all duration-[220ms]"
                              style={{
                                background: sel ? '#D4957E' : 'transparent',
                                borderColor: sel ? '#D4957E' : '#9A7468',
                                transform: sel ? 'scale(1)' : 'scale(0.9)',
                              }}
                            >
                              {sel && (
                                <svg width="11" height="9" viewBox="0 0 11 9" fill="none" className="animate-check-bounce">
                                  <path d="M1 4L4 7.5L10 1" stroke="#FBF7F4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              )}
                            </div>
                          </button>

                          {sel && multiTier && (
                            <div className="px-5 pb-4 flex gap-2 flex-wrap">
                              {exp.tiers!.map(t => {
                                const active = sel.tier === t.label
                                return (
                                  <button
                                    key={t.label}
                                    onClick={() => setTier(exp.id, t.label)}
                                    className="rounded-[20px] px-3.5 py-[7px] font-sans text-[12px] border-[1.5px] cursor-pointer transition-colors duration-200"
                                    style={{
                                      background: active ? '#D4957E' : 'transparent',
                                      borderColor: active ? '#D4957E' : 'rgba(251,247,244,0.3)',
                                      color: '#FBF7F4',
                                    }}
                                  >
                                    {t.label} <span className="opacity-60 text-[10px]">{t.unit}</span>
                                  </button>
                                )
                              })}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}

            {selections.length === 2 && (
              <div className="font-sans text-xs text-gold mt-2.5 animate-booking-section">✦ 12% combo discount applied</div>
            )}
            {selections.length >= 3 && (
              <div className="font-sans text-xs text-gold mt-2.5 animate-booking-section">✦ 20% combo discount applied</div>
            )}
          </div>

          <Divider />

          {/* Contact */}
          <div className="animate-booking-section flex flex-col gap-[18px]" style={{ animationDelay: '0.28s' }}>
            <div>
              <label className={labelCls}>Your name</label>
              <input
                type="text" placeholder="Full name" value={name}
                onChange={e => { setName(e.target.value); setErrors(p => ({ ...p, name: '' })) }}
                className={inputCls('name')}
              />
              {errors.name && <div className="font-sans text-xs text-coral mt-[6px] animate-booking-section">{errors.name}</div>}
            </div>
            <div>
              <label className={labelCls}>Phone number</label>
              <input
                type="tel" placeholder="+91 98765 43210" value={phone}
                onChange={e => { setPhone(e.target.value); setErrors(p => ({ ...p, phone: '' })) }}
                className={inputCls('phone')}
              />
              {errors.phone && <div className="font-sans text-xs text-coral mt-[6px] animate-booking-section">{errors.phone}</div>}
            </div>
            <div>
              <label className={labelCls}>Event date</label>
              <input
                type="date" value={date}
                onChange={e => { setDate(e.target.value); setErrors(p => ({ ...p, date: '' })) }}
                className={`${inputCls('date')} [color-scheme:light]`}
              />
              {errors.date && <div className="font-sans text-xs text-coral mt-[6px] animate-booking-section">{errors.date}</div>}
            </div>
            <div>
              <label className={labelCls}>City / Venue</label>
              <input
                type="text" placeholder="Delhi, Gurgaon, Noida…" value={city}
                onChange={e => { setCity(e.target.value); setErrors(p => ({ ...p, city: '' })) }}
                className={inputCls('city')}
              />
              {errors.city && <div className="font-sans text-xs text-coral mt-[6px] animate-booking-section">{errors.city}</div>}
            </div>
          </div>

          <div className="animate-booking-section" style={{ animationDelay: '0.34s' }}>
            <Btn onClick={handleContinue} disabled={submitting} style={{ background: '#D4957E' }}>
              {submitting ? 'Preparing quote…' : 'View my quote →'}
            </Btn>
          </div>
        </div>
      </div>
    </Shell>
  )
}
