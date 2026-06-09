"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Chapter } from "@/components/ui/Chapter";
import { GoldParticles } from "@/components/effects/GoldParticles";
import { Om, Monogram, Sparkle } from "@/components/ornaments/Glyphs";
import { Divider } from "@/components/ornaments/Divider";
import { seedBlessings, couple, verses, type Blessing } from "@/lib/content";
import { fadeUp, stagger, viewportSoft, easeLux } from "@/lib/motion";
import { cn } from "@/lib/utils";

const STORE = "ss-blessings";

/** A single glowing sky-lantern carrying a guest's blessing. */
function Lantern({
  blessing,
  index,
  onSelect,
}: {
  blessing: Blessing;
  index: number;
  onSelect: () => void;
}) {
  const left = 6 + ((index * 37) % 88);
  const dur = 6 + (index % 5);
  const delay = (index % 7) * 0.4;
  const scale = 0.78 + ((index * 13) % 40) / 100;

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      className="absolute flex flex-col items-center"
      style={{ left: `${left}%`, bottom: `${8 + ((index * 19) % 64)}%`, scale }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay: delay * 0.5, ease: easeLux }}
    >
      <motion.span
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay }}
        className="flex flex-col items-center"
      >
        <span className="relative block h-9 w-7 rounded-[40%_40%_45%_45%] bg-gradient-to-b from-amber-glow via-amber to-maroon shadow-[0_0_22px_rgba(233,168,90,0.7)]">
          <span className="absolute inset-x-1.5 top-0 h-1 rounded-t bg-champagne/70" />
          <span className="absolute inset-x-2 -bottom-1 h-1 rounded-b bg-maroon-deep" />
          <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ivory/80 blur-[2px]" />
        </span>
        <span className="mt-2 max-w-[5rem] truncate font-serif text-[0.55rem] uppercase tracking-[0.16em] text-champagne-light/70">
          {blessing.name}
        </span>
      </motion.span>
    </motion.button>
  );
}

/**
 * The closing movement — Final Blessings. Guests light a lantern for the
 * couple; it rises to join the sky of everyone's wishes.
 */
export function ClosingLanterns() {
  const [userBlessings, setUserBlessings] = useState<Blessing[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [selected, setSelected] = useState<Blessing | null>(null);
  const [released, setReleased] = useState(false);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORE) || "[]");
      if (Array.isArray(stored)) setUserBlessings(stored);
    } catch {
      /* ignore */
    }
  }, []);

  const all = useMemo(
    () => [...seedBlessings, ...userBlessings],
    [userBlessings]
  );

  const release = () => {
    if (name.trim().length < 2 || message.trim().length < 2) return;
    const entry: Blessing = { name: name.trim(), from: "with love", message: message.trim() };
    const next = [...userBlessings, entry];
    setUserBlessings(next);
    try {
      localStorage.setItem(STORE, JSON.stringify(next));
    } catch {
      /* ignore */
    }
    setName("");
    setMessage("");
    setReleased(true);
    setTimeout(() => setReleased(false), 4200);
  };

  return (
    <Chapter id="finale" tone="night" pad={false} className="overflow-hidden">
      {/* deep night sky */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#0B0608_0%,#1A0907_45%,#2A120F_100%)]" />
      {/* stars */}
      <div className="absolute inset-0 opacity-70">
        {Array.from({ length: 60 }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-ivory"
            style={{
              left: `${(i * 53) % 100}%`,
              top: `${(i * 29) % 100}%`,
              width: i % 5 === 0 ? 2.5 : 1.4,
              height: i % 5 === 0 ? 2.5 : 1.4,
              opacity: 0.3 + ((i * 7) % 50) / 100,
            }}
          />
        ))}
      </div>
      <GoldParticles variant="dust" density={0.00006} />

      {/* The sky of lanterns */}
      <div className="relative h-[62vh] min-h-[420px] w-full">
        {all.slice(-14).map((b, i) => (
          <Lantern key={`${b.name}-${i}`} blessing={b} index={i} onSelect={() => setSelected(b)} />
        ))}
      </div>

      {/* Heading + release form */}
      <motion.div
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={viewportSoft}
        className="relative z-10 mx-auto -mt-12 max-w-xl px-6 pb-28 text-center"
      >
        <motion.div variants={fadeUp}>
          <Om className="text-3xl" />
        </motion.div>
        <motion.p variants={fadeUp} className="eyebrow mt-5 text-champagne-light/80">
          Final Blessings
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="mt-3 font-display text-5xl font-light text-gold-foil text-shadow-night sm:text-6xl"
        >
          Light the Sky
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-4 font-display text-lg italic text-ivory/75">
          Send a lantern of love for {couple.bride.first} &amp; {couple.groom.first}.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-9 space-y-5 rounded-sm border border-champagne/25 bg-night/40 p-6 backdrop-blur-md"
        >
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full border-b border-champagne/25 bg-transparent pb-2 text-center font-display text-xl text-ivory outline-none placeholder:text-ivory/40 focus:border-champagne"
          />
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={2}
            placeholder="Your blessing…"
            className="w-full resize-none border-b border-champagne/25 bg-transparent pb-2 text-center font-display text-lg italic text-ivory outline-none placeholder:text-ivory/40 focus:border-champagne"
          />
          <button
            type="button"
            onClick={release}
            className="group inline-flex items-center gap-3 rounded-full bg-gold-foil px-8 py-3.5 font-serif text-sm uppercase tracking-[0.2em] text-maroon-deep shadow-gold transition-transform hover:scale-[1.03]"
          >
            <Sparkle className="h-3.5 w-3.5 text-maroon-deep" />
            Release your lantern
          </button>
        </motion.div>

        <AnimatePresence>
          {released && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-5 font-script text-2xl text-amber-glow"
            >
              Your blessing now lights the sky ✦
            </motion.p>
          )}
        </AnimatePresence>

        <motion.div variants={fadeUp} className="mt-16">
          <Divider width={220} />
          <p className="mt-10 font-script text-4xl text-gold-foil sm:text-5xl">{verses.closing}</p>
          <div className="mt-8 flex flex-col items-center gap-2">
            <Monogram className="text-3xl" />
            <p className="font-display text-2xl text-ivory">
              {couple.bride.first} &amp; {couple.groom.first}
            </p>
            <p className="eyebrow text-champagne-light/70">{couple.hashtag}</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Selected blessing reader */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[55] grid place-items-center bg-night-deep/70 p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.5, ease: easeLux }}
              onClick={(e) => e.stopPropagation()}
              className={cn(
                "relative max-w-sm rounded-sm border border-champagne/30 bg-night-radial p-8 text-center shadow-card"
              )}
            >
              <Sparkle className="mx-auto h-5 w-5 text-amber-glow" />
              <p className="mt-5 font-display text-xl italic leading-relaxed text-ivory">
                &ldquo;{selected.message}&rdquo;
              </p>
              <div className="mt-6">
                <Divider width={120} animate={false} />
              </div>
              <p className="mt-5 font-script text-3xl text-gold-foil">{selected.name}</p>
              <p className="eyebrow mt-1 text-champagne-light/60">{selected.from}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Chapter>
  );
}
