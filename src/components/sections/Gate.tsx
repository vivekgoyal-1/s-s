"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useExperience } from "@/components/ui/ExperienceProvider";
import { Jali } from "@/components/ornaments/Jali";
import { Om, Sparkle } from "@/components/ornaments/Glyphs";
import { GoldParticles } from "@/components/effects/GoldParticles";
import { couple, weddingDate, blessingLine } from "@/lib/content";
import { easeLux } from "@/lib/motion";

type Phase = "leaf" | "ready" | "opening" | "gone";

/**
 * The threshold. A sheet of gold leaf dissolves to reveal the palace gates;
 * a touch parts them in 3D and ushers the guest inside (starting the score).
 */
export function Gate() {
  const { enter } = useExperience();
  const [phase, setPhase] = useState<Phase>("leaf");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setPhase("ready"), reduce ? 200 : 1500);
    return () => clearTimeout(t);
  }, []);

  const open = () => {
    if (phase !== "ready") return;
    setPhase("opening");
    enter(true);
    setTimeout(() => setPhase("gone"), 1700);
  };

  const isOpening = phase === "opening" || phase === "gone";

  return (
    <AnimatePresence>
      {phase !== "gone" && (
        <motion.div
          className="perspective-1000 fixed inset-0 z-[60] h-[100dvh] w-screen overflow-hidden bg-night-deep"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* ── Left door ── */}
          <motion.div
            className="absolute inset-y-0 left-0 z-10 w-1/2 origin-left preserve-3d"
            initial={{ x: 0 }}
            animate={isOpening ? { x: "-103%", rotateY: 42, opacity: 0.5 } : { x: 0, rotateY: 0, opacity: 1 }}
            transition={{ duration: 1.6, ease: easeLux }}
          >
            <Door side="left" />
          </motion.div>

          {/* ── Right door ── */}
          <motion.div
            className="absolute inset-y-0 right-0 z-10 w-1/2 origin-right preserve-3d"
            initial={{ x: 0 }}
            animate={isOpening ? { x: "103%", rotateY: -42, opacity: 0.5 } : { x: 0, rotateY: 0, opacity: 1 }}
            transition={{ duration: 1.6, ease: easeLux }}
          >
            <Door side="right" />
          </motion.div>

          {/* drifting gold dust over the gates */}
          <GoldParticles className="z-20" variant="dust" density={0.00006} />

          {/* ── Center seal + invitation prompt ── */}
          <motion.button
            type="button"
            onClick={open}
            aria-label="Touch to enter the palace"
            className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-6 px-6 text-center"
            animate={isOpening ? { opacity: 0, scale: 1.1 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: easeLux }}
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: phase === "leaf" ? 0 : 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="flex flex-col items-center gap-5"
            >
              <Om className="text-4xl sm:text-5xl" />
              <p className="font-deva text-sm tracking-[0.25em] text-champagne-light/80">
                {blessingLine}
              </p>

              {/* Wax-seal monogram */}
              <div className="relative my-2 grid h-28 w-28 place-items-center rounded-full sm:h-32 sm:w-32">
                <span className="absolute inset-0 animate-pulseGlow rounded-full shadow-glow" />
                <span className="absolute inset-0 rounded-full bg-night/70 backdrop-blur-sm" />
                <span className="absolute inset-0 rounded-full border border-champagne/70" />
                <span className="absolute inset-[6px] rounded-full border border-champagne/30" />
                <span className="relative flex items-center gap-1.5 font-display text-4xl font-medium text-champagne-light drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] sm:text-5xl">
                  S
                  <Sparkle className="h-3.5 w-3.5 text-amber-glow" />S
                </span>
              </div>

              <p className="font-script text-5xl leading-none text-gold-foil sm:text-6xl">
                {couple.bride.first} &amp; {couple.groom.first}
              </p>
              <p className="eyebrow text-champagne-light/70">{weddingDate.short}</p>
            </motion.div>

            {/* Touch cue */}
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{
                opacity: phase === "ready" ? 1 : 0,
                y: phase === "ready" ? 0 : 10,
              }}
              transition={{ duration: 1 }}
              className="relative mt-5 inline-flex items-center gap-3 rounded-full border border-champagne/60 bg-night/65 px-9 py-4 backdrop-blur-sm"
            >
              <span className="absolute inset-0 animate-pulseGlow rounded-full shadow-glow" />
              <Sparkle className="h-4 w-4 animate-pulseGlow text-amber-glow" />
              <span className="relative font-serif text-sm uppercase tracking-[0.3em] text-champagne-light">
                Touch to enter
              </span>
              <Sparkle className="h-4 w-4 animate-pulseGlow text-amber-glow" />
            </motion.span>
          </motion.button>

          {/* ── Gold-leaf overture (dissolves to reveal the gates) ── */}
          <AnimatePresence>
            {phase === "leaf" && (
              <motion.div
                className="absolute inset-0 z-40 overflow-hidden bg-gold-foil"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.1, ease: easeLux }}
              >
                <div className="bg-grain absolute inset-0 opacity-20 mix-blend-multiply" />
                <span className="absolute inset-y-0 -left-1/3 w-1/3 animate-sheen bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                <div className="absolute inset-0 grid place-items-center">
                  <Om className="text-6xl text-maroon-deep opacity-70" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** A single ornate gate door — deep tone, gold jali, panelled border. */
function Door({ side }: { side: "left" | "right" }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-night-radial">
      <Jali opacity={0.4} tile={44} />
      {/* sheen */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber/5 via-transparent to-night-deep/60" />
      {/* panelled inner border */}
      <div
        className={`absolute inset-y-6 ${side === "left" ? "right-2" : "left-2"} w-[3px] bg-gold-foil opacity-80`}
      />
      <div className="absolute inset-6 rounded-[2px] border border-champagne/25" />
      <div className="absolute inset-10 rounded-[2px] border border-champagne/15" />
      {/* door studs */}
      <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center gap-10 opacity-50">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-1.5 w-1.5 rounded-full bg-champagne" />
        ))}
      </div>
    </div>
  );
}
