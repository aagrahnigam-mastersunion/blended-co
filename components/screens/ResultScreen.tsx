'use client'

import { TransDir, ProfileKey } from '@/types'
import { PROFILES } from '@/lib/data'
import Shell from '@/components/ui/Shell'
import BrandLogo from '@/components/ui/BrandLogo'
import BackBtn from '@/components/ui/BackBtn'
import Btn from '@/components/ui/Btn'
import Ornament from '@/components/ui/Ornament'

interface ResultScreenProps {
  profileKey: ProfileKey
  onBook: () => void
  onRetake: () => void
  onCatalogue: () => void
  transDir: TransDir
}

export default function ResultScreen({ profileKey, onBook, onRetake, onCatalogue, transDir }: ResultScreenProps) {
  const p = PROFILES[profileKey]
  const isLight = p.textColor === '#3D2020'

  return (
    <Shell style={{ background: p.color }}>
      <div
        className={transDir === 'back' ? 'animate-slide-back' : 'animate-slide-forward'}
        style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: '100dvh' }}
      >
        {/* Nav */}
        <div className="px-6 pt-7 flex items-center justify-between">
          <BackBtn onClick={onRetake} />
          <BrandLogo size="sm" />
          <div className="w-10" />
        </div>

        {/* Profile card */}
        <div className="animate-result-reveal px-6 pt-9 text-center">
          <div
            className="font-sans text-[11px] tracking-[0.25em] uppercase mb-4"
            style={{ color: p.textColor, opacity: 0.55 }}
          >
            Your scent profile
          </div>
          <Ornament />
          <h1
            className="font-serif text-[46px] font-normal leading-[1.05] mt-5"
            style={{ color: p.textColor }}
          >
            {p.name}
          </h1>
          <div
            className="font-sans text-[13px] mt-[9px] tracking-[0.1em]"
            style={{ color: p.textColor, opacity: 0.65 }}
          >
            {p.tagline}
          </div>
          <p
            className="font-serif text-[17px] font-light italic leading-[1.65] max-w-[340px] mx-auto mt-[26px]"
            style={{ color: p.textColor, opacity: 0.88 }}
          >
            {p.description}
          </p>
          <div className="flex gap-2.5 justify-center mt-[26px] flex-wrap">
            {p.notes.map(n => (
              <span
                key={n}
                className="font-sans text-xs font-medium rounded-[20px] px-4 py-[6px] tracking-[0.05em]"
                style={{ color: p.textColor, border: `1px solid ${p.textColor}`, opacity: 0.7 }}
              >
                {n}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="px-6 pb-9 mt-auto flex flex-col gap-2.5 pt-[38px]">
          <Btn
            onClick={onBook}
            style={{
              background: isLight ? '#3D2020' : '#FBF7F4',
              color: isLight ? '#FBF7F4' : '#3D2020',
            }}
          >
            Book this experience
          </Btn>
          <Btn
            variant="outline"
            onClick={onCatalogue}
            style={{ borderColor: p.textColor, color: p.textColor, opacity: 0.85, background: 'transparent' }}
          >
            Browse the full catalogue
          </Btn>
          <Btn
            variant="ghost"
            onClick={onRetake}
            style={{ color: p.textColor, opacity: 0.6 }}
          >
            Try the wheel again
          </Btn>
        </div>
      </div>
    </Shell>
  )
}
