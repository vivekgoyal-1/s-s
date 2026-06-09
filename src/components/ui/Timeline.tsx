"use client";

import { motion } from "framer-motion";
import { Chapter, MovementMark } from "@/components/ui/Chapter";
import { FilmArch } from "@/components/ui/FilmArch";
import { CinematicVideo } from "@/components/effects/CinematicVideo";
import { EventIcon } from "@/components/ornaments/EventIcon";
import { Divider } from "@/components/ornaments/Divider";
import { GoldParticles } from "@/components/effects/GoldParticles";
import type { WeddingDay } from "@/lib/content";
import type { MediaKey } from "@/lib/assets";
import { fadeUp, fadeUpSm, stagger, viewportSoft, easeLux } from "@/lib/motion";
import { cn } from "@/lib/utils";

function EventRow({
  time,
  title,
  blurb,
  icon,
  feature,
  film,
  tone,
}: WeddingDay["events"][number] & { film?: MediaKey; tone: "ivory" | "night" }) {
  const isNight = tone === "night";
  return (
    <motion.li variants={fadeUpSm} className="relative pl-[68px]">
      {/* node */}
      <span
        className={cn(
          "absolute left-0 top-0 grid h-[54px] w-[54px] place-items-center rounded-full border",
          isNight
            ? "border-champagne/50 bg-night/60 text-champagne-light"
            : "border-champagne/50 bg-pearl text-maroon"
        )}
      >
        <span className="absolute inset-0 rounded-full bg-gold-foil opacity-10" />
        <EventIcon name={icon} className="h-6 w-6" />
      </span>

      <div className="pb-12">
        <time
          className={cn(
            "font-serif text-xs uppercase tracking-[0.24em]",
            isNight ? "text-champagne-light/80" : "text-maroon/70"
          )}
        >
          {time}
        </time>
        <h3
          className={cn(
            "mt-1 font-display text-3xl font-light leading-tight sm:text-4xl",
            feature && "text-gold-foil",
            !feature && (isNight ? "text-ivory" : "text-maroon-deep")
          )}
        >
          {title}
        </h3>
        <p
          className={cn(
            "mt-2 max-w-md font-display text-base italic leading-relaxed",
            isNight ? "text-ivory/70" : "text-ink-soft"
          )}
        >
          {blurb}
        </p>

        {film && (
          <div className="mt-6 max-w-[15rem]">
            <FilmArch clip={film} tone={tone} maxWidth="max-w-[15rem]" float={false} />
          </div>
        )}
      </div>
    </motion.li>
  );
}

/**
 * A full day of the celebration, rendered as a cinematic chapter: a video
 * banner with the day & venue, then a vertical rail of rituals.
 */
export function DayChapter({
  id,
  day,
  movement,
  tone = "ivory",
  bannerClip,
  films = {},
}: {
  id: string;
  day: WeddingDay;
  movement: string;
  tone?: "ivory" | "night";
  bannerClip?: MediaKey;
  films?: Partial<Record<string, MediaKey>>;
}) {
  const isNight = tone === "night";

  return (
    <Chapter id={id} tone={tone} pad={false}>
      {/* ── Banner ── */}
      <div className="relative h-[52vh] min-h-[360px] w-full overflow-hidden bg-night-deep">
        {bannerClip ? (
          <CinematicVideo clip={bannerClip} videoClassName="scale-105" />
        ) : (
          <div className="absolute inset-0 bg-night-radial" />
        )}
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-b from-night-deep/85 via-night-deep/45",
            isNight ? "to-night-deep" : "to-ivory"
          )}
        />
        <GoldParticles variant="dust" density={0.00005} />

        {/* minimal banner mark — the big title lives below, on a clean ground */}
        <motion.div
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewportSoft}
          className="relative z-10 flex h-full flex-col items-center justify-end px-6 pb-9 text-center"
        >
          <MovementMark index={movement} label={`${day.weekday} · ${day.date}`} tone="ivory" />
        </motion.div>
      </div>

      {/* ── Title + Venue band ── */}
      <div className={cn("relative", isNight ? "bg-night-radial" : "bg-ivory-radial")}>
        <motion.div
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewportSoft}
          className="mx-auto max-w-2xl px-6 pt-16 text-center"
        >
          <motion.h2
            variants={fadeUp}
            className="font-display text-5xl font-light leading-none text-gold-foil sm:text-7xl"
          >
            {day.label}
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className={cn("eyebrow mt-10", isNight ? "text-champagne-light/70" : "text-maroon/60")}
          >
            The Venue
          </motion.p>
          <motion.p
            variants={fadeUp}
            className={cn(
              "mt-3 font-display text-3xl",
              isNight ? "text-ivory" : "text-maroon-deep"
            )}
          >
            {day.venue.name}
          </motion.p>
          <motion.p variants={fadeUp} className={cn("text-sm", isNight ? "text-ivory/60" : "text-ink-soft")}>
            {day.venue.sub} · {day.venue.city}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-6 flex justify-center">
            <Divider width={180} />
          </motion.div>
        </motion.div>

        {/* ── Event rail ── */}
        <motion.ol
          variants={stagger(0.14)}
          initial="hidden"
          whileInView="show"
          viewport={viewportSoft}
          className="relative mx-auto mt-12 max-w-2xl px-6 pb-24"
        >
          {/* vertical thread */}
          <motion.span
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: easeLux }}
            className="absolute bottom-12 left-[calc(1.5rem+27px)] top-2 w-px origin-top bg-gradient-to-b from-champagne via-champagne/50 to-transparent"
          />
          {day.events.map((ev) => (
            <EventRow key={ev.title} {...ev} tone={tone} film={films[ev.title]} />
          ))}
        </motion.ol>
      </div>
    </Chapter>
  );
}
