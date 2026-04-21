/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        emerald: '#00d992',
        abyss: '#050507',
        carbon: '#101010',
        charcoal: '#3d3a39',
        snow: '#f2f2f2',
        slate: '#8b949e',
      },
    },
  },
  plugins: [],
}