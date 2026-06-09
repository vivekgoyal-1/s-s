import { cn } from "@/lib/utils";

/** Build a ring of lotus petals as SVG path strings. */
function petalRing(count: number, reach: number, width: number) {
  const step = 360 / count;
  return Array.from({ length: count }, (_, i) => {
    const a = step * i;
    const d = `M0 0 C ${-width} ${-reach * 0.4}, ${-width} ${-reach * 0.85}, 0 ${-reach} C ${width} ${-reach * 0.85}, ${width} ${-reach * 0.4}, 0 0 Z`;
    return { d, a };
  });
}

/**
 * A concentric mandala / surya motif used as a backdrop behind hero
 * headlines. Purely decorative, slowly rotating rings.
 */
export function Mandala({
  className,
  spin = true,
}: {
  className?: string;
  spin?: boolean;
}) {
  const outer = petalRing(48, 96, 4);
  const mid = petalRing(24, 66, 9);
  const inner = petalRing(16, 38, 8);

  return (
    <svg
      viewBox="-110 -110 220 220"
      className={cn("text-champagne", className)}
      fill="none"
      aria-hidden
    >
      <g
        stroke="currentColor"
        strokeWidth="0.7"
        className={spin ? "origin-center animate-spinSlow [transform-box:fill-box]" : ""}
      >
        {/* outer rays */}
        {outer.map((p, i) => (
          <path key={`o${i}`} d={p.d} opacity="0.35" transform={`rotate(${p.a})`} />
        ))}
        <circle r="98" opacity="0.3" />
        <circle r="92" opacity="0.18" />
      </g>

      <g stroke="currentColor" strokeWidth="0.9">
        {mid.map((p, i) => (
          <path
            key={`m${i}`}
            d={p.d}
            opacity="0.5"
            transform={`rotate(${p.a})`}
            fill="currentColor"
            fillOpacity="0.04"
          />
        ))}
        <circle r="62" opacity="0.4" />
      </g>

      <g
        stroke="currentColor"
        strokeWidth="1"
        className={
          spin ? "origin-center animate-spinSlow [animation-direction:reverse] [transform-box:fill-box]" : ""
        }
      >
        {inner.map((p, i) => (
          <path
            key={`i${i}`}
            d={p.d}
            opacity="0.6"
            transform={`rotate(${p.a})`}
            fill="currentColor"
            fillOpacity="0.06"
          />
        ))}
      </g>

      <circle r="20" stroke="currentColor" strokeWidth="1" opacity="0.7" />
      <circle r="11" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
      <circle r="2.4" fill="currentColor" stroke="none" />
    </svg>
  );
}
