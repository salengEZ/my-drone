import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // MY DRONE brand palette — Minimalist Precision Hybrid (Slate & Amber)
        charcoal: { DEFAULT: '#1E293B', deep: '#0F172A' }, // Primary
        accent: { DEFAULT: '#EA580C', dark: '#C2410C', soft: '#FFF7ED' }, // Warm Amber (CTA)
        silver: '#94A3B8', // Cool Silver
        offwhite: '#F8FAFC', // Background
        muted: '#64748B', // Slate Gray (body text)
        line: '#E2E8F0',
      },
      fontFamily: {
        // Inter renders Latin glyphs; Thai glyphs fall through to Prompt
        sans: ['var(--font-inter)', 'var(--font-prompt)', 'system-ui', 'sans-serif'],
        prompt: ['var(--font-prompt)', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,23,42,0.04), 0 8px 24px -12px rgba(15,23,42,0.12)',
        'card-hover': '0 2px 4px rgba(15,23,42,0.06), 0 24px 40px -18px rgba(15,23,42,0.25)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 7s ease-in-out 1.2s infinite',
        'spin-fast': 'spin 0.5s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
