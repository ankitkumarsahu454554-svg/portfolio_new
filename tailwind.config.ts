import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        future: {
          bg: '#030405',
          secondary: '#080B10',
          elevated: '#0D1118',
          text: '#F5F7FA',
          muted: '#9AA5B5',
          cyan: '#38D9FF',
          lime: '#C7FF55',
        },
        mc: {
          bg: 'var(--bg-primary)',
          secondary: 'var(--bg-secondary)',
          surface: 'var(--bg-surface)',
          elevated: 'var(--bg-surface-elevated)',
          glass: 'var(--bg-glass)',
          text: 'var(--text-primary)',
          'text-secondary': 'var(--text-secondary)',
          'text-muted': 'var(--text-muted)',
          'text-subtle': 'var(--text-subtle)',
          cyan: 'var(--accent-cyan)',
          lime: 'var(--accent-lime)',
          amber: 'var(--accent-lime)',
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
        'spin-slow': 'spin 24s linear infinite',
        'pulse-subtle': 'pulse 3.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        marquee: 'marquee 36s linear infinite',
        'marquee-reverse': 'marqueeReverse 36s linear infinite',
      },
      keyframes: {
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
        'glow-cyan': '0 0 32px -4px rgba(56, 217, 255, 0.28)',
        'glow-lime': '0 0 32px -4px rgba(199, 255, 85, 0.22)',
      },
    },
  },
  plugins: [],
};

export default config;
