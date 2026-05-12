/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'main-bg': '#0F172A',
        'secondary': '#1E293B',
        'tertiary': '#312E81',
        'accent': '#38BDF8',
        'accent-secondary': '#06B6D4',
        'text-color': '#FFFFFF',
      },
      backgroundImage: {
        'premium-gradient': 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #312E81 100%)',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(56, 189, 248, 0.3)',
        'glow-purple': '0 0 20px rgba(49, 46, 129, 0.3)',
        'glow-soft': '0 0 30px rgba(56, 189, 248, 0.2), 0 0 60px rgba(49, 46, 129, 0.1)',
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
}