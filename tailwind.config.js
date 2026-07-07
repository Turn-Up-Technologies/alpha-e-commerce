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
          bg: "#030303",
          card: "#09090b",
          border: "#18181b",
          text: "#f4f4f5",
          muted: "#a1a1aa",
        },
        brand: {
          primary: "#6366f1", // indigo
          secondary: "#a855f7", // purple
          accent: "#ec4899", // pink
          glow: "rgba(99, 102, 241, 0.15)",
        }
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
          '0%, 100%': { filter: 'drop-shadow(0 0 5px rgba(99, 102, 241, 0.3))' },
          '50%': { filter: 'drop-shadow(0 0 15px rgba(99, 102, 241, 0.6))' },
        }
      }
    },
  },
  plugins: [],
}
