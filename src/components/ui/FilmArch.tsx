"use client";

import { motion } from "framer-motion";
import { ArchFrame } from "@/components/ornaments/ArchFrame";
import { CinematicVideo } from "@/components/effects/CinematicVideo";
import { Sparkle } from "@/components/ornaments/Glyphs";
import { scaleIn, viewportSoft } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { MediaKey } from "@/lib/assets";

/**
 * The house presenter for a portrait film: a jharokha arch, a soft gold
 * halo, a gentle float, and an optional engraved caption. This is how the
 * Veo footage is framed throughout — the films lead, the frame defers.
 */
export function FilmArch({
  clip,
  caption,
  ratio = "9 / 16",
  className,
  maxWidth = "max-w-[19rem] sm:max-w-sm",
  interactive = false,
  float = true,
  tone = "ivory",
}: {
  clip: MediaKey;
  caption?: string;
  ratio?: string;
  className?: string;
  maxWidth?: string;
  interactive?: boolean;
  float?: boolean;
  tone?: "ivory" | "night";
}) {
  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      whileInView="show"
      viewport={viewportSoft}
      className={cn("relative mx-auto w-full", maxWidth, className)}
    >
      <div className={cn("relative", float && "animate-floaty")}>
        {/* halo */}
        <div className="absolute -inset-6 -z-10 rounded-[40%] bg-amber-glow/20 blur-3xl" />
        <ArchFrame ratio={ratio} border={3}>
          <CinematicVideo clip={clip} interactive={interactive} />
          {/* inner cinematic vignette */}
          <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_60px_rgba(26,9,7,0.45)]" />
        </ArchFrame>
        {/* corner sparkles */}
        <Sparkle className="absolute -left-2 top-6 h-3 w-3 text-champagne/70" />
        <Sparkle className="absolute -right-2 bottom-10 h-4 w-4 text-champagne/60" />
      </div>

      {caption && (
        <p
          className={cn(
            "mt-5 text-center font-serif text-[0.7rem] uppercase tracking-[0.28em]",
            tone === "ivory" ? "text-maroon/70" : "text-champagne-light/70"
          )}
        >
          {caption}
        </p>
      )}
    </motion.div>
  );
}
