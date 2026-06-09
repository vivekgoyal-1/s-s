"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useExperience } from "./ExperienceProvider";

/** A slender gold film-strip progress bar pinned to the top of the frame. */
export function ScrollProgress() {
  const { entered } = useExperience();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  if (!entered) return null;

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gold-foil"
      style={{ scaleX }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.6 }}
    />
  );
}
