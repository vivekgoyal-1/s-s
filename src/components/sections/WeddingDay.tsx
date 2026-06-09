"use client";

import { DayChapter } from "@/components/ui/Timeline";
import { timeline } from "@/lib/content";

/** Movement V — The Wedding Day (22 June, RTC Palace). */
export function WeddingDay() {
  return (
    <DayChapter
      id="wedding-day"
      day={timeline[1]}
      movement="Movement V"
      tone="night"
      bannerClip="palaceCourtyard"
      films={{ "Chaak Bhaat": "chaakBhaat", "Wedding Ceremony": "cardHero" }}
    />
  );
}
