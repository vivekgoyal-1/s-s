"use client";

import { useExperience } from "@/components/ui/ExperienceProvider";
import { Monogram, Om } from "@/components/ornaments/Glyphs";
import { couple, weddingDate, blessingLine } from "@/lib/content";

export function Footer() {
  const { scrollTo } = useExperience();

  return (
    <footer className="relative overflow-hidden bg-night-deep py-16 text-center text-ivory">
      <div className="mx-auto h-px w-2/3 max-w-md bg-gold-line" />

      <div className="relative mx-auto mt-12 flex max-w-xl flex-col items-center px-6">
        <Om className="text-2xl opacity-80" />
        <p className="mt-5 font-deva text-xs tracking-[0.22em] text-champagne-light/60">
          {blessingLine}
        </p>

        <button
          onClick={() => scrollTo(0)}
          aria-label="Return to the beginning"
          className="mt-7 transition-transform hover:scale-110"
        >
          <Monogram className="text-4xl" />
        </button>

        <p className="mt-6 font-script text-5xl text-gold-foil">
          {couple.bride.first} &amp; {couple.groom.first}
        </p>
        <p className="mt-3 font-serif text-sm tracking-[0.3em] text-ivory/80">
          {weddingDate.short}
        </p>
        <p className="mt-1 text-sm text-ivory/55">RTC Palace · Bhiwani, Haryana</p>

        <p className="mt-8 max-w-xs text-xs leading-relaxed text-ivory/45">
          Your presence is the blessing we cherish most.
        </p>

        <p className="mt-10 flex items-center gap-2 font-display text-base italic text-champagne-light/70">
          Created by Vivek
          <span className="text-amber-glow">♥</span>
          with love, for my sister Sweety
        </p>

        <p className="mt-5 font-serif text-[0.58rem] uppercase tracking-[0.24em] text-champagne-light/40">
          Crafted with devotion · {couple.hashtag}
        </p>
      </div>
    </footer>
  );
}
