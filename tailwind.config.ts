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
        future: {
          ivory: '#FFF8EC',
          white: '#FFFFFF',
          orange: '#FF642D',
          yellow: '#FFB800',
          lemon: '#FFE15A',
          coral: '#F36C55',
          peach: '#FFE1C6',
          butter: '#FFF0B3',
          brown: '#35261F',
          muted: '#69554C',
          border: '#E9DCCF',
          green: '#1E8E5A',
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
          cyan: 'var(--accent-orange)',
          amber: 'var(--accent-yellow)',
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
        'spin-slow': 'spin 22s linear infinite',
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
        'warm-sm': '0 6px 20px -6px rgba(53, 38, 31, 0.08)',
        'warm-md': '0 16px 40px -14px rgba(53, 38, 31, 0.12)',
        'warm-lg': '0 24px 60px -18px rgba(255, 100, 45, 0.18)',
        'glow-orange': '0 14px 34px -8px rgba(255, 100, 45, 0.38)',
        'glow-yellow': '0 14px 34px -8px rgba(255, 184, 0, 0.35)',
      },
    },
  },
  plugins: [],
};

export default config;
