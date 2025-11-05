/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Spotify-inspired color palette
        spotify: {
          green: '#1db954',
          'green-dark': '#1ed760',
          'green-light': '#1ed760',
          black: '#191414',
          'dark-gray': '#121212',
          'medium-gray': '#181818',
          'light-gray': '#282828',
          'lighter-gray': '#3e3e3e',
          'text-gray': '#b3b3b3',
          'text-light': '#ffffff',
        },
      },
      fontFamily: {
        'spotify': ['Circular', 'Helvetica', 'Arial', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}


