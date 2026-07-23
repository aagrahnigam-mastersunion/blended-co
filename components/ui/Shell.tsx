import { ReactNode } from 'react'

interface ShellProps {
  children: ReactNode
  className?: string
  style?: React.CSSProperties
  /** Screens with a genuine multi-column desktop layout (Home, Catalogue) cap wider. */
  wide?: boolean
}

export default function Shell({ children, className = '', style, wide = false }: ShellProps) {
  const hasCustomBg = Boolean(style && (style.background || style.backgroundColor))
  const widthCls = wide ? 'md:max-w-3xl lg:max-w-5xl' : 'md:max-w-xl lg:max-w-2xl'

  return (
    <div className={`w-full min-h-screen ${hasCustomBg ? '' : 'md:bg-peach'}`} style={hasCustomBg ? style : undefined}>
      <div
        className={`w-full max-w-mobile ${widthCls} mx-auto min-h-screen flex flex-col pb-10 ${
          hasCustomBg ? '' : 'bg-cream md:min-h-0 md:my-10 lg:my-14 md:rounded-brand md:shadow-[0_24px_70px_-20px_rgba(61,32,32,0.18)]'
        } ${className}`}
        style={hasCustomBg ? undefined : style}
      >
        {children}
      </div>
    </div>
  )
}
