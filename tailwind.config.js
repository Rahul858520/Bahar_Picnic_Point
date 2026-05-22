/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nature: {
          forest: '#142d17',     // Ultra deep forest green
          emerald: '#1e4620',    // Medium dark nature green
          sage: '#3d633f',       // Sage green accent
          lightgreen: '#80ad7b', // Soft light nature green
          mint: '#e8f3e8',       // Cream green tint
          earth: '#5c3d24',      // Rich dark earth brown
          clay: '#8c6239',       // Clay brown
          sand: '#f7f5f0',       // Cream white / warm sand
          beige: '#e3dfd5',      // Warm light beige
          gold: '#cfa151',       // Premium gold accent
          orange: '#d97706',     // Sunset orange / amber-600
          sunlight: '#f59e0b',   // Warm sunlight yellow / amber-500
          dark: '#0a0d0a',       // Dark theme background
        }
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
        sora: ['Sora', 'sans-serif'],
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-medium': 'float 5s ease-in-out infinite',
        'float-fast': 'float 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(2deg)' },
        }
      }
    },
  },
  plugins: [],
}
