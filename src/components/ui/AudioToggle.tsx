"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useExperience } from "./ExperienceProvider";
import { cn } from "@/lib/utils";

/** Floating sound sigil — toggles the Raanjhanaa score. Appears after entry. */
export function AudioToggle() {
  const { entered, soundOn, toggleSound } = useExperience();

  return (
    <AnimatePresence>
      {entered && (
        <motion.button
          type="button"
          onClick={toggleSound}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          aria-label={soundOn ? "Mute music" : "Play music"}
          className="group fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-full border border-champagne/40 bg-night/40 px-3 py-2 backdrop-blur-md transition-colors hover:border-champagne/80"
        >
          <span className="flex h-4 w-4 items-end justify-center gap-[2px]">
            {[0, 1, 2, 3].map((i) => (
              <motion.span
                key={i}
                className="w-[2px] rounded-full bg-champagne-light"
                animate={
                  soundOn
                    ? { scaleY: [0.3, 1, 0.45, 0.85, 0.3] }
                    : { scaleY: 0.28 }
                }
                style={{ height: 14, originY: 1 }}
                transition={
                  soundOn
                    ? { duration: 1.1, repeat: Infinity, delay: i * 0.12, ease: "easeInOut" }
                    : { duration: 0.3 }
                }
              />
            ))}
          </span>
          <span
            className={cn(
              "font-serif text-[0.6rem] uppercase tracking-[0.28em] text-champagne-light/90 transition-opacity",
              soundOn ? "opacity-100" : "opacity-70"
            )}
          >
            {soundOn ? "Music" : "Silent"}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
