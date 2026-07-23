'use client'

import { useState } from 'react'
import Image from 'next/image'
import { TransDir, ExperienceCategory, ExperienceBar, PriceTier, PriceBand } from '@/types'
import { EXPERIENCES, EXPERIENCE_CATEGORIES } from '@/lib/data'
import Shell from '@/components/ui/Shell'
import BrandLogo from '@/components/ui/BrandLogo'
import BackBtn from '@/components/ui/BackBtn'
import Btn from '@/components/ui/Btn'
import Ornament from '@/components/ui/Ornament'

interface CatalogueScreenProps {
  onBack: () => void
  onBook: () => void
  transDir: TransDir
}

function fromPrice(bands?: PriceBand[]) {
  if (!bands) return null
  return Math.min(...bands.flatMap(b => b.prices))
}

function PricingTable({ tiers, bands }: { tiers: PriceTier[]; bands: PriceBand[] }) {
  return (
    <div className="rounded-brand overflow-hidden border border-peach">
      <div
        className="grid text-[11px] font-sans text-cream bg-espresso"
        style={{ gridTemplateColumns: `1fr repeat(${tiers.length}, 1fr)` }}
      >
        <div className="px-2.5 py-2.5 font-medium">Qty</div>
        {tiers.map(t => (
          <div key={t.label} className="px-2 py-2.5 text-center">
            <div className="font-medium">{t.label}</div>
            <div className="opacity-60 text-[9.5px] mt-px leading-tight">{t.unit}</div>
          </div>
        ))}
      </div>
      {bands.map((b, i) => (
        <div
          key={b.qty}
          className="grid text-[13px] font-sans text-espresso"
          style={{ gridTemplateColumns: `1fr repeat(${tiers.length}, 1fr)`, background: i % 2 === 0 ? '#F2E4DC' : '#FBF7F4' }}
        >
          <div className="px-2.5 py-2.5">{b.qty}</div>
          {b.prices.map((p, pi) => (
            <div key={pi} className="px-2 py-2.5 text-center font-medium">₹{p}</div>
          ))}
        </div>
      ))}
    </div>
  )
}

function ExperienceCard({ exp, open, onToggle }: { exp: ExperienceBar; open: boolean; onToggle: () => void }) {
  const from = fromPrice(exp.bands)

  return (
    <div className="rounded-brand overflow-hidden border border-peach bg-white/40">
      <button onClick={onToggle} className="w-full text-left cursor-pointer bg-transparent border-none p-0">
        <div className="relative w-full aspect-[16/10]">
          <Image
            src={exp.image}
            alt={exp.name}
            fill
            sizes="(min-width: 1024px) 320px, (min-width: 768px) 350px, 390px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 px-4 py-3 flex items-end justify-between">
            <div className="font-serif text-[19px] text-cream leading-tight">{exp.name}</div>
            {from !== null && (
              <div className="font-sans text-[11px] text-cream/90 bg-white/15 backdrop-blur-sm rounded-[20px] px-2.5 py-1 shrink-0 ml-2">
                From ₹{from}
              </div>
            )}
          </div>
        </div>
        <div className="px-4 pt-3 pb-3 flex items-center justify-between gap-3">
          <p className="font-sans text-[12.5px] text-taupe leading-snug">{exp.blurb}</p>
          <svg
            width="14" height="14" viewBox="0 0 16 16" fill="none"
            className={`shrink-0 transition-transform duration-[220ms] ${open ? 'rotate-180' : ''}`}
          >
            <path d="M4 6l4 4 4-4" stroke="#9A7468" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </button>

      <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <div className="px-4 pb-4">
            {exp.tiers && exp.bands ? (
              <>
                <PricingTable tiers={exp.tiers} bands={exp.bands} />
                <div className="font-sans text-[10px] text-taupe/80 mt-2 leading-snug">
                  Prices per piece, exclusive of 18% GST and travel/logistics if required.
                </div>
              </>
            ) : (
              <div className="font-sans text-[13px] text-espresso bg-peach rounded-brand px-4 py-3 leading-relaxed">
                {exp.pricingNote}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CatalogueScreen({ onBack, onBook, transDir }: CatalogueScreenProps) {
  const [category, setCategory] = useState<ExperienceCategory | 'All'>('All')
  const [openId, setOpenId] = useState<string | null>(null)

  const filtered = category === 'All' ? EXPERIENCES : EXPERIENCES.filter(e => e.category === category)

  return (
    <Shell wide>
      <div className={transDir === 'back' ? 'animate-slide-back' : 'animate-slide-forward'} style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        {/* Nav */}
        <div className="px-6 pt-7 flex items-center justify-between">
          <BackBtn onClick={onBack} />
          <BrandLogo size="sm" />
          <div className="w-10" />
        </div>

        {/* Hero */}
        <div className="px-6 pt-[26px] text-center">
          <h1 className="font-serif text-[30px] font-normal text-espresso">Experience Catalogue</h1>
          <div className="mt-3"><Ornament /></div>
          <p className="font-sans text-[13px] text-taupe leading-relaxed mt-4 max-w-[320px] mx-auto">
            Immersive, interactive stations that bring guests together — each one hands-on, personalised, and yours to keep.
          </p>
        </div>

        {/* Category chips */}
        <div className="mt-6 pl-6 flex gap-2 overflow-x-auto md:flex-wrap md:overflow-x-visible md:pr-6 pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {(['All', ...EXPERIENCE_CATEGORIES] as const).map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className="shrink-0 font-sans text-[12.5px] rounded-[20px] px-4 py-[9px] cursor-pointer border-[1.5px] transition-colors duration-200 last:mr-6"
              style={{
                background: category === c ? '#3D2020' : 'transparent',
                color: category === c ? '#FBF7F4' : '#9A7468',
                borderColor: category === c ? '#3D2020' : '#E4D3C8',
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="px-6 pt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filtered.map(exp => (
            <ExperienceCard
              key={exp.id}
              exp={exp}
              open={openId === exp.id}
              onToggle={() => setOpenId(openId === exp.id ? null : exp.id)}
            />
          ))}
        </div>

        {/* Sticky CTA */}
        <div className="mt-8 px-6 pb-2 sticky bottom-0 pt-4 bg-gradient-to-t from-cream via-cream to-transparent">
          <Btn onClick={onBook}>Get a custom quote →</Btn>
        </div>
      </div>
    </Shell>
  )
}
