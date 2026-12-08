import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        background: "#050608",
        surface: "#0B0E14",
        foreground: "#F8FAFC",
        "text-secondary": "#94A3B8",
        card: {
          DEFAULT: "#0B0E14",
          foreground: "#F8FAFC",
        },
        primary: {
          DEFAULT: "#38BDF8",
          foreground: "#050608",
        },
        secondary: {
          DEFAULT: "#CBD5E1",
          foreground: "#050608",
        },
        muted: {
          DEFAULT: "#111622",
          foreground: "#94A3B8",
        },
        accent: {
          DEFAULT: "#0EA5E9",
          foreground: "#F8FAFC",
        },
        border: "rgba(203, 213, 225, 0.15)",
        input: "rgba(203, 213, 225, 0.14)",
        ring: "#38BDF8",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        pulse_glow: {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.85" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulse_glow: "pulse_glow 3.5s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
