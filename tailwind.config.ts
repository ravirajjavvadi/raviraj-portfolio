import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#050505',
          secondary: '#0B0B0D',
          card: '#111113',
          elevated: '#18181B',
        },
        ember: {
          DEFAULT: '#FF6B00',
          light: '#FF8A33',
          dim: '#C25100',
        },
        gold: {
          DEFAULT: '#FBBF24',
          light: '#FCD34D',
          dim: '#D97706',
        },
        // Legacy semantic aliases mapped cleanly to Solar Ember palette
        neon: {
          cyan: '#FF6B00',
          purple: '#FBBF24',
          pink: '#FB7185',
          green: '#10B981',
        },
        text: {
          primary: '#F8FAFC',
          secondary: '#A1A1AA',
          muted: '#71717A',
        },
      },
      fontFamily: {
        grotesk: ['var(--font-grotesk)', 'sans-serif'],
        inter: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'neon-gradient': 'linear-gradient(135deg, #FF6B00, #FBBF24, #F97316)',
        'ember-gradient': 'linear-gradient(135deg, #FF6B00 0%, #FBBF24 100%)',
        'cyber-grid':
          'linear-gradient(rgba(255,107,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,0,0.04) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-sm': '28px 28px',
        'grid-md': '56px 56px',
      },
      animation: {
        'glow-pulse': 'glowPulse 2.8s ease-in-out infinite',
        float: 'float 7s ease-in-out infinite',
        shimmer: 'shimmer 2.8s linear infinite',
        'gradient-shift': 'gradientShift 6s ease infinite',
        'spin-slow': 'spin 16s linear infinite',
        'marquee-slow': 'marquee 28s linear infinite',
        'pulse-ring': 'pulseRing 2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 24px rgba(255,107,0,0.22)' },
          '50%': { boxShadow: '0 0 42px rgba(255,107,0,0.48), 0 0 80px rgba(251,191,36,0.16)' },
        },
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0px, 0)' },
          '50%': { transform: 'translate3d(0, -14px, 0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        marquee: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.8' },
          '100%': { transform: 'scale(1.8)', opacity: '0' },
        },
      },
      boxShadow: {
        'neon-cyan': '0 0 24px rgba(255,107,0,0.28), 0 0 60px rgba(255,107,0,0.09)',
        'neon-purple': '0 0 24px rgba(251,191,36,0.25), 0 0 60px rgba(251,191,36,0.08)',
        'neon-pink': '0 0 24px rgba(251,113,133,0.25)',
        'neon-strong': '0 0 36px rgba(255,107,0,0.42), 0 0 90px rgba(251,191,36,0.14)',
        ember: '0 8px 32px rgba(255,107,0,0.28)',
        glass: '0 12px 40px rgba(0,0,0,0.55)',
        'card-hover': '0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,107,0,0.28)',
      },
      backdropBlur: {
        xs: '2px',
        '2xl': '40px',
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}

export default config
