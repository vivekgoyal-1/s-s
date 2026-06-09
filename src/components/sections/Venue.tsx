"use client";

import { motion } from "framer-motion";
import { Chapter, ChapterHeading } from "@/components/ui/Chapter";
import { Reveal } from "@/components/effects/Reveal";
import { CornerFrame } from "@/components/ornaments/CornerFlourish";
import { venues, mapEmbed, mapLink, type Venue as VenueType } from "@/lib/content";
import { fadeUp } from "@/lib/motion";

function VenueCard({ venue, index }: { venue: VenueType; index: number }) {
  return (
    <Reveal variants={fadeUp} delay={index * 0.1}>
      <div className="relative overflow-hidden rounded-sm bg-pearl shadow-card">
        <div className="grid md:grid-cols-2">
          {/* Info */}
          <div className="relative p-8 sm:p-10">
            <CornerFrame size={48} inset={10} />
            <span className="inline-block rounded-full border border-champagne/50 px-4 py-1 font-serif text-[0.62rem] uppercase tracking-[0.22em] text-maroon/80">
              {venue.date}
            </span>
            <h3 className="mt-5 font-display text-4xl text-maroon-deep sm:text-5xl">
              {venue.name}
            </h3>
            <p className="mt-2 text-ink-soft">{venue.sub}</p>
            <p className="text-ink-soft">{venue.city}</p>

            <p className="mt-6 font-serif text-[0.66rem] uppercase tracking-[0.2em] text-maroon/60">
              Hosting
            </p>
            <p className="mt-1 font-display text-lg italic text-ink">{venue.hosting}</p>

            <a
              href={mapLink(venue.mapQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-gold-foil px-6 py-3 text-sm font-medium text-maroon-deep shadow-gold transition-transform hover:scale-[1.03]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-maroon-deep" aria-hidden>
                <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" />
              </svg>
              Get Directions
            </a>
          </div>

          {/* Map */}
          <div className="relative min-h-[260px] border-t border-champagne/20 md:border-l md:border-t-0">
            <iframe
              title={`Map to ${venue.name}`}
              src={mapEmbed(venue.mapQuery)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full grayscale-[0.2] sepia-[0.15]"
              style={{ border: 0 }}
            />
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/** A supporting chapter — where the celebration unfolds. */
export function Venue() {
  return (
    <Chapter id="venue" tone="ivory">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <ChapterHeading
          eyebrow="The Setting"
          title="Two Palaces, One Celebration"
          intro="Bhiwani, Haryana — where two families gather to begin a forever."
        />
        <motion.div className="mt-16 flex flex-col gap-10">
          {venues.map((v, i) => (
            <VenueCard key={v.id} venue={v} index={i} />
          ))}
        </motion.div>
      </div>
    </Chapter>
  );
}
