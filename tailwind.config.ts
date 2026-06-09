import type { Config } from "tailwindcss";

/**
 * Sweety & Shyam — Royal Marwari Wedding
 * Palette drawn from the couple's real Sabyasachi-style invitation:
 * ivory & pearl grounds, champagne-gold foil, warm amber glow,
 * subtle maroon ink, peacock-teal accent (the jharokha jali).
 */
const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: "#F7EFDF",
          50: "#FDFAF3",
          100: "#FBF5E9",
          200: "#F7EFDF",
          300: "#F0E4CC",
          400: "#E7D6B4",
        },
        pearl: "#FCF8F0",
        champagne: {
          DEFAULT: "#C9A24B",
          light: "#E6CF94",
          soft: "#D8BC78",
          deep: "#A67C2E",
        },
        gold: {
          DEFAULT: "#C9A24B",
          50: "#FBF3DD",
          100: "#F3E2B0",
          200: "#E6CF94",
          300: "#D8BC78",
          400: "#C9A24B",
          500: "#B68C36",
          600: "#A67C2E",
          700: "#8A6322",
        },
        amber: {
          DEFAULT: "#D98A3D",
          glow: "#E9A85A",
          soft: "#EAC18A",
        },
        maroon: {
          DEFAULT: "#6E241D",
          soft: "#8A352B",
          deep: "#4A1411",
          ink: "#5A1C16",
        },
        peacock: {
          DEFAULT: "#1C5C58",
          deep: "#0F3F3C",
          light: "#2E7C76",
        },
        ink: {
          DEFAULT: "#3A2A1C",
          soft: "#6E5A45",
          faint: "#9A876E",
        },
        night: {
          DEFAULT: "#2A120F",
          deep: "#1A0907",
        },
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Cormorant Garamond", "serif"],
        serif: ["var(--font-marcellus)", "Marcellus", "serif"],
        body: ["var(--font-jost)", "Jost", "system-ui", "sans-serif"],
        script: ["var(--font-pinyon)", "Pinyon Script", "cursive"],
        deva: ["var(--font-tiro)", "Tiro Devanagari Hindi", "serif"],
      },
      letterSpacing: {
        luxe: "0.32em",
        wide2: "0.18em",
      },
      maxWidth: {
        readable: "62ch",
      },
      boxShadow: {
        gold: "0 24px 60px -28px rgba(166, 124, 46, 0.45)",
        card: "0 40px 120px -40px rgba(74, 20, 17, 0.35)",
        seal: "0 0 0 1px rgba(201,162,75,0.5), 0 18px 50px -18px rgba(166,124,46,0.6)",
        glow: "0 0 60px -10px rgba(233,168,90,0.55)",
      },
      backgroundImage: {
        "gold-foil":
          "linear-gradient(105deg, #A67C2E 0%, #E6CF94 22%, #C9A24B 42%, #F3E7C2 54%, #C9A24B 66%, #A67C2E 100%)",
        "gold-line":
          "linear-gradient(90deg, transparent, #C9A24B 18%, #F3E7C2 50%, #C9A24B 82%, transparent)",
        "ivory-radial":
          "radial-gradient(120% 120% at 50% 0%, #FDFAF3 0%, #F7EFDF 45%, #F0E4CC 100%)",
        "night-radial":
          "radial-gradient(120% 100% at 50% 0%, #3A1A15 0%, #2A120F 45%, #1A0907 100%)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        floaty: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        pulseGlow: {
          "0%,100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.06)" },
        },
        sheen: {
          "0%": { transform: "translateX(-120%) skewX(-18deg)" },
          "100%": { transform: "translateX(220%) skewX(-18deg)" },
        },
        spinSlow: {
          to: { transform: "rotate(360deg)" },
        },
        riseIn: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        shimmer: "shimmer 6s linear infinite",
        floaty: "floaty 7s ease-in-out infinite",
        pulseGlow: "pulseGlow 3.6s ease-in-out infinite",
        sheen: "sheen 5.5s ease-in-out infinite",
        spinSlow: "spinSlow 90s linear infinite",
        riseIn: "riseIn 1s cubic-bezier(0.16,1,0.3,1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
