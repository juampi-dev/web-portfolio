import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0c0c0e',
          2: '#111114',
          3: '#18181c',
        },
        surface: '#1e1e24',
        border: {
          DEFAULT: 'rgba(255,255,255,0.07)',
          md: 'rgba(255,255,255,0.12)',
        },
        text: {
          primary: '#f0ede8',
          secondary: 'rgba(240,237,232,0.55)',
          muted: 'rgba(240,237,232,0.28)',
        },
        accent: {
          DEFAULT: '#c8a96e',
          dim: 'rgba(200,169,110,0.15)',
          glow: 'rgba(200,169,110,0.06)',
        },
      },
      fontFamily: {
        editorial: ['var(--font-instrument-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-syne)', 'sans-serif'],
        mono: ['var(--font-dm-mono)', 'monospace'],
      },
      maxWidth: {
        container: '1240px',
        'container-sm': '760px',
      },
      spacing: {
        'gap-xs': '0.5rem',
        'gap-sm': '1rem',
        'gap-md': '2rem',
        'gap-lg': '4rem',
        'gap-xl': '6rem',
        'gap-2xl': '10rem',
      },
      transitionTimingFunction: {
        'ease-out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'ease-inout-expo': 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      keyframes: {
        'pulse-dot': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
        'blink': {
          '50%': { borderColor: 'transparent' },
        },
        'scroll-drop': {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'top' },
          '50%': { transform: 'scaleY(1)', transformOrigin: 'top' },
          '51%': { transform: 'scaleY(1)', transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
        },
        'marquee': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
        'blink': 'blink 1.1s step-end infinite',
        'scroll-drop': 'scroll-drop 2s ease-in-out infinite',
        'marquee': 'marquee 20s linear infinite',
      },
    },
  },
  plugins: [],
}
export default config
