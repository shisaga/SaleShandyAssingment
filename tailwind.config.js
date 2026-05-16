/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: 'var(--clr-bg)',
          2: 'var(--clr-bg-2)',
          3: 'var(--clr-bg-3)',
        },
        surface: {
          DEFAULT: 'var(--clr-surface)',
          2: 'var(--clr-surface-2)',
          3: 'var(--clr-surface-3)',
        },
        accent: {
          DEFAULT: 'var(--clr-accent)',
          2: 'var(--clr-accent-2)',
          glow: 'var(--clr-accent-glow)',
        },
        border: {
          DEFAULT: 'var(--clr-border)',
          2: 'var(--clr-border-2)',
        },
        text: {
          DEFAULT: 'var(--clr-text)',
          2: 'var(--clr-text-2)',
          3: 'var(--clr-text-3)',
        },
      },
      fontFamily: {
        display: 'var(--font-display)',
        sans: 'var(--font-sans)',
      },
      spacing: {
        'sp-1': 'var(--sp-1)',
        'sp-2': 'var(--sp-2)',
        'sp-3': 'var(--sp-3)',
        'sp-4': 'var(--sp-4)',
        'sp-5': 'var(--sp-5)',
        'sp-6': 'var(--sp-6)',
        'sp-8': 'var(--sp-8)',
        'sp-10': 'var(--sp-10)',
        'sp-12': 'var(--sp-12)',
        'sp-16': 'var(--sp-16)',
        'sp-20': 'var(--sp-20)',
      },
      borderRadius: {
        'r-sm': 'var(--r-sm)',
        'r-md': 'var(--r-md)',
        'r-lg': 'var(--r-lg)',
        'r-xl': 'var(--r-xl)',
        'r-full': 'var(--r-full)',
      },
      fontSize: {
        'fs-xs': 'var(--fs-xs)',
        'fs-sm': 'var(--fs-sm)',
        'fs-base': 'var(--fs-base)',
        'fs-lg': 'var(--fs-lg)',
        'fs-xl': 'var(--fs-xl)',
        'fs-2xl': 'var(--fs-2xl)',
        'fs-3xl': 'var(--fs-3xl)',
        'fs-4xl': 'var(--fs-4xl)',
        'fs-5xl': 'var(--fs-5xl)',
      },
    },
  },
  plugins: [],
}
