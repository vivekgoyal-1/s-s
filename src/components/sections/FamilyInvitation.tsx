"use client";

import { motion } from "framer-motion";
import { Chapter, ChapterHeading } from "@/components/ui/Chapter";
import { FilmArch } from "@/components/ui/FilmArch";
import { CardArtifact } from "@/components/ui/CardArtifact";
import { Reveal } from "@/components/effects/Reveal";
import { Divider } from "@/components/ornaments/Divider";
import { Om } from "@/components/ornaments/Glyphs";
import { couple, verses } from "@/lib/content";
import { cardImages } from "@/lib/assets";
import { fadeUp, stagger, viewportSoft } from "@/lib/motion";

/**
 * Movement II — The Invitation. Both families request your presence.
 * The "Goyal family invites you" film leads; the formal wording and the
 * real card sit beside it.
 */
export function FamilyInvitation() {
  return (
    <Chapter id="invitation" tone="ivory">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ChapterHeading
          eyebrow="Movement II"
          title="The Invitation"
          intro={verses.invitationVerse}
        />

        <div className="mt-16 grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* The film */}
          <FilmArch clip="familyInvite" caption="The Goyal family · cordially invites you" />

          {/* The engraved wording */}
          <motion.div
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewportSoft}
            className="text-center lg:text-left"
          >
            <motion.div variants={fadeUp} className="flex justify-center lg:justify-start">
              <Om className="text-2xl" />
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mt-5 font-serif text-sm uppercase tracking-[0.2em] text-maroon/70"
            >
              Together with their families
            </motion.p>

            <motion.div variants={fadeUp} className="mt-6 space-y-1 text-ink-soft">
              <p className="font-display text-xl text-maroon-deep">
                Sh. Radhey Shyam &amp; Smt. Madhu Goyal
              </p>
              <p className="text-sm italic">request the honour of your presence at the wedding of their beloved daughter</p>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="my-6 font-script text-5xl leading-none text-gold-foil sm:text-6xl"
            >
              {couple.bride.first} &amp; {couple.groom.first}
            </motion.p>

            <motion.div variants={fadeUp} className="space-y-1 text-ink-soft">
              <p className="text-sm italic">son of</p>
              <p className="font-display text-xl text-maroon-deep">
                Sh. Naresh &amp; Smt. Rekha Singhal
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 flex justify-center lg:justify-start">
              <Divider width={200} animate={false} />
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mt-6 font-display text-lg italic text-ink"
            >
              Monday, the 22<sup>nd</sup> of June, 2026 — at RTC&nbsp;Palace, Bhiwani.
            </motion.p>
          </motion.div>
        </div>

        {/* The real card, as a kept artifact */}
        <Reveal className="mt-24 flex flex-col items-center" amount={0.2}>
          <p className="eyebrow mb-8 text-maroon/60">Turn it over in your hands</p>
          <div className="grid w-full max-w-3xl gap-10 sm:grid-cols-2">
            <CardArtifact
              src={cardImages.invitation}
              alt="The wedding invitation of Sweety and Shyam"
              caption="The Invitation"
            />
            <CardArtifact
              src={cardImages.functions}
              alt="Functions and ceremonies card"
              caption="Functions &amp; Ceremonies"
            />
          </div>
        </Reveal>
      </div>
    </Chapter>
  );
}
