import { clsx, type ClassValue } from "clsx";

/** Conditional className join. */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/** Map a value from one range to another, clamped. */
export function mapRange(
  v: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
) {
  const t = Math.min(1, Math.max(0, (v - inMin) / (inMax - inMin)));
  return outMin + t * (outMax - outMin);
}
