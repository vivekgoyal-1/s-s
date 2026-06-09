"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useExperience } from "./ExperienceProvider";
import { navItems, couple, weddingDate } from "@/lib/content";
import { Monogram, Sparkle } from "@/components/ornaments/Glyphs";
import { easeLux } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * A whisper-quiet chapter index. A monogram returns to the top; a single
 * "Index" control opens a full-screen menu that works identically on
 * touch and pointer. Designed to frame the film, never crowd it.
 */
export function Nav() {
  const { entered, scrollTo } = useExperience();
  const [open, setOpen] = useState(false);

  const go = (id: string) => {
    setOpen(false);
    scrollTo(`#${id}`);
  };

  return (
    <AnimatePresence>
      {entered && (
        <motion.header
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="fixed inset-x-0 top-0 z-40"
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
            <button
              onClick={() => scrollTo(0)}
              aria-label="Back to the top"
              className="text-lg tracking-wide text-champagne-light drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] transition-opacity hover:opacity-80"
            >
              <Monogram className="text-xl" />
            </button>

            <button
              onClick={() => setOpen(true)}
              className="flex items-center gap-2 rounded-full border border-champagne/30 bg-night/30 px-4 py-2 backdrop-blur-md transition-colors hover:border-champagne/70"
              aria-label="Open chapter index"
            >
              <span className="flex flex-col gap-[3px]">
                <span className="h-[1.5px] w-4 bg-champagne-light" />
                <span className="h-[1.5px] w-4 bg-champagne-light" />
                <span className="h-[1.5px] w-3 bg-champagne-light" />
              </span>
              <span className="font-serif text-[0.62rem] uppercase tracking-[0.28em] text-champagne-light">
                Index
              </span>
            </button>
          </div>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="fixed inset-0 z-50 flex flex-col bg-night-radial"
              >
                <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.06]" />
                <div className="relative flex items-center justify-between px-5 py-4 sm:px-8">
                  <Monogram className="text-xl text-champagne-light" />
                  <button
                    onClick={() => setOpen(false)}
                    aria-label="Close index"
                    className="grid h-10 w-10 place-items-center rounded-full border border-champagne/40 text-champagne-light transition-colors hover:border-champagne"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" stroke="currentColor" strokeWidth="1.4" fill="none">
                      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>

                <nav className="relative flex flex-1 flex-col items-center justify-center gap-1">
                  {navItems.map((item, i) => (
                    <motion.button
                      key={item.id}
                      onClick={() => go(item.id)}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 * i + 0.1, duration: 0.7, ease: easeLux }}
                      className="group flex items-center gap-3 py-2"
                    >
                      <span className="font-serif text-xs text-champagne/50">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-3xl text-ivory transition-colors group-hover:text-gold-foil sm:text-4xl">
                        {item.label}
                      </span>
                      <Sparkle className="h-3 w-3 text-champagne opacity-0 transition-opacity group-hover:opacity-100" />
                    </motion.button>
                  ))}
                </nav>

                <div className="relative pb-8 text-center">
                  <p className="font-script text-2xl text-gold-foil">{couple.bride.first} &amp; {couple.groom.first}</p>
                  <p className="eyebrow mt-1 text-champagne/70">{weddingDate.short}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
