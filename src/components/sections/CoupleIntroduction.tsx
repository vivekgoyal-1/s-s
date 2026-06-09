"use client";

import { motion } from "framer-motion";
import { Chapter, ChapterHeading } from "@/components/ui/Chapter";
import { FilmArch } from "@/components/ui/FilmArch";
import { Sparkle } from "@/components/ornaments/Glyphs";
import { couple, verses } from "@/lib/content";
import { fadeUp, stagger, viewportSoft } from "@/lib/motion";
import { cn } from "@/lib/utils";

function Bio({
  name,
  lineage,
  home,
  note,
  align,
}: {
  name: string;
  lineage: string;
  home: string;
  note: string;
  align: "left" | "right";
}) {
  return (
    <motion.div
      variants={stagger(0.1)}
      initial="hidden"
      whileInView="show"
      viewport={viewportSoft}
      className={cn(
        "flex flex-col",
        align === "right" ? "lg:items-end lg:text-right" : "lg:items-start lg:text-left",
        "items-center text-center"
      )}
    >
      <motion.p variants={fadeUp} className="font-script text-6xl leading-none text-gold-foil sm:text-7xl">
        {name}
      </motion.p>
      <motion.p variants={fadeUp} className="mt-4 max-w-xs font-serif text-xs uppercase tracking-[0.22em] text-champagne-light/70">
        {lineage}
      </motion.p>
      <motion.p variants={fadeUp} className="mt-1 text-xs text-ivory/50">
        {home}
      </motion.p>
      <motion.p variants={fadeUp} className="mt-5 max-w-xs font-display text-lg italic leading-relaxed text-ivory/80">
        {note}
      </motion.p>
    </motion.div>
  );
}

/**
 * Movement III — The Couple. The illustrated portrait at centre, the two
 * lives that meet on either side.
 */
export function CoupleIntroduction() {
  return (
    <Chapter id="couple" tone="night">
      {/* foliage-green wash to nod at Sabyasachi's earthy palette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_120%,rgba(28,92,88,0.18),transparent_60%)]" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <ChapterHeading
          eyebrow="Movement III"
          title={<span className="text-ivory">The Two of Us</span>}
          intro={verses.coupleVerse}
          tone="ivory"
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
          <div className="order-2 lg:order-1">
            <Bio
              name={couple.bride.first}
              lineage={couple.bride.lineage}
              home={couple.bride.home}
              note={couple.bride.note}
              align="right"
            />
          </div>

          <div className="order-1 flex flex-col items-center lg:order-2">
            <FilmArch
              clip="couple"
              tone="night"
              maxWidth="max-w-[17rem] sm:max-w-xs"
              caption="Sweety &amp; Shyam"
            />
            <Sparkle className="mt-6 h-5 w-5 animate-pulseGlow text-champagne" />
          </div>

          <div className="order-3">
            <Bio
              name={couple.groom.first}
              lineage={couple.groom.lineage}
              home={couple.groom.home}
              note={couple.groom.note}
              align="left"
            />
          </div>
        </div>
      </div>
    </Chapter>
  );
}
