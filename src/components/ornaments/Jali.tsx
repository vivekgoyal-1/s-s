import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * A Mughal jali (lattice) screen — an overlapping-circle net in fine gold
 * line, tiled across its container. Used for the palace gate doors and
 * decorative screens.
 */
export function Jali({
  className,
  tile = 46,
  opacity = 0.5,
  stroke = "#C9A24B",
}: {
  className?: string;
  tile?: number;
  opacity?: number;
  stroke?: string;
}) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className={cn("absolute inset-0 h-full w-full", className)}
      aria-hidden
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern
          id={`jali-${id}`}
          width={tile}
          height={tile}
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(0)"
        >
          <g fill="none" stroke={stroke} strokeWidth="1" opacity={opacity}>
            <circle cx="0" cy="0" r={tile / 2} />
            <circle cx={tile} cy="0" r={tile / 2} />
            <circle cx="0" cy={tile} r={tile / 2} />
            <circle cx={tile} cy={tile} r={tile / 2} />
            <circle cx={tile / 2} cy={tile / 2} r={tile / 2} />
            <circle cx={tile / 2} cy={tile / 2} r={tile / 6} fill={stroke} fillOpacity="0.4" stroke="none" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#jali-${id})`} />
    </svg>
  );
}
