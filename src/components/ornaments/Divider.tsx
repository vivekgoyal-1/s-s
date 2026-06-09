"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { easeLux } from "@/lib/motion";

/**
 * An ornamental gold divider — tapering rules flanking a central
 * lotus/diamond motif. Draws itself in on scroll.
 */
export function Divider({
  className,
  width = 260,
  animate = true,
  tone = "gold",
}: {
  className?: string;
  width?: number;
  animate?: boolean;
  tone?: "gold" | "ivory";
}) {
  const stroke = tone === "gold" ? "#C9A24B" : "#F3E7C2";
  const Wrapper = animate ? motion.div : "div";
  const wrapperProps = animate
    ? {
        initial: { opacity: 0, scaleX: 0.4 },
        whileInView: { opacity: 1, scaleX: 1 },
        viewport: { once: true, amount: 0.6 },
        transition: { duration: 1.3, ease: easeLux },
      }
    : {};

  return (
    <Wrapper
      className={cn("mx-auto", className)}
      style={{ width }}
      {...(wrapperProps as object)}
    >
      <svg
        viewBox="0 0 260 26"
        className="h-auto w-full"
        fill="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="divFade" x1="0" x2="1">
            <stop offset="0" stopColor={stroke} stopOpacity="0" />
            <stop offset="0.5" stopColor={stroke} stopOpacity="1" />
            <stop offset="1" stopColor={stroke} stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* horizontal rules */}
        <line x1="6" y1="13" x2="104" y2="13" stroke="url(#divFade)" strokeWidth="1.1" />
        <line x1="156" y1="13" x2="254" y2="13" stroke="url(#divFade)" strokeWidth="1.1" />
        {/* small accent dots */}
        <circle cx="112" cy="13" r="1.6" fill={stroke} />
        <circle cx="148" cy="13" r="1.6" fill={stroke} />
        {/* central lotus diamond */}
        <g stroke={stroke} strokeWidth="1.1">
          <path d="M130 3 L139 13 L130 23 L121 13 Z" fill="none" />
          <path d="M130 7 L135.5 13 L130 19 L124.5 13 Z" fill={stroke} fillOpacity="0.18" />
          <circle cx="130" cy="13" r="1.5" fill={stroke} stroke="none" />
          {/* side petals */}
          <path d="M121 13 q-8 -7 -16 0 q8 7 16 0" fill="none" opacity="0.8" />
          <path d="M139 13 q8 -7 16 0 q-8 7 -16 0" fill="none" opacity="0.8" />
        </g>
      </svg>
    </Wrapper>
  );
}
