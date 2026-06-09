import { cn } from "@/lib/utils";

type Pos = "tl" | "tr" | "bl" | "br";
const rotate: Record<Pos, string> = {
  tl: "rotate-0",
  tr: "rotate-90",
  br: "rotate-180",
  bl: "-rotate-90",
};

/**
 * An ornate vine corner flourish (paisley + leaves) used to frame cards.
 * Place four, one per corner, with matching `pos`.
 */
export function CornerFlourish({
  pos = "tl",
  className,
  style,
}: {
  pos?: Pos;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={cn("pointer-events-none text-champagne", rotate[pos], className)}
      style={style}
      fill="none"
      aria-hidden
    >
      <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
        {/* primary L sweep */}
        <path d="M10 110 V46 C10 24 24 12 46 10" opacity="0.9" />
        {/* inner parallel rule */}
        <path d="M16 110 V48 C16 30 28 18 46 16" opacity="0.5" />
        {/* paisley curl at the elbow */}
        <path d="M20 40 C8 36 8 22 20 20 C30 18 34 28 28 32 C24 35 18 32 20 28" />
        {/* leafy sprigs */}
        <path d="M46 10 C56 10 64 16 66 26" opacity="0.85" />
        <path d="M66 26 q10 -2 16 6 q-12 4 -16 -6" fill="currentColor" fillOpacity="0.16" />
        <path d="M40 18 q6 -10 16 -10 q-2 12 -16 10" fill="currentColor" fillOpacity="0.16" />
        <path d="M10 46 q-8 6 -8 16 q12 -2 12 -14" fill="currentColor" fillOpacity="0.16" />
        {/* dots */}
        <circle cx="84" cy="9" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="9" cy="84" r="1.4" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

/** Convenience: all four corners absolutely positioned inside a relative box. */
export function CornerFrame({
  size = 64,
  inset = 10,
  className,
}: {
  size?: number;
  inset?: number;
  className?: string;
}) {
  const corners: Pos[] = ["tl", "tr", "bl", "br"];
  const place: Record<Pos, string> = {
    tl: "top-0 left-0",
    tr: "top-0 right-0",
    bl: "bottom-0 left-0",
    br: "bottom-0 right-0",
  };
  return (
    <div className={cn("pointer-events-none absolute inset-0", className)} style={{ padding: inset }} aria-hidden>
      <div className="relative h-full w-full">
        {corners.map((c) => (
          <CornerFlourish
            key={c}
            pos={c}
            className={cn("absolute", place[c])}
            style={{ width: size, height: size }}
          />
        ))}
      </div>
    </div>
  );
}
