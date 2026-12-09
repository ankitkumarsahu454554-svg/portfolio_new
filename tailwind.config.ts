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
        neural: {
          bg: '#05070A',
          surface: '#0B0F14',
          elevated: '#10161E',
          cyan: '#22D3EE',
          lime: '#A3E635',
          violet: '#8B5CF6',
          text: '#F5F7FA',
          muted: '#9AA4B2',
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
        heading: ['var(--font-space-grotesk)', 'sans-serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      animation: {
        'spin-slow': 'spin 18s linear infinite',
        'pulse-subtle': 'pulse 3.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        marquee: 'marquee 34s linear infinite',
        'marquee-reverse': 'marqueeReverse 34s linear infinite',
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
        'glow-cyan': '0 0 32px -4px rgba(34, 211, 238, 0.3)',
        'glow-lime': '0 0 32px -4px rgba(163, 230, 53, 0.25)',
        'glow-violet': '0 0 40px -8px rgba(139, 92, 246, 0.25)',
      },
    },
  },
  plugins: [],
};

export default config;
