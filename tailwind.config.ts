import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream:    '#FBF7F4',
        peach:    '#F2E4DC',
        coral:    '#D4957E',
        gold:     '#C49870',
        rosewood: '#8B5E52',
        espresso: '#3D2020',
        taupe:    '#9A7468',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans:  ['var(--font-dm-sans)',  'sans-serif'],
      },
      borderRadius: {
        brand: '12px',
      },
      maxWidth: {
        mobile: '390px',
      },
      keyframes: {
        slideForward: {
          from: { opacity: '0', transform: 'translateX(32px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        slideBack: {
          from: { opacity: '0', transform: 'translateX(-32px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        wheelReveal: {
          from: { opacity: '0', transform: 'scale(0.72) rotate(-12deg)' },
          to:   { opacity: '1', transform: 'scale(1) rotate(0deg)' },
        },
        centerPop: {
          '0%':   { transform: 'scale(0.7)',   opacity: '0' },
          '70%':  { transform: 'scale(1.12)',  opacity: '1' },
          '100%': { transform: 'scale(1)',     opacity: '1' },
        },
        selPulse: {
          '0%':   { transform: 'scale(1)' },
          '45%':  { transform: 'scale(1.06)' },
          '100%': { transform: 'scale(1)' },
        },
        resultReveal: {
          from: { opacity: '0', transform: 'scale(0.92) translateY(24px)' },
          to:   { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        bookingSection: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        guestNumPop: {
          '0%':   { opacity: '0', transform: 'translateY(-10px) scale(0.85)' },
          '60%':  { transform: 'translateY(2px) scale(1.04)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        checkBounce: {
          '0%':   { transform: 'scale(0) rotate(-12deg)' },
          '60%':  { transform: 'scale(1.2) rotate(4deg)' },
          '100%': { transform: 'scale(1) rotate(0deg)' },
        },
        tooltipIn: {
          from: { opacity: '0', transform: 'translateY(8px) scale(0.97)' },
          to:   { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'slide-forward':   'slideForward 0.35s cubic-bezier(0.22,1,0.36,1) forwards',
        'slide-back':      'slideBack 0.35s cubic-bezier(0.22,1,0.36,1) forwards',
        'wheel-reveal':    'wheelReveal 0.75s cubic-bezier(0.34,1.4,0.64,1) forwards',
        'center-pop':      'centerPop 0.35s cubic-bezier(0.34,1.4,0.64,1) forwards',
        'sel-pulse':       'selPulse 0.32s ease-out',
        'result-reveal':   'resultReveal 0.55s cubic-bezier(0.34,1.2,0.64,1) forwards',
        'booking-section': 'bookingSection 0.42s cubic-bezier(0.22,1,0.36,1) both',
        'guest-num-pop':   'guestNumPop 0.32s cubic-bezier(0.34,1.4,0.64,1)',
        'check-bounce':    'checkBounce 0.32s cubic-bezier(0.34,1.4,0.64,1)',
        'tooltip-in':      'tooltipIn 0.28s cubic-bezier(0.34,1.4,0.64,1) forwards',
        'fade-up':         'fadeUp 0.38s ease forwards',
      },
    },
  },
  plugins: [],
}

export default config
