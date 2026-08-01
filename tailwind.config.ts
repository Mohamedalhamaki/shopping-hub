import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#23201B",
        inksoft: "#4A453C",
        taupe: "#8C8577",
        bg: "#F2EDE4",
        card: "#FBF8F2",
        line: "#E1D9C8",
        pine: "#3D4F3E",
        pinedark: "#2A3730",
        pinetint: "#E4EBE1",
        brass: "#B5793B",
        brassdark: "#8C5D28",
        brasstint: "#F3E4CE"
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        num: ["var(--font-num)"]
      }
    }
  },
  plugins: []
};

export default config;
