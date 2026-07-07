/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        dark: {
          bg: "#040b14",
          card: "#0a1422",
          border: "#1b2a3f",
          text: "#f3f7fb",
          muted: "#93a6bc",
        },
        brand: {
          primary: "#0ea5e9", // alpha blue
          secondary: "#14b8a6", // alpha teal
          accent: "#f43f5e", // alpha coral
          glow: "rgba(14, 165, 233, 0.2)",
        },
        indigo: {
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          650: "#0369a1",
        },
        purple: {
          400: "#2dd4bf",
          500: "#14b8a6",
        },
        pink: {
          300: "#fda4af",
          400: "#fb7185",
          500: "#f43f5e",
          600: "#e11d48",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Outfit", "sans-serif"],
      },
      animation: {
        'infinite-scroll': 'infiniteScroll 30s linear infinite',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'pulse-subtle': 'pulseSubtle 2s infinite ease-in-out',
        'glow-pulse': 'glowPulse 3s infinite ease-in-out',
      },
      keyframes: {
        infiniteScroll: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        glowPulse: {
          '0%, 100%': { filter: 'drop-shadow(0 0 5px rgba(14, 165, 233, 0.35))' },
          '50%': { filter: 'drop-shadow(0 0 15px rgba(14, 165, 233, 0.65))' },
        }
      }
    },
  },
  plugins: [],
}
