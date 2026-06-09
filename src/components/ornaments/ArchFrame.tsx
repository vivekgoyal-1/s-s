"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * The signature Mughal cusped-arch (jharokha) frame from the couple's
 * real invitation. Clips its children to a pointed arch and draws a
 * constant-width gold-foil border by layering an inset clipped panel.
 */
const ARCH_PATH =
  "M0,1 V0.40 C0,0.155 0.175,0.045 0.335,0.066 C0.425,0.078 0.470,0.03 0.5,0 C0.530,0.03 0.575,0.078 0.665,0.066 C0.825,0.045 1,0.155 1,0.40 V1 Z";

export function ArchFrame({
  children,
  className,
  ratio = "3 / 4",
  border = 3,
  tone = "gold",
}: {
  children: React.ReactNode;
  className?: string;
  /** CSS aspect-ratio string, e.g. "9 / 16" */
  ratio?: string;
  /** border thickness in px */
  border?: number;
  tone?: "gold" | "ivory";
}) {
  const id = useId().replace(/:/g, "");
  const clip = `arch-${id}`;

  return (
    <div className={cn("relative", className)} style={{ aspectRatio: ratio }}>
      <svg className="absolute h-0 w-0" aria-hidden>
        <defs>
          <clipPath id={clip} clipPathUnits="objectBoundingBox">
            <path d={ARCH_PATH} />
          </clipPath>
        </defs>
      </svg>

      {/* Gold-foil border layer */}
      <div
        className={cn(
          "absolute inset-0",
          tone === "gold" ? "bg-gold-foil" : "bg-pearl"
        )}
        style={{ clipPath: `url(#${clip})` }}
      />
      {/* Thin inner shadow ring for depth */}
      <div
        className="absolute inset-0 opacity-60 mix-blend-soft-light"
        style={{
          clipPath: `url(#${clip})`,
          boxShadow: "inset 0 0 30px rgba(74,20,17,0.4)",
        }}
      />

      {/* Content, inset by the border width */}
      <div
        className="absolute overflow-hidden bg-night-deep"
        style={{ inset: border, clipPath: `url(#${clip})` }}
      >
        {children}
      </div>
    </div>
  );
}
