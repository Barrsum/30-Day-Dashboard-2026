/** @type {import('tailwindcss').Config} */
export default {
  content:["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        radium: '#ccff00', // Brutalist Neon Green
        obsidian: '#050505',
        surface: '#111111'
      },
      fontFamily: {
        display:['"Bricolage Grotesque"', 'sans-serif'],
        mono:['"JetBrains Mono"', 'monospace'],
      }
    },
  },
  plugins:[],
}