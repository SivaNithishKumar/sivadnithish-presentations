import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './presentations/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Dark Cinematic + JMI Brand Coral
        background: '#000000',
        surface: '#0A0A0A',
        border: '#1F1F1F',
        accent: '#FB654D',
        'accent-glow': 'rgba(251, 101, 77, 0.3)',
        'warm-bg': '#1A0A08',
        'highlight-bg': '#190A08',
        text: {
          DEFAULT: '#F0F0F0',
          sub: '#999999',
          muted: '#666666',
        },
      },
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'drift-up': 'drift-up 120s linear infinite',
        'grain': 'grain 8s steps(10) infinite',
        'sweep': 'sweep 15s ease-in-out infinite',
      },
      keyframes: {
        'drift-up': {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-60px)' },
        },
        'grain': {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-5%, -10%)' },
          '30%': { transform: 'translate(3%, -15%)' },
          '50%': { transform: 'translate(12%, 9%)' },
          '70%': { transform: 'translate(-9%, 4%)' },
          '90%': { transform: 'translate(-1%, -7%)' },
        },
        'sweep': {
          '0%, 100%': { opacity: '0', transform: 'translateX(-100%)' },
          '50%': { opacity: '1', transform: 'translateX(100%)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
