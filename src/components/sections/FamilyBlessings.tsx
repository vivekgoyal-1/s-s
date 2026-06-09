"use client";

import { motion } from "framer-motion";
import { Chapter, ChapterHeading } from "@/components/ui/Chapter";
import { FilmArch } from "@/components/ui/FilmArch";
import { LampName } from "@/components/ui/LampName";
import { GoldParticles } from "@/components/effects/GoldParticles";
import { Reveal } from "@/components/effects/Reveal";
import { familyBlessings } from "@/lib/content";
import { stagger, viewportSoft } from "@/lib/motion";

/**
 * Movement VI — With Their Blessings. The elders of the family, lit like
 * lamps; the blessings film at the heart of a candlelit court.
 */
export function FamilyBlessings() {
  return (
    <Chapter id="blessings" tone="night">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_80%_at_50%_0%,rgba(233,168,90,0.14),transparent_55%)]" />
      <GoldParticles variant="dust" density={0.00006} />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <ChapterHeading
          eyebrow="Movement VI"
          title={<span className="text-ivory">With Their Blessings</span>}
          intro={
            <span className="text-ivory/80">
              Every union is held aloft by those who came before. We bow, with
              gratitude, to our elders.
            </span>
          }
          tone="ivory"
        />

        <div className="mt-16 flex flex-col items-center gap-14">
          <FilmArch
            clip="blessings"
            tone="night"
            maxWidth="max-w-[18rem] sm:max-w-sm"
            caption={familyBlessings.intro}
          />

          <motion.div
            variants={stagger(0.2)}
            initial="hidden"
            whileInView="show"
            viewport={viewportSoft}
            className="flex flex-wrap items-start justify-center gap-12 sm:gap-20"
          >
            {familyBlessings.elders.map((name) => (
              <LampName key={name} name={name} tone="night" />
            ))}
          </motion.div>

          <Reveal className="text-center">
            <p className="font-script text-3xl text-gold-foil sm:text-4xl">
              {familyBlessings.closing}
            </p>
          </Reveal>
        </div>
      </div>
    </Chapter>
  );
}
