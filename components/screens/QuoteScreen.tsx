'use client'

import { TransDir, BookingData } from '@/types'
import { PRODUCTS, DELHI_CITIES } from '@/lib/data'
import Shell from '@/components/ui/Shell'
import BrandLogo from '@/components/ui/BrandLogo'
import BackBtn from '@/components/ui/BackBtn'
import Btn from '@/components/ui/Btn'

interface RowProps {
  label: string
  value: string
  highlight?: boolean
  small?: boolean
  gold?: boolean
}

function Row({ label, value, highlight, small, gold }: RowProps) {
  return (
    <div
      className={`flex justify-between items-baseline ${highlight ? 'py-[14px] border-t border-peach' : 'py-[10px]'}`}
    >
      <span
        className={`font-sans ${small ? 'text-[13px]' : 'text-sm'} ${highlight ? 'text-espresso font-medium' : 'text-taupe font-normal'}`}
      >
        {label}
      </span>
      <span
        className={`${highlight ? 'font-serif text-[22px] text-espresso font-medium' : `font-sans ${small ? 'text-[13px]' : 'text-sm'} font-normal`}`}
        style={{ color: gold ? '#C49870' : undefined }}
      >
        {value}
      </span>
    </div>
  )
}

interface QuoteScreenProps {
  data: BookingData
  onBack: () => void
  onHome: () => void
  transDir: TransDir
}

export default function QuoteScreen({ data, onBack, onHome, transDir }: QuoteScreenProps) {
  const { eventType, guests, selectedProducts, name, date, city } = data

  const productDetails = selectedProducts.map(id => PRODUCTS.find(p => p.id === id)!)
  const subtotal = productDetails.reduce((s, p) => s + p.price * guests, 0)
  const comboDiscount = selectedProducts.length === 3 ? 0.20 : selectedProducts.length === 2 ? 0.12 : 0
  const weddingDiscount = eventType === 'Wedding' ? 0.10 : 0
  const totalDiscPct = Math.min(comboDiscount + weddingDiscount, 0.30)
  const afterDiscount = subtotal - Math.round(subtotal * totalDiscPct)
  const setupFee = 5000
  const travelFee = !DELHI_CITIES.some(c => city.toLowerCase().includes(c)) ? 3000 : 0
  const total = afterDiscount + setupFee + travelFee
  const perGuest = Math.round(total / guests)

  const formatDate = (d: string) =>
    d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : ''

  const waText = encodeURIComponent(
    `Hi Sanya, I'd like to book ${eventType} for ${guests} guests. Products: ${productDetails.map(p => p.label).join(', ')}. Estimated quote: ₹${total.toLocaleString('en-IN')}. My name is ${name}.`
  )
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? ''
  const waUrl = `https://wa.me/${waNumber}?text=${waText}`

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
          <h1 className="font-serif text-[30px] font-normal text-espresso">Your quote</h1>
          <p className="font-sans text-sm text-taupe mt-1.5">
            {name} · {eventType} · {formatDate(date)}
          </p>
        </div>

        <div className="px-6 pt-[22px]">
          {/* Event details card */}
          <div className="bg-peach rounded-brand p-5">
            <div className="font-sans text-[11px] text-taupe tracking-[0.15em] uppercase mb-3">Event details</div>
            <div className="flex gap-5 flex-wrap">
              <div>
                <div className="font-serif text-[28px] font-normal text-espresso">{guests}</div>
                <div className="font-sans text-xs text-taupe">guests</div>
              </div>
              <div>
                <div className="font-serif text-[28px] font-normal text-espresso">{eventType}</div>
                <div className="font-sans text-xs text-taupe">event type</div>
              </div>
              <div>
                <div className="font-serif text-[28px] font-normal text-espresso">{city}</div>
                <div className="font-sans text-xs text-taupe">city</div>
              </div>
            </div>
            <div className="mt-3.5 flex gap-[7px] flex-wrap">
              {productDetails.map(p => (
                <span key={p.id} className="font-sans text-xs text-espresso bg-cream rounded-[20px] px-3 py-1 border border-peach">
                  {p.label}
                </span>
              ))}
            </div>
          </div>

          {/* Pricing */}
          <div className="mt-[22px]">
            <div className="font-sans text-[11px] text-taupe tracking-[0.15em] uppercase mb-1">Pricing breakdown</div>
            {productDetails.map(p => (
              <Row key={p.id} label={`${p.label} (₹${p.price} × ${guests})`} value={`₹${(p.price * guests).toLocaleString('en-IN')}`} />
            ))}
            {comboDiscount > 0 && (
              <Row label={`Combo discount (${comboDiscount * 100}% off)`} value={`−₹${Math.round(subtotal * comboDiscount).toLocaleString('en-IN')}`} gold />
            )}
            {weddingDiscount > 0 && (
              <Row label="Wedding discount (10% off)" value={`−₹${Math.round(subtotal * weddingDiscount).toLocaleString('en-IN')}`} gold />
            )}
            <Row label="Setup fee" value={`₹${setupFee.toLocaleString('en-IN')}`} />
            {travelFee > 0 && (
              <Row label="Out-of-city travel" value={`₹${travelFee.toLocaleString('en-IN')}`} />
            )}
            <div className="h-px bg-peach my-2" />
            <Row label="Total" value={`₹${total.toLocaleString('en-IN')}`} highlight />
            <Row label="Per guest" value={`₹${perGuest.toLocaleString('en-IN')}/guest`} small />
          </div>

          {/* Disclaimer */}
          <div className="bg-peach rounded-brand p-4 mt-[22px]">
            <p className="font-sans text-[13px] text-taupe leading-relaxed">
              This is an estimated quote. Final pricing will be confirmed after a brief consultation with Sanya.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 mt-[26px] pb-10">
            <Btn as="a" variant="whatsapp" href={waUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 2C5.58 2 2 5.58 2 10c0 1.56.43 3.02 1.17 4.27L2 18l3.82-1.14A7.96 7.96 0 0010 18c4.42 0 8-3.58 8-8s-3.58-8-8-8z" fill="white" fillOpacity="0.3" />
                <path d="M10 2C5.58 2 2 5.58 2 10c0 1.56.43 3.02 1.17 4.27L2 18l3.82-1.14A7.96 7.96 0 0010 18c4.42 0 8-3.58 8-8s-3.58-8-8-8zm3.9 11.1c-.16.45-1 .9-1.38.93-.34.03-.66.14-2.22-.46-1.9-.73-3.12-2.67-3.22-2.8-.1-.12-.8-1.07-.8-2.04 0-.97.5-1.44.68-1.64.18-.2.38-.25.51-.25h.36c.12 0 .28-.04.44.34.16.38.56 1.36.6 1.46.05.1.08.22.01.34-.06.13-.1.2-.2.32-.1.1-.21.23-.3.3-.1.1-.2.2-.09.4.12.2.53.87 1.14 1.41.78.7 1.44.92 1.65 1.02.2.1.32.08.44-.05.12-.13.52-.6.66-.8.14-.2.28-.17.47-.1.2.07 1.25.59 1.46.7.2.1.34.15.39.24.05.1.05.55-.11 1z" fill="white" />
              </svg>
              Send quote to Sanya on WhatsApp
            </Btn>
            <Btn variant="ghost" onClick={onHome} className="text-taupe">Back to home</Btn>
          </div>
        </div>
      </div>
    </Shell>
  )
}
