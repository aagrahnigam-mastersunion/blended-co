const WIDTHS = { sm: 148, md: 210, lg: 270 } as const

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg'
}

export default function BrandLogo({ size = 'md' }: BrandLogoProps) {
  const w = WIDTHS[size]
  const showTagline = size === 'lg'
  const vbH = showTagline ? 108 : 88

  return (
    <svg
      viewBox={`-14 0 428 ${vbH}`}
      width={w}
      className="block mx-auto select-none overflow-visible"
      aria-label="The Blended Co."
    >
      <line x1="18" y1="22" x2="162" y2="22" stroke="#1E0E0E" strokeWidth="0.9" />
      <line x1="238" y1="22" x2="382" y2="22" stroke="#1E0E0E" strokeWidth="0.9" />

      {/* Bow */}
      <path d="M196,24 C182,8 155,10 163,21 C161,30 182,27 196,24Z" fill="#D4957E" opacity="0.92" />
      <path d="M204,24 C218,8 245,10 237,21 C239,30 218,27 204,24Z" fill="#D4957E" opacity="0.92" />
      <ellipse cx="200" cy="23" rx="6" ry="5" fill="#D4957E" />
      <path d="M196,26 Q191,34 188,38" stroke="#D4957E" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M204,26 Q209,34 212,38" stroke="#D4957E" strokeWidth="2.2" strokeLinecap="round" fill="none" />

      {/* Wordmark */}
      <text
        x="200" y="72" textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="43" fontWeight="600" fill="#1E0E0E" letterSpacing="1.5"
      >
        THE BLENDED CO.
      </text>

      <line x1="18" y1="80" x2="382" y2="80" stroke="#1E0E0E" strokeWidth="0.9" />

      {showTagline && (
        <text
          x="200" y="101" textAnchor="middle"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="14.5" fontStyle="italic" fontWeight="400" fill="#1E0E0E" letterSpacing="0.4"
        >
          Elevating gifting with the art of blend.
        </text>
      )}
    </svg>
  )
}
