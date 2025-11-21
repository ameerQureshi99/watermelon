/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'watermelon-green': '#34A853',
        'watermelon-light-green': '#A8E063',
        'watermelon-pink': '#FF6B6B',
        'watermelon-dark-pink': '#EE3A57',
        'seed': '#202020',
      },
      fontFamily: {
        sans: ['"Poppins"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
