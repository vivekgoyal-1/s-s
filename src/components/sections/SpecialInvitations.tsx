"use client";

import { motion } from "framer-motion";
import { Chapter, ChapterHeading } from "@/components/ui/Chapter";
import { FilmArch } from "@/components/ui/FilmArch";
import { LampName } from "@/components/ui/LampName";
import { Reveal } from "@/components/effects/Reveal";
import { Divider } from "@/components/ornaments/Divider";
import { Sparkle } from "@/components/ornaments/Glyphs";
import { specialInvitation, compliments } from "@/lib/content";
import { stagger, fadeUp, viewportSoft } from "@/lib/motion";

/**
 * Movement VII — A Special Invitation. The young hearts of the family who
 * await you, and the warm compliments of her brothers.
 */
export function SpecialInvitations() {
  return (
    <Chapter id="special" tone="ivory">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <ChapterHeading
          eyebrow="Movement VII"
          title="A Special Invitation"
          intro={specialInvitation.intro}
        />

        <div className="mt-16 flex flex-col items-center gap-16">
          <FilmArch clip="specialInvite" caption="With love &amp; excitement" />

          <motion.div
            variants={stagger(0.16)}
            initial="hidden"
            whileInView="show"
            viewport={viewportSoft}
            className="grid w-full max-w-2xl grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-4"
          >
            {specialInvitation.names.map((name) => (
              <LampName key={name} name={name} tone="ivory" />
            ))}
          </motion.div>

          {/* Compliments */}
          <Reveal className="flex w-full flex-col items-center" amount={0.3}>
            <Divider width={200} />
            <p className="eyebrow mt-10 text-maroon/60">{compliments.intro}</p>
            <motion.div
              variants={stagger(0.12)}
              initial="hidden"
              whileInView="show"
              viewport={viewportSoft}
              className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
            >
              {compliments.names.map((name, i) => (
                <motion.span
                  key={name}
                  variants={fadeUp}
                  className="flex items-center gap-6 font-display text-2xl text-maroon-deep sm:text-3xl"
                >
                  {i > 0 && <Sparkle className="h-3 w-3 text-champagne" />}
                  {name}
                </motion.span>
              ))}
            </motion.div>
          </Reveal>
        </div>
      </div>
    </Chapter>
  );
}
