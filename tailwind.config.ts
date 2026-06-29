import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#080312",
        midnight: "#120822",
        panel: "#1B1038",
        violet: "#8B5CF6",
        orchid: "#C084FC",
        mist: "#B9B3C9",
        ice: "#E9D5FF",
        cyan: "#38BDF8",
        mint: "#34D399",
        rose: "#FB7185"
      },
      fontFamily: {
        display: ["Space Grotesk", "Inter", "ui-sans-serif", "system-ui"],
        body: ["Poppins", "Inter", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        glow: "0 0 42px rgba(139, 92, 246, 0.24)",
        soft: "0 24px 80px rgba(0, 0, 0, 0.35)"
      },
      backgroundImage: {
        "radial-grid": "radial-gradient(circle at 1px 1px, rgba(255,255,255,.08) 1px, transparent 0)"
      }
    }
  },
  plugins: []
};

export default config;
