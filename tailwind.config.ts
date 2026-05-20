import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Automotive graphite scale — Porsche / Audi inspired
        ink: {
          950: '#070708',
          900: '#0a0a0b',
          800: '#101013',
          700: '#16161a',
          600: '#1d1d22',
          500: '#2a2a2f',
          400: '#3f3f45',
          300: '#6b6b72',
          200: '#a5a5ab',
          100: '#f5f5f7',
        },
        signal: {
          900: '#2a0a0c',
          700: '#9a181c',
          600: '#b8181d',
          500: '#dc2626',
          400: '#ef4444',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      letterSpacing: {
        'tightest': '-0.04em',
        'tighter': '-0.025em',
        'micro': '0.18em',
      },
      animation: {
        'marquee': 'marquee 40s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      backgroundImage: {
        'grid-faint': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' fill='none'%3E%3Cpath d='M0 .5H40M.5 0V40' stroke='%23ffffff' stroke-opacity='0.025'/%3E%3C/svg%3E\")",
        'radial-spot': 'radial-gradient(circle at 50% 0%, rgba(220,38,38,0.08), transparent 60%)',
      },
    },
  },
  plugins: [],
};

export default config;
