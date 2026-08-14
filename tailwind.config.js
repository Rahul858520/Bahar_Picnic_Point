/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        nature: {
          forest: "#064e3b", // Deep botanical emerald
          emerald: "#047857", // Vibrant jewel emerald
          sage: "#059669", // Vivid jade green
          lightgreen: "#10b981", // Bright leaf green
          mint: "#ecfdf5", // Crisp fresh mint tint
          earth: "#b45309", // Rich warm amber earth
          clay: "#a0522d", // Rich sienna clay
          sand: "#f4f8f5", // Crisp natural ivory sand
          beige: "#e2ece4", // Soft botanical sage beige
          gold: "#10b981", // Bright Leaf Green accent replacing gold/copper
          orange: "#059669", // Deep Jade/Sage Green
          sunlight: "#d1fae5", // Minty green glow for hovers
          dark: "#022c22", // Deep midnight forest
        },
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        outfit: ["Outfit", "sans-serif"],
        sora: ["Sora", "sans-serif"],
      },
      animation: {
        "float-slow": "float 8s ease-in-out infinite",
        "float-medium": "float 5s ease-in-out infinite",
        "float-fast": "float 3s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-15px) rotate(2deg)" },
        },
      },
    },
  },
  plugins: [],
};
