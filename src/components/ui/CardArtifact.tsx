"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { CornerFrame } from "@/components/ornaments/CornerFlourish";
import { scaleIn, viewportSoft } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * The real invitation card, rendered as a tactile artifact that tilts
 * toward the pointer (a whisper of the "living invitation"). On touch
 * devices it simply rests, beautifully framed.
 */
export function CardArtifact({
  src,
  alt,
  caption,
  className,
}: {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), {
    stiffness: 120,
    damping: 14,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), {
    stiffness: 120,
    damping: 14,
  });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      whileInView="show"
      viewport={viewportSoft}
      className={cn("mx-auto w-full max-w-xs [perspective:1200px]", className)}
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative rounded-sm bg-pearl p-2 shadow-card"
      >
        <div className="absolute inset-0 rounded-sm bg-gold-foil opacity-30" />
        <div className="relative overflow-hidden rounded-[2px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} loading="lazy" className="drag-none block w-full" />
          {/* sheen */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent" />
        </div>
        <CornerFrame size={42} inset={6} />
      </motion.div>
      {caption && (
        <p className="mt-4 text-center font-serif text-[0.68rem] uppercase tracking-[0.28em] text-maroon/70">
          {caption}
        </p>
      )}
    </motion.div>
  );
}
