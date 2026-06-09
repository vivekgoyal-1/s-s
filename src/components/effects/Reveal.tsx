"use client";

import { motion, type Variants } from "framer-motion";
import { fadeUp, viewportSoft } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Scroll-triggered reveal wrapper. Defaults to the house "fadeUp".
 */
export function Reveal({
  children,
  className,
  variants = fadeUp,
  delay = 0,
  amount,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
  amount?: number;
  as?: "div" | "section" | "li" | "span";
}) {
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      className={cn(className)}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={amount ? { once: true, amount } : viewportSoft}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </MotionTag>
  );
}
