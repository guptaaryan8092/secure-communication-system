/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Military dark theme palette
        'mil-black':   '#080d14',
        'mil-dark':    '#0a0f1a',
        'mil-surface': '#0f1923',
        'mil-card':    '#162030',
        'mil-border':  '#1e2d3d',
        'mil-green':   '#22c55e',
        'mil-green-dim': '#16a34a',
        'mil-green-glow': '#4ade80',
        'mil-amber':   '#f59e0b',
        'mil-red':     '#ef4444',
        'mil-blue':    '#3b82f6',
        'mil-text':    '#e2e8f0',
        'mil-muted':   '#64748b',
        'mil-subtle':  '#334155',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-green': 'pulse-green 2s ease-in-out infinite',
        'slide-in-right': 'slide-in-right 0.3s ease-out',
        'slide-in-left': 'slide-in-left 0.3s ease-out',
        'fade-in': 'fade-in 0.4s ease-out',
        'scanline': 'scanline 3s linear infinite',
        'blink': 'blink 1s step-end infinite',
      },
      keyframes: {
        'pulse-green': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(34,197,94,0)' },
          '50%': { boxShadow: '0 0 0 8px rgba(34,197,94,0.15)' },
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'slide-in-left': {
          '0%': { transform: 'translateX(-20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scanline': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        'blink': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
      backgroundImage: {
        'grid-pattern-h': 'linear-gradient(rgba(34,197,94,0.03) 1px, transparent 1px)',
        'grid-pattern-v': 'linear-gradient(90deg, rgba(34,197,94,0.03) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
    },
  },
  plugins: [],
}
