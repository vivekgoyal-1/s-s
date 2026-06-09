import type { Variants, Transition } from "framer-motion";

/** Signature easing curves */
export const easeLux: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const easeSilk: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const easeInOut: [number, number, number, number] = [0.65, 0, 0.35, 1];

export const tLux = (duration = 1, delay = 0): Transition => ({
  duration,
  delay,
  ease: easeLux,
});

/** Rise + fade — the house reveal */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 42 },
  show: { opacity: 1, y: 0, transition: { duration: 1.1, ease: easeLux } },
};

export const fadeUpSm: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeLux } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1.4, ease: easeLux } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  show: { opacity: 1, scale: 1, transition: { duration: 1.2, ease: easeLux } },
};

/** Soft blur-in for headlines */
export const blurUp: Variants = {
  hidden: { opacity: 0, y: 30, filter: "blur(12px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.2, ease: easeLux },
  },
};

/** Stagger parent */
export const stagger = (staggerChildren = 0.12, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

/** Gold line draw */
export const drawLine: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  show: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 1.4, ease: easeLux },
  },
};

/** Letter-by-letter word reveal helper */
export const letter: Variants = {
  hidden: { opacity: 0, y: "0.5em", rotateX: -40 },
  show: {
    opacity: 1,
    y: "0em",
    rotateX: 0,
    transition: { duration: 0.9, ease: easeLux },
  },
};

/** Default viewport config for scroll reveals */
export const viewportOnce = { once: true, amount: 0.3 } as const;
export const viewportSoft = { once: true, amount: 0.18 } as const;
