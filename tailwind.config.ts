import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#F7F9FC",
        surface: "#FFFFFF",
        ink: "#0E1320",
        graphite: "#2A3140",
        gray: "#8A93A6",
        slate: "#5A6478",
        primary: "#14181F",
        signal: "#FF6A3D",
        hairline: "#E2E8F2",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        "2xl": "1.25rem",
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(14, 19, 32, 0.12)",
        glow: "0 0 0 1px rgba(14,19,32,0.12), 0 20px 50px -20px rgba(14,19,32,0.30)",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(2000%)", opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.8)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        sheen: {
          "0%": { transform: "translateX(-150%) skewX(-20deg)" },
          "100%": { transform: "translateX(250%) skewX(-20deg)" },
        },
      },
      animation: {
        scan: "scan 6s linear infinite",
        float: "float 6s ease-in-out infinite",
        pulseDot: "pulseDot 1.6s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
        sheen: "sheen 1.2s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
