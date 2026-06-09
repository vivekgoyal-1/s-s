"use client";

import { DayChapter } from "@/components/ui/Timeline";
import { timeline } from "@/lib/content";

/** Movement IV — The Overture (21 June, Shayrana Banquet). */
export function PreWedding() {
  return (
    <DayChapter
      id="celebrations"
      day={timeline[0]}
      movement="Movement IV"
      tone="ivory"
      bannerClip="monogram"
      films={{ "God & Tika": "ceremony" }}
    />
  );
}
