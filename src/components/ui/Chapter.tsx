"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { blurUp, fadeUp, stagger, easeLux, viewportSoft } from "@/lib/motion";
import { Divider } from "@/components/ornaments/Divider";
import { Sparkle } from "@/components/ornaments/Glyphs";

/**
 * A story chapter. A full-width <section> with consistent vertical rhythm,
 * a scroll-margin offset for the fixed nav, and ivory or night tone.
 */
export function Chapter({
  id,
  children,
  className,
  tone = "ivory",
  pad = true,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  tone?: "ivory" | "night" | "bare";
  pad?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative w-full scroll-mt-20",
        pad && "py-24 sm:py-32",
        tone === "ivory" && "bg-ivory-radial text-ink",
        tone === "night" && "bg-night-radial text-ivory",
        className
      )}
    >
      {children}
    </section>
  );
}

/** Roman-numeral movement marker, e.g. "Movement II · The Invitation". */
export function MovementMark({
  index,
  label,
  tone = "ink",
  className,
}: {
  index: string;
  label: string;
  tone?: "ink" | "ivory";
  className?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportSoft}
      className={cn(
        "flex items-center justify-center gap-3",
        tone === "ink" ? "text-maroon/70" : "text-champagne-light/80",
        className
      )}
    >
      <span className="h-px w-8 bg-current opacity-40" />
      <span className="eyebrow whitespace-nowrap">
        {index} <span className="px-1 opacity-50">·</span> {label}
      </span>
      <span className="h-px w-8 bg-current opacity-40" />
    </motion.div>
  );
}

/**
 * Centered chapter heading — eyebrow, display title, divider, intro line.
 */
export function ChapterHeading({
  eyebrow,
  title,
  intro,
  tone = "ink",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  tone?: "ink" | "ivory";
  className?: string;
}) {
  const isInk = tone === "ink";
  return (
    <motion.div
      variants={stagger(0.14)}
      initial="hidden"
      whileInView="show"
      viewport={viewportSoft}
      className={cn("mx-auto max-w-2xl text-center", className)}
    >
      {eyebrow && (
        <motion.p
          variants={fadeUp}
          className={cn(
            "eyebrow mb-5 flex items-center justify-center gap-3",
            isInk ? "text-maroon/70" : "text-champagne-light/80"
          )}
        >
          <Sparkle className="h-3 w-3 text-champagne" />
          {eyebrow}
          <Sparkle className="h-3 w-3 text-champagne" />
        </motion.p>
      )}
      <motion.h2
        variants={blurUp}
        className={cn(
          "font-display text-[2.4rem] font-light leading-[1.08] tracking-tight sm:text-6xl",
          isInk ? "text-maroon-deep" : "text-ivory text-shadow-night"
        )}
      >
        {title}
      </motion.h2>
      <motion.div variants={fadeUp} className="mt-7">
        <Divider tone={isInk ? "gold" : "gold"} width={220} />
      </motion.div>
      {intro && (
        <motion.p
          variants={fadeUp}
          className={cn(
            "mx-auto mt-7 max-w-readable font-display text-lg italic leading-relaxed sm:text-xl",
            isInk ? "text-ink-soft" : "text-ivory/80"
          )}
        >
          {intro}
        </motion.p>
      )}
    </motion.div>
  );
}

/** A film-style letterbox bar pair you can drop over full-bleed scenes. */
export function Letterbox({ show = true }: { show?: boolean }) {
  return (
    <>
      <motion.div
        className="pointer-events-none absolute inset-x-0 top-0 z-20 bg-gradient-to-b from-night-deep/90 to-transparent"
        initial={{ height: 0 }}
        whileInView={{ height: show ? "12vh" : 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: easeLux }}
      />
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-night-deep/90 to-transparent"
        initial={{ height: 0 }}
        whileInView={{ height: show ? "12vh" : 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: easeLux }}
      />
    </>
  );
}
