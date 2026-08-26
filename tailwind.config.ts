import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Editorial paper base + structural color fields
        paper: "#F3EFE7",
        "paper-deep": "#EAE4D6",
        ink: "#191713",
        cobalt: "#2036C8",
        gold: "#E3AD36",
        olive: "#505832",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      fontSize: {
        // Massive statement type (hero, contact). Cap tuned so the longest
        // masked hero line ("Intelligent systems,") fits the 76rem content
        // box on one physical line — no wrapping inside the reveal masks.
        "display-xl": [
          "clamp(3rem, 8vw, 6.5rem)",
          { lineHeight: "0.98", letterSpacing: "-0.03em", fontWeight: "700" },
        ],
        // Project names / big pull statements
        "display-lg": [
          "clamp(2.5rem, 6vw, 5rem)",
          { lineHeight: "1", letterSpacing: "-0.025em", fontWeight: "700" },
        ],
        // Section headings
        hsec: [
          "clamp(2rem, 4.5vw, 3.5rem)",
          { lineHeight: "1.05", letterSpacing: "-0.02em", fontWeight: "700" },
        ],
        // Large lede paragraphs
        lead: [
          "clamp(1.25rem, 2.2vw, 1.75rem)",
          { lineHeight: "1.35", letterSpacing: "-0.01em" },
        ],
        // Body copy
        body: ["1rem", { lineHeight: "1.65" }],
        "body-lg": ["1.125rem", { lineHeight: "1.6" }],
        // Small mono labels / technical metadata
        meta: ["0.8rem", { lineHeight: "1.5", letterSpacing: "0.05em" }],
        // Oversized stage word (Process)
        mega: [
          "clamp(3.5rem, 11vw, 9rem)",
          { lineHeight: "0.95", letterSpacing: "-0.03em", fontWeight: "700" },
        ],
        // Featured group items (Skills) / contact email line
        feature: [
          "clamp(1.5rem, 3vw, 2.25rem)",
          { lineHeight: "1.3", letterSpacing: "-0.01em", fontWeight: "500" },
        ],
      },
      maxWidth: {
        page: "76rem", // 1216px — wider canvas for the editorial layout
      },
    },
  },
  plugins: [],
};
export default config;
