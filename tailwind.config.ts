import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // DPDP palette — mirrored exactly.
        canvas: "#fafaf7",
        ink: "#0a0a0a",
        ink2: "#4a4a4a",
        ink3: "#6b6b6b",
        ink4: "#888888",
        line: "#e6e6e0",
        line2: "#eee7d6",
        cream: "#f5f5ed",
        cream2: "#f1efe8",

        // Accent (pink), light/dark variants.
        accent: "#ec4899",
        accentDark: "#db2777",
        accentLight: "#fce7f3",
        accentBg: "#fff0f5",

        // Status colours kept restrained, harmonising with the pink accent.
        statusLive: "#15803d",
        statusLiveBg: "#dcfce7",
        statusLiveBorder: "#bbf7d0",
        statusDeferred: "#a16207",
        statusDeferredBg: "#fef9c3",
        statusDeferredBorder: "#fde68a",
        statusPartial: "#0369a1",
        statusPartialBg: "#dbeafe",
        statusPartialBorder: "#bfdbfe",

        diff: {
          delBg: "#FBEAEA",
          delText: "#7A1F1F",
          addBg: "#E8F1E5",
          addText: "#23522F",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "\"Segoe UI\"",
          "Inter",
          "Roboto",
          "\"Helvetica Neue\"",
          "Arial",
          "sans-serif",
        ],
      },
      borderRadius: {
        card: "16px",
        hero: "20px",
        chip: "999px",
      },
      maxWidth: {
        shell: "1080px",
        prose: "62ch",
      },
      letterSpacing: {
        eyebrow: "0.14em",
        tight: "-0.01em",
      },
      boxShadow: {
        hero: "0 1px 2px rgba(0,0,0,.04), 0 8px 30px rgba(10,10,10,.06)",
        panel: "0 1px 2px rgba(0,0,0,.04), 0 6px 24px rgba(10,10,10,.05)",
        cta: "0 4px 14px rgba(236,72,153,.32)",
        card: "0 4px 18px rgba(10,10,10,.08)",
      },
    },
  },
  plugins: [],
};

export default config;
