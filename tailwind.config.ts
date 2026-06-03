import type { Config } from "tailwindcss";

const rgb = (v: string) => `rgb(var(${v}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: rgb("--bg-0"),
        fg: rgb("--fg"),
        muted: rgb("--muted"),
        pop: rgb("--pop"),
        ink: {
          0: rgb("--bg-0"),
          1: rgb("--bg-1"),
          2: rgb("--bg-2"),
          3: rgb("--bg-3"),
          4: rgb("--bg-4"),
          5: rgb("--bg-5"),
        },
        accent: {
          DEFAULT: rgb("--accent"),
          soft: rgb("--accent-soft"),
          glow: rgb("--accent-glow"),
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-serif", "Georgia", "serif"],
        mono: ["ui-monospace", "SFMono-Regular", "monospace"],
      },
      maxWidth: {
        container: "72rem",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out both",
        shimmer: "shimmer 2.6s linear infinite",
        "name-shimmer": "nameShimmer 6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        nameShimmer: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
