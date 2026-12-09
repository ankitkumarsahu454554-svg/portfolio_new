import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bright: {
          white: '#FFFFFF',
          warm: '#FFF9F5',
          cream: '#FFF2E8',
          red: '#F12D36',
          orange: '#FF6500',
          tangerine: '#FF8A00',
          yellow: '#FFD43B',
          peach: '#FFE1D2',
          coral: '#FF7669',
          charcoal: '#342923',
          grey: '#74645C',
          border: '#F0DFD3',
        },
        mc: {
          bg: 'var(--bg-primary)',
          secondary: 'var(--bg-secondary)',
          surface: 'var(--bg-surface)',
          elevated: 'var(--bg-cream)',
          glass: 'var(--bg-glass)',
          text: 'var(--text-primary)',
          'text-secondary': 'var(--text-secondary)',
          'text-muted': 'var(--text-muted)',
          'text-subtle': 'var(--text-subtle)',
          cyan: 'var(--accent-red)',
          amber: 'var(--accent-orange)',
          border: 'var(--border-subtle)',
          'border-medium': 'var(--border-medium)',
          'border-highlight': 'var(--border-highlight)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Impact', 'sans-serif'],
        heading: ['var(--font-space-grotesk)', 'sans-serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'spin-reverse': 'spinReverse 26s linear infinite',
        'float-slow': 'floatSlow 8s ease-in-out infinite',
        'pulse-subtle': 'pulse 3.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        marquee: 'marquee 32s linear infinite',
        'marquee-reverse': 'marqueeReverse 32s linear infinite',
      },
      keyframes: {
        spinReverse: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(4deg)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeReverse: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
      boxShadow: {
        'bright-sm': '0 8px 24px -8px rgba(52, 41, 35, 0.08)',
        'bright-md': '0 18px 42px -14px rgba(52, 41, 35, 0.12)',
        'glow-red': '0 16px 36px -8px rgba(241, 45, 54, 0.36)',
        'glow-orange': '0 16px 36px -8px rgba(255, 101, 0, 0.35)',
        'glow-yellow': '0 14px 32px -8px rgba(255, 212, 59, 0.45)',
      },
    },
  },
  plugins: [],
};

export default config;
