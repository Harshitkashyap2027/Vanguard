import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#0B0E14",
        "obsidian-light": "#131822",
        "obsidian-mid": "#1A2235",
        cyan: {
          electric: "#00E5FF",
          muted: "#00B8CC",
          dim: "#004D5C",
        },
        crimson: {
          vivid: "#FF3366",
          dark: "#CC1144",
          dim: "#4D0022",
        },
        amber: {
          warning: "#FFAB00",
          dim: "#4D3300",
        },
        teal: {
          muted: "#00BFA5",
        },
        "glass-border": "rgba(0, 229, 255, 0.15)",
        "glass-bg": "rgba(19, 24, 34, 0.7)",
      },
      fontFamily: {
        mono: ["'Fira Code'", "'JetBrains Mono'", "monospace"],
        sans: ["Inter", "Geist", "sans-serif"],
      },
      backdropBlur: {
        glass: "12px",
      },
      boxShadow: {
        "glow-cyan": "0 0 20px rgba(0, 229, 255, 0.3)",
        "glow-crimson": "0 0 20px rgba(255, 51, 102, 0.3)",
        "glow-amber": "0 0 20px rgba(255, 171, 0, 0.3)",
        "glow-sm-cyan": "0 0 10px rgba(0, 229, 255, 0.2)",
        glass: "0 4px 30px rgba(0, 0, 0, 0.4)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "pulse-fast": "pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "scan-line": "scan 2s linear infinite",
        "float": "float 6s ease-in-out infinite",
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 10px rgba(0, 229, 255, 0.3)" },
          "50%": { boxShadow: "0 0 30px rgba(0, 229, 255, 0.7)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
