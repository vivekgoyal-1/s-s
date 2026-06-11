"use client";

import { motion } from "framer-motion";
import { useExperience } from "@/components/ui/ExperienceProvider";
import { CinematicVideo } from "@/components/effects/CinematicVideo";
import { GoldParticles } from "@/components/effects/GoldParticles";
import { Mandala } from "@/components/ornaments/Mandala";
import { Om, Sparkle } from "@/components/ornaments/Glyphs";
import { Divider } from "@/components/ornaments/Divider";
import { couple, weddingDate, verses } from "@/lib/content";
import { easeLux, stagger, fadeUp, blurUp } from "@/lib/motion";

/**
 * Movement I — Arrival at the Palace. Full-bleed courtyard footage with the
 * couple's names set in foil over a slow mandala. Entrance is choreographed
 * to begin the instant the gates part.
 */
export function Hero() {
  const { entered, scrollTo } = useExperience();

  return (
    <section id="arrival" className="relative h-[100dvh] w-full overflow-hidden bg-night-deep">
      {/* Cinematic backdrop */}
      <div className="absolute inset-0">
        <CinematicVideo
          clip="palaceFacade"
          priority
          objectPosition="center"
          videoClassName="scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night-deep/70 via-night/30 to-night-deep/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-night-deep via-transparent to-transparent" />
      </div>

      {/* Slow mandala halo */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[140vw] w-[140vw] max-h-[820px] max-w-[820px] -translate-x-1/2 -translate-y-1/2 opacity-[0.22]">
        <Mandala className="h-full w-full" />
      </div>

      <GoldParticles variant="mixed" density={0.00007} />

      {/* Hero content */}
      <motion.div
        variants={stagger(0.16, 0.2)}
        initial="hidden"
        animate={entered ? "show" : "hidden"}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <motion.div variants={fadeUp}>
          <Om className="text-3xl sm:text-4xl" />
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="eyebrow mt-6 text-champagne-light/85"
        >
          {verses.heroEyebrow}
        </motion.p>
        <motion.p
          variants={fadeUp}
          className="mt-3 font-display text-base italic text-ivory/75 sm:text-lg"
        >
          {verses.heroSub}
        </motion.p>

        <motion.h1
          variants={blurUp}
          className="mt-5 flex flex-col items-center font-display font-light leading-[0.86] text-gold-foil text-shadow-night"
        >
          <span className="text-[4.2rem] sm:text-8xl lg:text-9xl">{couple.bride.first}</span>
          <span className="my-1 font-script text-4xl text-amber-glow sm:my-2 sm:text-6xl">&amp;</span>
          <span className="text-[4.2rem] sm:text-8xl lg:text-9xl">{couple.groom.first}</span>
        </motion.h1>

        <motion.div variants={fadeUp} className="mt-8">
          <Divider width={240} animate={false} />
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-6 flex flex-col items-center gap-2 text-ivory"
        >
          <p className="font-serif text-lg tracking-[0.3em] sm:text-2xl">
            {weddingDate.short}
          </p>
          <p className="flex items-center gap-2 text-sm text-ivory/70">
            <span>{weddingDate.dayName}</span>
            <Sparkle className="h-2.5 w-2.5 text-champagne" />
            <span>RTC Palace, Bhiwani</span>
          </p>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.button
        onClick={() => scrollTo("#invitation")}
        initial={{ opacity: 0 }}
        animate={{ opacity: entered ? 1 : 0 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-champagne-light"
        aria-label="Scroll down to begin the story"
      >
        <span className="font-serif text-[0.8rem] uppercase tracking-[0.3em] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
          Scroll to begin the story
        </span>
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center -space-y-2 text-amber-glow"
        >
          <ChevronDown className="h-5 w-5" />
          <ChevronDown className="h-5 w-5 opacity-45" />
        </motion.span>
        <span className="relative flex h-9 w-[1px] justify-center overflow-hidden bg-champagne/30">
          <motion.span
            className="absolute top-0 h-3 w-full bg-champagne-light"
            animate={{ y: [-12, 36] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.button>

      {/* lower letterbox into the next chapter */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-24 bg-gradient-to-t from-ivory/0 to-transparent" />
    </section>
  );
}

/** Downward chevron for the scroll cue. */
function ChevronDown({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M5 9l7 7 7-7" />
    </svg>
  );
}
