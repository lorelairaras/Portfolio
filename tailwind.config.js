/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pink: {
          300: "#ff66b3",
          400: "#ff3399",
          500: "#ff007f",
          600: "#d9006c",
          700: "#b00055",
        },
        gothic: {
          dark: "#09090d",
          soft: "#111117",
          mid: "#1b1b22",
          card: "#14141b",
        },
      },
      fontFamily: {
        gothic: ['"UnifrakturCook"', "cursive"],
        sans: ["Inter", "sans-serif"],
        display: ['"Pathway Gothic One"', "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 30px rgba(255, 0, 127, 0.18)",
        softpink: "0 10px 30px rgba(255, 0, 127, 0.12)",
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        twinkle: "twinkle 4s ease-in-out infinite",
        fadeUp: "fadeUp 0.9s ease forwards",
        pulseGlow: "pulseGlow 3s ease-in-out infinite",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.25", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.35)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseGlow: {
          "0%,100%": {
            boxShadow: "0 0 0 rgba(255,0,127,0.0), 0 0 24px rgba(255,0,127,0.08)",
          },
          "50%": {
            boxShadow: "0 0 0 rgba(255,0,127,0.0), 0 0 42px rgba(255,0,127,0.22)",
          },
        },
      },
    },
  },
  plugins: [],
};
