import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#4f8ef7",
          dark: "#2563eb",
          light: "#93c5fd",
        },
        secondary: {
          DEFAULT: "#8b5cf6",
          dark: "#6d28d9",
          light: "#c4b5fd",
        },
        accent: {
          DEFAULT: "#06b6d4",
          dark: "#0891b2",
          light: "#67e8f9",
        },
        neon: {
          blue: "#00d4ff",
          purple: "#bf00ff",
          cyan: "#00ffcc",
          pink: "#ff006e",
        },
        glass: {
          DEFAULT: "rgba(255, 255, 255, 0.05)",
          border: "rgba(255, 255, 255, 0.1)",
        },
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        space: ["Space Grotesk", "sans-serif"],
        orbitron: ["Orbitron", "monospace"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "rotate-slow": "rotate-slow 20s linear infinite",
        "spin-slow": "spin 8s linear infinite",
        orbit: "orbit 10s linear infinite",
        shimmer: "shimmer 2s infinite linear",
        hologram: "hologram 3s ease-in-out infinite",
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.6s ease-out",
        "slide-in-right": "slideInRight 0.6s ease-out",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(79, 142, 247, 0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(79, 142, 247, 0.8)" },
        },
        "rotate-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        orbit: {
          from: { transform: "rotate(0deg) translateX(120px) rotate(0deg)" },
          to: { transform: "rotate(360deg) translateX(120px) rotate(-360deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        hologram: {
          "0%, 100%": { boxShadow: "0 0 15px rgba(6, 182, 212, 0.3)" },
          "50%": { boxShadow: "0 0 30px rgba(6, 182, 212, 0.6)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(30px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideInRight: {
          "0%": { transform: "translateX(30px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "gradient-primary": "linear-gradient(135deg, #4f8ef7 0%, #8b5cf6 50%, #06b6d4 100%)",
        "gradient-dark": "linear-gradient(180deg, #060612 0%, #0d0d2b 100%)",
        "mesh-gradient": "radial-gradient(at 40% 20%, #4f8ef720 0px, transparent 50%), radial-gradient(at 80% 0%, #8b5cf720 0px, transparent 50%), radial-gradient(at 0% 50%, #06b6d420 0px, transparent 50%)",
      },
      boxShadow: {
        glow: "0 0 30px rgba(79, 142, 247, 0.3)",
        "glow-purple": "0 0 30px rgba(139, 92, 246, 0.3)",
        "glow-cyan": "0 0 30px rgba(6, 182, 212, 0.3)",
        "glow-lg": "0 0 60px rgba(79, 142, 247, 0.4)",
        glass: "0 8px 32px rgba(0, 0, 0, 0.3)",
        card: "0 20px 60px rgba(0, 0, 0, 0.4)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      screens: {
        xs: "475px",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
