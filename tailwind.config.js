/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00d9ff', // Cian brillante
          dark: '#00a8cc',
        },
        secondary: {
          DEFAULT: '#8b5cf6', // Morado
          dark: '#7c3aed',
        },
        background: {
          teal: '#1a8b9d',
          blue: '#1e3a5f',
          purple: '#2d1b4e',
          dark: '#0a0e1a',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-main': 'linear-gradient(135deg, #1a8b9d 0%, #1e3a5f 50%, #2d1b4e 100%)',
      },
    },
  },
  plugins: [],
}
