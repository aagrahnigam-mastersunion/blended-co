'use client'

import { ReactNode } from 'react'
import { VariantKey } from '@/types'

const VARIANTS: Record<VariantKey, string> = {
  primary:  'bg-coral text-white border-none',
  outline:  'bg-transparent text-espresso border border-rosewood',
  ghost:    'bg-transparent text-taupe !py-3 !px-0 border-none',
  gold:     'bg-gold text-white border-none',
  whatsapp: 'bg-[#25D366] text-white border-none',
}

interface BtnProps {
  children: ReactNode
  onClick?: () => void
  variant?: VariantKey
  className?: string
  style?: React.CSSProperties
  disabled?: boolean
  as?: 'button' | 'a'
  href?: string
  target?: string
  rel?: string
}

export default function Btn({
  children, onClick, variant = 'primary',
  className = '', style, disabled,
  as: Tag = 'button', href, target, rel,
}: BtnProps) {
  const base =
    'font-sans font-medium text-[15px] tracking-[0.04em] rounded-brand px-7 py-[15px] w-full transition-[opacity,background] duration-[180ms] cursor-pointer text-center'
  const dis = disabled ? 'opacity-[0.38] cursor-not-allowed' : ''

  if (Tag === 'a') {
    return (
      <a href={href} target={target} rel={rel}
        className={`${base} ${VARIANTS[variant]} ${dis} ${className}`}
        style={style}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`${base} ${VARIANTS[variant]} ${dis} ${className}`}
      style={style}
    >
      {children}
    </button>
  )
}
