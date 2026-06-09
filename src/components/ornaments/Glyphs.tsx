import { cn } from "@/lib/utils";

/** ॐ — auspicious opening glyph, rendered in Devanagari with gold foil. */
export function Om({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-deva text-gold-foil leading-none select-none",
        className
      )}
      aria-label="Om"
    >
      ॐ
    </span>
  );
}

/** A four-point gold sparkle. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("h-4 w-4", className)} aria-hidden>
      <path
        d="M12 0c.6 6 3.4 8.8 12 12-8.6 3.2-11.4 6-12 12-.6-6-3.4-8.8-12-12 8.6-3.2 11.4-6 12-12Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** S ✶ S monogram. */
export function Monogram({
  className,
  letters = "S",
  star = true,
}: {
  className?: string;
  letters?: string;
  star?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-[0.18em] font-display text-gold-foil",
        className
      )}
      aria-label="Sweety and Shyam"
    >
      <span className="leading-none">{letters}</span>
      {star && <Sparkle className="h-[0.5em] w-[0.5em]" />}
      <span className="leading-none">{letters}</span>
    </span>
  );
}
