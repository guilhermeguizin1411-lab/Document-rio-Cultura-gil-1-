import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050507",
        surface: "#0C1017",
        agil: { DEFAULT: "#1D63DC", from: "#2563EB", to: "#0EA5E9" },
        fg: "#F8FAFC",
        muted: "#94A3B8",
        line: "rgba(148, 163, 184, 0.16)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
