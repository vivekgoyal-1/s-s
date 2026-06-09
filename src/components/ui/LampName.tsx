"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/effects/Reveal";
import { fadeUp } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** A small flickering diya flame with a warm halo. */
function Diya() {
  return (
    <span className="relative grid h-12 w-12 place-items-center">
      <span className="absolute h-10 w-10 rounded-full bg-amber-glow/40 blur-xl" />
      <motion.svg
        viewBox="0 0 24 32"
        className="relative h-8 w-8"
        animate={{ scaleY: [1, 1.08, 0.96, 1.05, 1], scaleX: [1, 0.97, 1.03, 0.98, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ originY: 1 }}
        aria-hidden
      >
        <defs>
          <linearGradient id="flame" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFF4D6" />
            <stop offset="0.45" stopColor="#F3C969" />
            <stop offset="1" stopColor="#D9772E" />
          </linearGradient>
        </defs>
        <path
          d="M12 2c3 5 6 7 6 12a6 6 0 0 1-12 0c0-3 1.6-5 3-7-.4 3 .6 4 1.4 4-1.6-3-1-7 1.6-9Z"
          fill="url(#flame)"
        />
      </motion.svg>
    </span>
  );
}

/**
 * A name presented beneath a lit diya — used for blessings and the
 * special invitations. Family names glow like lamps on a palace wall.
 */
export function LampName({
  name,
  sub,
  className,
  tone = "night",
}: {
  name: string;
  sub?: string;
  className?: string;
  tone?: "night" | "ivory";
}) {
  return (
    <Reveal
      variants={fadeUp}
      className={cn("flex flex-col items-center text-center", className)}
    >
      <Diya />
      <p
        className={cn(
          "mt-3 font-display text-2xl leading-tight sm:text-3xl",
          tone === "night" ? "text-ivory" : "text-maroon-deep"
        )}
      >
        {name}
      </p>
      {sub && (
        <p
          className={cn(
            "mt-1 font-serif text-[0.62rem] uppercase tracking-[0.24em]",
            tone === "night" ? "text-champagne-light/60" : "text-maroon/60"
          )}
        >
          {sub}
        </p>
      )}
    </Reveal>
  );
}
