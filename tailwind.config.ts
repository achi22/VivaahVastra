import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        maroon: {
          50: "#fdf2f4",
          100: "#fce7eb",
          200: "#f9d0d9",
          300: "#f4a9ba",
          400: "#ec7896",
          500: "#e04d75",
          600: "#cc2d5e",
          700: "#ab1f4c",
          800: "#8b1d42",
          900: "#800020",
          950: "#4a0011",
        },
        gold: {
          50: "#fefce8",
          100: "#fef9c3",
          200: "#fef08a",
          300: "#fde047",
          400: "#facc15",
          500: "#D4AF37",
          600: "#C5A028",
          700: "#A38520",
          800: "#866C1A",
          900: "#6B5615",
          950: "#3D310C",
        },
        saffron: {
          50: "#fff8ed",
          100: "#fff0d4",
          200: "#ffdda8",
          300: "#ffc470",
          400: "#FF9933",
          500: "#fe8316",
          600: "#ef670c",
          700: "#c64e0c",
          800: "#9d3e12",
          900: "#7e3512",
          950: "#441907",
        },
        peacock: {
          50: "#effbfc",
          100: "#d6f4f7",
          200: "#b2e8ef",
          300: "#7dd6e3",
          400: "#008080",
          500: "#006D6F",
          600: "#005A5C",
          700: "#094B50",
          800: "#0E3D43",
          900: "#103439",
          950: "#041E24",
        },
      },
      fontFamily: {
        heading: ["Georgia", "Cambria", "serif"],
        body: ["system-ui", "-apple-system", "sans-serif"],
      },
      backgroundImage: {
        "mandala-pattern": "url('/patterns/mandala.svg')",
        "paisley-pattern": "url('/patterns/paisley.svg')",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 2s infinite",
        "shimmer": "shimmer 2s linear infinite",
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
