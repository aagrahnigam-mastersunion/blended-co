import { ReactNode } from 'react'

interface ShellProps {
  children: ReactNode
  className?: string
  style?: React.CSSProperties
}

export default function Shell({ children, className = '', style }: ShellProps) {
  return (
    <div
      className={`w-full max-w-mobile mx-auto min-h-screen flex flex-col pb-10 bg-cream ${className}`}
      style={style}
    >
      {children}
    </div>
  )
}
