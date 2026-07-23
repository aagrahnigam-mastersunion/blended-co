'use client'

import { TransDir } from '@/types'
import Shell from '@/components/ui/Shell'
import BrandLogo from '@/components/ui/BrandLogo'
import Ornament from '@/components/ui/Ornament'

interface HomeScreenProps {
  onQuiz: () => void
  onBook: () => void
  onCatalogue: () => void
  transDir: TransDir
}

export default function HomeScreen({ onQuiz, onBook, onCatalogue, transDir }: HomeScreenProps) {
  return (
    <Shell wide>
      <div className={transDir === 'back' ? 'animate-slide-back' : 'animate-slide-forward'} style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>

        {/* Hero */}
        <div className="px-7 pt-[60px] pb-9 text-center">
          <BrandLogo size="lg" />
          <div className="mt-7"><Ornament /></div>
          <p className="font-sans text-sm text-taupe leading-relaxed mt-5 max-w-[300px] mx-auto">
            Bespoke fragrance experiences for weddings, events &amp; everything in between.
          </p>
        </div>

        {/* Cards */}
        <div className="px-5 flex flex-col gap-3.5 md:grid md:grid-cols-3 md:items-stretch md:gap-4">

          {/* Quiz card */}
          <button
            onClick={onQuiz}
            className="bg-peach border border-transparent rounded-brand p-6 cursor-pointer text-left w-full h-full transition-[border-color,transform] duration-200 hover:border-rosewood hover:-translate-y-px"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="font-serif text-[22px] font-medium text-espresso">Find your scent</div>
                <div className="font-sans text-[13px] text-taupe mt-[5px] leading-snug">
                  Spin the fragrance wheel and discover<br />your perfect scent profile
                </div>
              </div>
              <div className="w-[46px] h-[46px] rounded-full bg-coral flex items-center justify-center shrink-0 ml-4">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="7" stroke="white" strokeWidth="1.25" />
                  <path d="M10 7v3l2 2" stroke="white" strokeWidth="1.25" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <div className="mt-4 flex gap-[7px] flex-wrap">
              {['Sugar Kiss', 'Rose Wanderer', 'Velvet Bloom', 'Midnight Oud'].map(s => (
                <span key={s} className="font-sans text-[11px] text-taupe bg-cream rounded-[20px] px-2.5 py-[3px] border border-peach">
                  {s}
                </span>
              ))}
            </div>
          </button>

          {/* Book card */}
          <button
            onClick={onBook}
            className="bg-espresso border border-espresso rounded-brand p-6 cursor-pointer text-left w-full h-full transition-[background,transform] duration-200 hover:bg-rosewood hover:-translate-y-px"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="font-serif text-[22px] font-medium text-cream">Book an experience</div>
                <div className="font-sans text-[13px] text-cream/55 mt-[5px] leading-snug">
                  Weddings, corporate events &amp; pop-ups.<br />Get a live quote in minutes.
                </div>
              </div>
              <div className="w-[46px] h-[46px] rounded-full bg-gold flex items-center justify-center shrink-0 ml-4">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <rect x="4" y="6" width="12" height="10" rx="2" stroke="white" strokeWidth="1.25" />
                  <path d="M8 6V5a2 2 0 014 0v1" stroke="white" strokeWidth="1.25" strokeLinecap="round" />
                  <path d="M8 11h4M10 9v4" stroke="white" strokeWidth="1.25" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <div className="mt-4 flex gap-[7px]">
              {['Wedding', 'Corporate', 'Birthday'].map(t => (
                <span key={t} className="font-sans text-[11px] text-cream/45 bg-white/[0.07] rounded-[20px] px-2.5 py-[3px] border border-white/10">
                  {t}
                </span>
              ))}
            </div>
          </button>

          {/* Catalogue card */}
          <button
            onClick={onCatalogue}
            className="bg-cream border-[1.5px] border-peach rounded-brand p-5 cursor-pointer text-left w-full h-full transition-[border-color,transform] duration-200 hover:border-rosewood hover:-translate-y-px flex items-center justify-between gap-3"
          >
            <div>
              <div className="font-serif text-[17px] font-medium text-espresso">Browse the catalogue</div>
              <div className="font-sans text-[12px] text-taupe mt-[3px] leading-snug">
                14 live stations, from perfume bars to keepsakes
              </div>
            </div>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
              <path d="M6 3l5 5-5 5" stroke="#9A7468" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Footer */}
        <div className="mt-auto px-7 pt-9 pb-2 text-center">
          <div className="font-sans text-xs text-taupe">Walk-in · By appointment · Delhi NCR</div>
          <a
            href="https://www.instagram.com/theblendedco_/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-[7px] mt-3.5 text-taupe hover:text-rosewood transition-colors duration-200"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="5.5" stroke="currentColor" strokeWidth="1.4" />
              <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.4" />
              <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
            </svg>
            <span className="font-sans text-xs tracking-[0.02em]">@theblendedco_</span>
          </a>
        </div>
      </div>
    </Shell>
  )
}
