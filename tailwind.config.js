/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0B1220",
        panel: "#121B2E",
        panel2: "#0E1626",
        ink: "#E7ECF3",
        muted: "#8593AB",
        line: "#24314A",
        copper: "#E8935B",
        copperdim: "#B9713F",
        teal: "#4FD1C5",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        grid:
          "linear-gradient(to right, #1B2740 1px, transparent 1px), linear-gradient(to bottom, #1B2740 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: 1 },
          "50%, 100%": { opacity: 0 },
        },
        pulse2: {
          "0%, 100%": { opacity: 0.4 },
          "50%": { opacity: 1 },
        },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        pulse2: "pulse2 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
