'use client'

interface BackBtnProps {
  onClick: () => void
}

export default function BackBtn({ onClick }: BackBtnProps) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 bg-transparent border-none cursor-pointer text-taupe font-sans text-sm py-1"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Back
    </button>
  )
}
