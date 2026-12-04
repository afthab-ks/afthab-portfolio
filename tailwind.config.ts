import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'var(--bg)',
        surface: 'var(--surface)',
        raised: 'var(--raised)',
        paper: 'var(--text)',
        muted: 'var(--muted)',
        faint: 'var(--faint)',
        line: 'var(--line)',
        'line-strong': 'var(--line-strong)',
        accent: 'var(--accent)',
        'accent-strong': 'var(--accent-strong)',
        'on-accent': 'var(--on-accent)',
      },
      fontFamily: {
        sans: ['Instrument Sans Variable', 'Instrument Sans', 'system-ui', 'sans-serif'],
        display: ['Newsreader Variable', 'Newsreader', 'Georgia', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      maxWidth: {
        content: '78rem',
      },
      letterSpacing: {
        stamp: '0.14em',
      },
      boxShadow: {
        lift: '0 24px 80px -36px rgb(0 0 0 / 0.55)',
      },
      keyframes: {
        'stamp-in': {
          '0%': { opacity: '0', transform: 'scale(0.94) rotate(-4deg)' },
          '100%': { opacity: '1', transform: 'scale(1) rotate(-2deg)' },
        },
        'soft-pulse': {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'stamp-in': 'stamp-in 420ms cubic-bezier(0.2, 0.7, 0.2, 1) both',
        'soft-pulse': 'soft-pulse 2.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
