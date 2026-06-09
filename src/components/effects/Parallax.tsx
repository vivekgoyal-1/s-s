"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionStyle } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Translates children vertically as the element scrolls through the
 * viewport. `speed` is the fraction of travel (negative = moves up faster).
 */
export function Parallax({
  children,
  className,
  speed = 0.2,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  style?: MotionStyle;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * -50}%`, `${speed * 50}%`]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <motion.div style={{ y, ...style }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}
