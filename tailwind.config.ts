import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#f5f8f1",
          100: "#e6eedf",
          200: "#cddcbc",
          300: "#adc291",
          400: "#8aa464",
          500: "#6d8445",
          600: "#556938",
          700: "#44542f",
          800: "#384428",
          900: "#313924"
        },
        clay: "#b66a44",
        cream: "#f6f1e8",
        ink: "#1d211b"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(29, 33, 27, 0.12)"
      },
      backgroundImage: {
        "alpine-glow":
          "radial-gradient(circle at top, rgba(173,194,145,0.22), transparent 34%), radial-gradient(circle at bottom right, rgba(182,106,68,0.16), transparent 28%)"
      },
      fontFamily: {
        display: ["var(--font-display)"],
        sans: ["var(--font-sans)"]
      }
    }
  },
  plugins: []
};

export default config;
