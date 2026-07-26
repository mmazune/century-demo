import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        century: {
          black: "var(--century-black)",
          ink: "var(--century-ink)",
          charcoal: "var(--century-charcoal)",
          panel: "var(--century-panel)",
          panelSoft: "var(--century-panel-soft)",
          red: "var(--century-red)",
          redDeep: "var(--century-red-deep)",
          redHot: "var(--century-red-hot)",
          yellow: "var(--century-yellow)",
          yellowDeep: "var(--century-yellow-deep)",
          text: "var(--century-text)",
          muted: "var(--century-muted)",
          dim: "var(--century-dim)",
        },
      },
      boxShadow: {
        glow: "var(--century-shadow-glow)",
        red: "var(--century-shadow-red)",
        yellow: "0 18px 40px rgba(252,210,58,0.18)",
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "ui-sans-serif", "system-ui"],
        body: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
      },
    },
  },
  plugins: [],
};

export default config;
