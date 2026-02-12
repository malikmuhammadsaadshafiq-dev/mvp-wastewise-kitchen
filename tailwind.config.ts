import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'sans-serif'],
      },
      colors: {
        emerald: {
          950: '#022c22',
          400: '#34d399',
          500: '#10b981',
        },
        cyan: {
          950: '#083344',
          400: '#22d3ee',
          500: '#06b6d4',
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'drift': 'drift 15s ease-in-out infinite alternate',
        'shimmer': 'shimmer 1.5s infinite',
        'slide-in': 'slideIn 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
    },
  },
  plugins: [],
}
export default config