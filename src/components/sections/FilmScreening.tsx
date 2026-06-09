"use client";

import { motion } from "framer-motion";
import { Chapter } from "@/components/ui/Chapter";
import { ArchFrame } from "@/components/ornaments/ArchFrame";
import { CinematicVideo } from "@/components/effects/CinematicVideo";
import { GoldParticles } from "@/components/effects/GoldParticles";
import { Om, Sparkle } from "@/components/ornaments/Glyphs";
import { Divider } from "@/components/ornaments/Divider";
import { useExperience } from "@/components/ui/ExperienceProvider";
import { scaleIn, fadeUp, stagger, viewportSoft } from "@/lib/motion";

/**
 * Intermission — the complete invitation film, with sound. Playing it gently
 * dims the score so the film can speak for itself.
 */
export function FilmScreening() {
  const { duck } = useExperience();

  return (
    <Chapter id="film" tone="night" className="overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_50%,rgba(110,36,29,0.35),transparent_60%)]" />
      <GoldParticles variant="dust" density={0.00004} />

      <motion.div
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={viewportSoft}
        className="relative mx-auto flex max-w-3xl flex-col items-center px-6 text-center"
      >
        <motion.div variants={fadeUp}>
          <Om className="text-3xl" />
        </motion.div>
        <motion.p variants={fadeUp} className="eyebrow mt-5 text-champagne-light/80">
          Intermission
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="mt-4 font-display text-5xl font-light text-gold-foil text-shadow-night sm:text-6xl"
        >
          The Invitation Film
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-4 max-w-md font-display text-lg italic text-ivory/75">
          Dim the lights, turn up the sound — and let the story play.
        </motion.p>

        <motion.div variants={scaleIn} className="relative mt-12 w-full max-w-xs">
          <div className="absolute -inset-8 -z-10 rounded-[40%] bg-amber-glow/15 blur-3xl" />
          <ArchFrame ratio="9 / 16" border={3}>
            <CinematicVideo
              clip="filmFull"
              interactive
              autoPlayInView={false}
              onSoundStart={() => duck(true)}
              onSoundEnd={() => duck(false)}
            />
          </ArchFrame>
          <Sparkle className="absolute -right-3 top-10 h-4 w-4 text-champagne/70" />
        </motion.div>

        <motion.div variants={fadeUp} className="mt-12">
          <Divider width={200} />
        </motion.div>
      </motion.div>
    </Chapter>
  );
}
