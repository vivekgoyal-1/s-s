"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Chapter } from "@/components/ui/Chapter";
import { CinematicVideo } from "@/components/effects/CinematicVideo";
import { GoldParticles } from "@/components/effects/GoldParticles";
import { Om, Sparkle } from "@/components/ornaments/Glyphs";
import { Divider } from "@/components/ornaments/Divider";
import { weddingDateISO, couple } from "@/lib/content";
import { fadeUp, stagger, viewportSoft } from "@/lib/motion";

type T = { days: number; hours: number; mins: number; secs: number; done: boolean };

function diff(): T {
  const target = new Date(weddingDateISO).getTime();
  const now = Date.now();
  let d = Math.floor((target - now) / 1000);
  if (d <= 0) return { days: 0, hours: 0, mins: 0, secs: 0, done: true };
  const days = Math.floor(d / 86400);
  d -= days * 86400;
  const hours = Math.floor(d / 3600);
  d -= hours * 3600;
  const mins = Math.floor(d / 60);
  const secs = d - mins * 60;
  return { days, hours, mins, secs, done: false };
}

function Unit({ value, label }: { value: number; label: string }) {
  const text = String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center">
      <div className="relative grid h-[4.5rem] w-[4.5rem] place-items-center overflow-hidden rounded-sm border border-champagne/30 bg-night/40 backdrop-blur sm:h-24 sm:w-24">
        <div className="absolute inset-0 bg-gold-foil opacity-[0.06]" />
        <div className="absolute inset-x-0 top-1/2 h-px bg-champagne/15" />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={text}
            initial={{ y: "-60%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "60%", opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl text-gold-foil sm:text-5xl"
          >
            {text}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-3 font-serif text-[0.6rem] uppercase tracking-[0.24em] text-champagne-light/70">
        {label}
      </span>
    </div>
  );
}

/** The countdown to 22 June 2026 — anticipation before the finale. */
export function Countdown() {
  const [t, setT] = useState<T | null>(null);

  useEffect(() => {
    setT(diff());
    const id = setInterval(() => setT(diff()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <Chapter id="countdown" tone="night" className="overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <CinematicVideo clip="unfolds" videoClassName="scale-110" />
      </div>
      <div className="absolute inset-0 bg-night-deep/70" />
      <GoldParticles variant="dust" density={0.00005} />

      <motion.div
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={viewportSoft}
        className="relative mx-auto flex max-w-2xl flex-col items-center px-6 text-center"
      >
        <motion.div variants={fadeUp}>
          <Om className="text-3xl" />
        </motion.div>
        <motion.p variants={fadeUp} className="eyebrow mt-5 text-champagne-light/80">
          The Countdown to Forever
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="mt-4 font-display text-4xl font-light text-ivory text-shadow-night sm:text-5xl"
        >
          Until {couple.bride.first} weds {couple.groom.first}
        </motion.h2>

        <motion.div variants={fadeUp} className="mt-10">
          {t && !t.done ? (
            <div className="flex items-end justify-center gap-3 sm:gap-5">
              <Unit value={t.days} label="Days" />
              <Unit value={t.hours} label="Hours" />
              <Unit value={t.mins} label="Minutes" />
              <Unit value={t.secs} label="Seconds" />
            </div>
          ) : t && t.done ? (
            <p className="font-script text-5xl text-gold-foil">Today, we celebrate!</p>
          ) : (
            <div className="h-[4.5rem] sm:h-24" />
          )}
        </motion.div>

        <motion.div variants={fadeUp} className="mt-10 flex items-center gap-3 text-champagne-light/70">
          <Sparkle className="h-3 w-3" />
          <span className="font-serif text-sm tracking-[0.3em]">22 . 06 . 2026 · 7 PM</span>
          <Sparkle className="h-3 w-3" />
        </motion.div>
        <motion.div variants={fadeUp} className="mt-8">
          <Divider width={200} />
        </motion.div>
      </motion.div>
    </Chapter>
  );
}
