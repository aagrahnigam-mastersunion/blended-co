'use client'

import { useState, useEffect, useRef } from 'react'
import { TransDir, SelectedSegment, ProfileKey } from '@/types'
import { FAMILIES, SUB_SEGMENTS } from '@/lib/data'
import Shell from '@/components/ui/Shell'
import BrandLogo from '@/components/ui/BrandLogo'
import BackBtn from '@/components/ui/BackBtn'
import Btn from '@/components/ui/Btn'

/* ── SVG helpers ── */
function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg - 90) * Math.PI / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

function arcPath(cx: number, cy: number, r1: number, r2: number, startAngle: number, endAngle: number) {
  const gap = 1.4
  const s = startAngle + gap / 2, e = endAngle - gap / 2
  const p1 = polarToCartesian(cx, cy, r2, s)
  const p2 = polarToCartesian(cx, cy, r2, e)
  const p3 = polarToCartesian(cx, cy, r1, e)
  const p4 = polarToCartesian(cx, cy, r1, s)
  const large = (e - s) > 180 ? 1 : 0
  return `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${r2} ${r2} 0 ${large} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)} L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)} A ${r1} ${r1} 0 ${large} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)} Z`
}

interface Tooltip { id: string; name: string; tip: string; color: string }

interface WheelScreenProps {
  onBack: () => void
  onResult: (key: ProfileKey) => void
  transDir: TransDir
}

export default function WheelScreen({ onBack, onResult, transDir }: WheelScreenProps) {
  const [selected, setSelected] = useState<SelectedSegment[]>([])
  const [pulseKey, setPulseKey] = useState<Record<string, number>>({})
  const [mounted, setMounted] = useState(false)
  const [tooltip, setTooltip] = useState<Tooltip | null>(null)
  const tipTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60)
    return () => clearTimeout(t)
  }, [])

  const showTip = (id: string, name: string, tip: string, color: string) => {
    if (tipTimer.current) clearTimeout(tipTimer.current)
    setTooltip({ id, name, tip, color })
    tipTimer.current = setTimeout(() => setTooltip(null), 3200)
  }

  useEffect(() => () => { if (tipTimer.current) clearTimeout(tipTimer.current) }, [])

  const CX = 215, CY = 215, SIZE = 430
  const R_HOLE = 66, R_IN_OUT = 148, R_OUT_IN = 156, R_OUT_OUT = 214
  const innerLabelR = (R_HOLE + R_IN_OUT) / 2
  const outerLabelR = (R_OUT_IN + R_OUT_OUT) / 2

  const toggle = (type: 'family' | 'sub', id: string, profile: ProfileKey) => {
    setPulseKey(k => ({ ...k, [id]: (k[id] || 0) + 1 }))
    setSelected(prev => {
      const exists = prev.find(s => s.id === id)
      if (exists) return prev.filter(s => s.id !== id)
      if (prev.length >= 3) return [...prev.slice(1), { type, id, profile }]
      return [...prev, { type, id, profile }]
    })
  }

  const isSelected = (id: string) => selected.some(s => s.id === id)
  const hasSel = selected.length >= 2

  const handleReveal = () => {
    if (!hasSel) return
    const counts: Record<string, number> = {}
    selected.forEach(s => { counts[s.profile] = (counts[s.profile] || 0) + 1 })
    const winner = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0] as ProfileKey
    onResult(winner)
  }

  const renderOuterLabel = (seg: typeof SUB_SEGMENTS[0], lp: { x: number; y: number }, sel: boolean) => {
    const words = seg.id.split(' ')
    const color = sel ? '#fff' : seg.textColor
    const fSize = 10.5
    const lineH = 13

    if (words.length <= 2) {
      const half = Math.ceil(words.length / 2)
      const line1 = words.slice(0, half).join(' ')
      const line2 = words.slice(half).join(' ')
      if (!line2) {
        return (
          <text x={lp.x} y={lp.y} textAnchor="middle" dominantBaseline="middle"
            fontSize={fSize} fontFamily="var(--font-dm-sans), sans-serif" fontWeight="500"
            fill={color} style={{ pointerEvents: 'none' }}>
            {line1}
          </text>
        )
      }
      return (
        <text x={lp.x} y={lp.y} textAnchor="middle"
          fontSize={fSize} fontFamily="var(--font-dm-sans), sans-serif" fontWeight="500"
          fill={color} style={{ pointerEvents: 'none' }}>
          <tspan x={lp.x} dy={`${-lineH / 2}px`}>{line1}</tspan>
          <tspan x={lp.x} dy={`${lineH}px`}>{line2}</tspan>
        </text>
      )
    }

    const line1 = words.slice(0, 2).join(' ')
    const line2 = words.slice(2).join(' ')
    return (
      <text x={lp.x} y={lp.y} textAnchor="middle"
        fontSize={fSize} fontFamily="var(--font-dm-sans), sans-serif" fontWeight="500"
        fill={color} style={{ pointerEvents: 'none' }}>
        <tspan x={lp.x} dy={`${-lineH / 2}px`}>{line1}</tspan>
        <tspan x={lp.x} dy={`${lineH}px`}>{line2}</tspan>
      </text>
    )
  }

  return (
    <Shell>
      <div
        className={transDir === 'back' ? 'animate-slide-back' : 'animate-slide-forward'}
        style={{ display: 'flex', flexDirection: 'column', flex: 1 }}
      >
        {/* Nav */}
        <div className="px-6 pt-7 flex items-center justify-between">
          <BackBtn onClick={onBack} />
          <BrandLogo size="sm" />
          <div className="w-10" />
        </div>

        {/* Header */}
        <div className="px-6 pt-6 pb-1 text-center">
          <h1 className="font-serif text-[30px] font-normal text-espresso leading-tight">Find your scent</h1>
          <p className="font-sans text-[13.5px] text-taupe mt-[7px]">
            Tap <strong className="text-espresso font-medium">2–3 segments</strong> that call to you
          </p>
        </div>

        {/* Wheel */}
        <div className="flex justify-center px-4 pt-2.5">
          <svg
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            width="100%"
            className={mounted ? 'animate-wheel-reveal max-w-[430px] origin-center' : 'max-w-[430px] opacity-0 origin-center'}
            style={{ userSelect: 'none', WebkitTapHighlightColor: 'transparent', overflow: 'visible' }}
          >
            <defs>
              <filter id="tf" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur" />
                <feFlood floodColor="rgba(0,0,0,0.45)" result="color" />
                <feComposite in="color" in2="blur" operator="in" result="shadow" />
                <feMerge><feMergeNode in="shadow" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
              <filter id="tf-light" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur" />
                <feFlood floodColor="rgba(255,255,255,0.55)" result="color" />
                <feComposite in="color" in2="blur" operator="in" result="shadow" />
                <feMerge><feMergeNode in="shadow" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>

            {/* Outer sub-segments */}
            {SUB_SEGMENTS.map((seg, i) => {
              const sel = isSelected(seg.id)
              const anySelected = selected.length > 0
              const mid = (seg.start + seg.end) / 2
              const lp = polarToCartesian(CX, CY, outerLabelR, mid)
              const family = FAMILIES.find(f => f.id === seg.family)!
              const pk = pulseKey[seg.id] || 0
              const useLight = seg.textColor === '#fff'
              return (
                <g key={seg.id} onClick={() => { toggle('sub', seg.id, family.profile); showTip(seg.id, seg.id, seg.tip, seg.color) }} style={{ cursor: 'pointer' }}>
                  <path
                    key={`${seg.id}-${pk}`}
                    d={arcPath(CX, CY, R_OUT_IN, R_OUT_OUT, seg.start, seg.end)}
                    fill={seg.color}
                    opacity={anySelected && !sel ? 0.35 : 1}
                    stroke={sel ? '#fff' : 'none'}
                    strokeWidth={sel ? 2 : 0}
                    style={{ transition: 'opacity 0.22s ease', animationDelay: `${i * 38}ms` }}
                  />
                  <g filter={useLight ? 'url(#tf)' : 'url(#tf-light)'} style={{ pointerEvents: 'none', opacity: anySelected && !sel ? 0.5 : 1, transition: 'opacity 0.22s' }}>
                    {renderOuterLabel(seg, lp, sel)}
                  </g>
                </g>
              )
            })}

            {/* Inner family segments */}
            {FAMILIES.map((fam) => {
              const sel = isSelected(fam.id)
              const anySelected = selected.length > 0
              const mid = (fam.start + fam.end) / 2
              const lp = polarToCartesian(CX, CY, innerLabelR, mid)
              const pk = pulseKey[fam.id] || 0
              return (
                <g key={fam.id} onClick={() => { toggle('family', fam.id, fam.profile); showTip(fam.id, fam.id, fam.tip, fam.color) }} style={{ cursor: 'pointer' }}>
                  <path
                    key={`${fam.id}-${pk}`}
                    d={arcPath(CX, CY, R_HOLE, R_IN_OUT, fam.start, fam.end)}
                    fill={sel ? fam.selColor : fam.color}
                    opacity={anySelected && !sel ? 0.35 : 1}
                    stroke={sel ? '#fff' : 'none'}
                    strokeWidth={sel ? 2 : 0}
                    style={{ transition: 'opacity 0.22s ease', filter: sel ? 'brightness(1.12)' : 'none' }}
                  />
                  <text
                    x={lp.x} y={lp.y}
                    textAnchor="middle" dominantBaseline="middle"
                    fontSize="14" fontFamily="var(--font-cormorant), Georgia, serif" fontWeight="500"
                    fill={sel ? '#fff' : 'rgba(255,255,255,0.9)'}
                    filter="url(#tf)"
                    style={{ pointerEvents: 'none', opacity: anySelected && !sel ? 0.45 : 1, transition: 'opacity 0.22s', letterSpacing: '0.04em' }}
                  >
                    {fam.id}
                  </text>
                </g>
              )
            })}

            {/* Center hole */}
            <circle cx={CX} cy={CY} r={R_HOLE - 3} fill="#FBF7F4" />
            <circle cx={CX} cy={CY} r={R_HOLE - 3} fill="none" stroke="#F2E4DC" strokeWidth="1.5" />

            {selected.length === 0 ? (
              <g>
                <text x={CX} y={CY - 7} textAnchor="middle" fontSize="11.5" fontFamily="var(--font-dm-sans), sans-serif" fill="#9A7468" style={{ pointerEvents: 'none' }}>tap</text>
                <text x={CX} y={CY + 9} textAnchor="middle" fontSize="11.5" fontFamily="var(--font-dm-sans), sans-serif" fill="#9A7468" style={{ pointerEvents: 'none' }}>to select</text>
              </g>
            ) : (
              <g key={`count-${selected.length}`} className="animate-center-pop">
                <text x={CX} y={CY - 6} textAnchor="middle" fontSize="26" fontFamily="var(--font-cormorant), Georgia, serif" fontWeight="400" fill="#3D2020" style={{ pointerEvents: 'none' }}>{selected.length}</text>
                <text x={CX} y={CY + 11} textAnchor="middle" fontSize="10" fontFamily="var(--font-dm-sans), sans-serif" fill="#9A7468" style={{ pointerEvents: 'none' }}>
                  {selected.length < 2 ? 'tap 1 more' : 'selected'}
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Selection chips */}
        <div className="px-6 pt-3.5 min-h-10 flex gap-2 flex-wrap justify-center">
          {selected.map(s => (
            <span
              key={s.id}
              onClick={() => toggle(s.type, s.id, s.profile)}
              className="font-sans text-xs text-espresso bg-peach rounded-[20px] px-3 py-[5px] border border-rosewood cursor-pointer flex items-center gap-[5px] transition-colors duration-150"
            >
              {s.id}
              <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                <path d="M1.5 1.5l6 6M7.5 1.5l-6 6" stroke="#9A7468" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </span>
          ))}
        </div>

        {/* Tooltip */}
        <div className="px-6 pt-3 min-h-[72px]">
          {tooltip && (
            <div
              key={tooltip.id}
              className="bg-peach rounded-brand p-3.5 flex items-start gap-3 animate-tooltip-in"
              style={{ borderLeft: `3px solid ${tooltip.color}` }}
            >
              <div className="flex-1">
                <div className="font-serif text-[15px] font-medium text-espresso mb-[3px]">{tooltip.name}</div>
                <div className="font-sans text-[12.5px] text-taupe leading-snug">{tooltip.tip}</div>
              </div>
              <button onClick={() => setTooltip(null)} className="bg-transparent border-none cursor-pointer text-taupe p-0.5 shrink-0 mt-[1px]">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="px-6 pt-3 mt-auto">
          <Btn onClick={handleReveal} disabled={!hasSel}>
            {hasSel ? 'Reveal my scent profile →' : 'Select at least 2 segments'}
          </Btn>
          <Btn variant="ghost" onClick={onBack} className="mt-1">Back to home</Btn>
        </div>
      </div>
    </Shell>
  )
}
