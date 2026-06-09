import type { EventIconName } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Slim line-art icons for each wedding ritual. 24×24, stroke = currentColor.
 */
export function EventIcon({
  name,
  className,
}: {
  name: EventIconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-6 w-6", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {ICON[name]}
    </svg>
  );
}

const ICON: Record<EventIconName, React.ReactNode> = {
  // tilak — a forehead mark with a drop & dot
  tilak: (
    <>
      <path d="M12 4c-2 3.5-3 6-3 8a3 3 0 0 0 6 0c0-2-1-4.5-3-8Z" />
      <circle cx="12" cy="19" r="1.3" />
    </>
  ),
  // sangeet — two musical notes
  sangeet: (
    <>
      <path d="M9 17V6l9-2v9" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="16" cy="15" r="2" />
    </>
  ),
  // kalash — sacred pot with coconut & leaves
  kalash: (
    <>
      <path d="M8 11c0 4 1 7 4 7s4-3 4-7" />
      <path d="M8 11h8" />
      <path d="M9.5 11l1-2h3l1 2" />
      <circle cx="12" cy="6.5" r="1.6" />
      <path d="M9 8c1-1 1.6-2 1.6-3M15 8c-1-1-1.6-2-1.6-3" />
    </>
  ),
  // diya — oil lamp with flame
  diya: (
    <>
      <path d="M4 15c1.6 2 4.4 3 8 3s6.4-1 8-3" />
      <path d="M5.5 15h13" />
      <path d="M12 11c1.2-1 1.2-2.5 0-4-1.2 1.5-1.2 3 0 4Z" />
    </>
  ),
  // phere — agni / sacred fire (the seven vows)
  phere: (
    <>
      <path d="M12 4c2 2.5 3.5 4 1.5 6.5 2-.3 3 .5 3 2.5a4.5 4.5 0 1 1-9 0c0-1.8 1-3 2.2-4-.6 2 .3 3 1 3-1.2-2.4-.8-5 1.3-8Z" />
      <path d="M5 20h14" />
    </>
  ),
  // baraat — horse with plume
  baraat: (
    <>
      <path d="M5 18c0-3 2-5 5-6l2-3 1 1c2 0 4 1 5 3" />
      <path d="M12 9c-1-1-1-2.5 0-4" />
      <path d="M10 12l-1-2" />
      <path d="M14 20v-3M8 20v-3" />
    </>
  ),
  // garland — jaimala arc of flowers
  garland: (
    <>
      <path d="M4 6c0 7 3.6 12 8 12s8-5 8-12" />
      <circle cx="4" cy="6" r="1.3" />
      <circle cx="20" cy="6" r="1.3" />
      <circle cx="8.6" cy="14" r="1.1" />
      <circle cx="12" cy="16" r="1.1" />
      <circle cx="15.4" cy="14" r="1.1" />
    </>
  ),
  // feast — thali with dome cloche
  feast: (
    <>
      <path d="M4 17h16" />
      <path d="M6 17a6 6 0 0 1 12 0" />
      <path d="M12 8v3" />
      <circle cx="12" cy="7" r="1" />
    </>
  ),
};
