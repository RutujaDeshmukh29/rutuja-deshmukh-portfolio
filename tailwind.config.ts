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
        background: "#070711",
        surface: "#0C0B19",
        foreground: "#F5F4FA",
        "text-secondary": "#A5A2B5",
        violet: {
          electric: "#8957FF",
        },
        indigo: {
          soft: "#6555E8",
        },
        cyan: {
          highlight: "#39BDF8",
        },
        card: {
          DEFAULT: "#0C0B19",
          foreground: "#F5F4FA",
        },
        primary: {
          DEFAULT: "#8957FF",
          foreground: "#F5F4FA",
        },
        secondary: {
          DEFAULT: "#6555E8",
          foreground: "#F5F4FA",
        },
        muted: {
          DEFAULT: "#141229",
          foreground: "#A5A2B5",
        },
        accent: {
          DEFAULT: "#39BDF8",
          foreground: "#070711",
        },
        border: "rgba(150, 125, 255, 0.18)",
        input: "rgba(150, 125, 255, 0.16)",
        ring: "#8957FF",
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
