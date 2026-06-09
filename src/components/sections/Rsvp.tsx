"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Chapter, ChapterHeading } from "@/components/ui/Chapter";
import { Sparkle, Monogram } from "@/components/ornaments/Glyphs";
import { Divider } from "@/components/ornaments/Divider";
import { rsvpEvents, couple } from "@/lib/content";
import { easeLux } from "@/lib/motion";
import { cn } from "@/lib/utils";

const RSVP_WHATSAPP = "919992196557"; // Sh. Radhey Shyam Goyal

export function Rsvp() {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<null | boolean>(null);
  const [guests, setGuests] = useState(2);
  const [picked, setPicked] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const toggleEvent = (ev: string) =>
    setPicked((p) => (p.includes(ev) ? p.filter((x) => x !== ev) : [...p, ev]));

  const valid = name.trim().length > 1 && attending !== null;

  const save = () => {
    if (!valid) return;
    try {
      const entry = { name, attending, guests, picked, message, at: new Date().toISOString() };
      const prev = JSON.parse(localStorage.getItem("ss-rsvp") || "[]");
      localStorage.setItem("ss-rsvp", JSON.stringify([...prev, entry]));
    } catch {
      /* ignore storage errors */
    }
    setSent(true);
  };

  const whatsappHref = () => {
    const lines = [
      `RSVP for Sweety & Shyam's wedding`,
      `Name: ${name}`,
      attending ? `Joyfully attending — ${guests} guest(s)` : `Regretfully unable to attend`,
      picked.length ? `Events: ${picked.join(", ")}` : "",
      message ? `Message: ${message}` : "",
    ].filter(Boolean);
    return `https://wa.me/${RSVP_WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <Chapter id="rsvp" tone="ivory">
      <div className="mx-auto max-w-2xl px-5 sm:px-8">
        <ChapterHeading
          eyebrow="Movement VIII"
          title="Will You Grace Us?"
          intro="Your presence would be the greatest blessing. Kindly let us know."
        />

        <div className="relative mt-14 overflow-hidden rounded-sm border border-champagne/30 bg-pearl/80 p-7 shadow-card backdrop-blur sm:p-10">
          <AnimatePresence mode="wait">
            {!sent ? (
              <motion.div
                key="form"
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="space-y-9"
              >
                {/* Name */}
                <Field label="Your name">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. The Sharma Family"
                    className="w-full border-b border-maroon/20 bg-transparent pb-2 font-display text-2xl text-maroon-deep outline-none placeholder:text-ink-faint/60 focus:border-champagne"
                  />
                </Field>

                {/* Attendance */}
                <Field label="Will you join the celebration?">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Choice active={attending === true} onClick={() => setAttending(true)}>
                      Joyfully Accepts
                    </Choice>
                    <Choice active={attending === false} onClick={() => setAttending(false)}>
                      Regretfully Declines
                    </Choice>
                  </div>
                </Field>

                <AnimatePresence>
                  {attending && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.5, ease: easeLux }}
                      className="space-y-9 overflow-hidden"
                    >
                      {/* Guests */}
                      <Field label="How many will attend?">
                        <div className="flex items-center gap-5">
                          <Stepper onClick={() => setGuests((g) => Math.max(1, g - 1))}>−</Stepper>
                          <span className="w-10 text-center font-display text-3xl text-maroon-deep">
                            {guests}
                          </span>
                          <Stepper onClick={() => setGuests((g) => Math.min(20, g + 1))}>+</Stepper>
                        </div>
                      </Field>

                      {/* Events */}
                      <Field label="Which celebrations? (optional)">
                        <div className="flex flex-wrap gap-2.5">
                          {rsvpEvents.map((ev) => (
                            <button
                              key={ev}
                              type="button"
                              onClick={() => toggleEvent(ev)}
                              className={cn(
                                "rounded-full border px-4 py-2 text-sm transition-colors",
                                picked.includes(ev)
                                  ? "border-champagne bg-gold-foil text-maroon-deep"
                                  : "border-maroon/20 text-ink-soft hover:border-champagne"
                              )}
                            >
                              {ev}
                            </button>
                          ))}
                        </div>
                      </Field>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Message */}
                <Field label="A blessing for the couple (optional)">
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={2}
                    placeholder="Write a few words of love…"
                    className="w-full resize-none border-b border-maroon/20 bg-transparent pb-2 font-display text-lg italic text-ink outline-none placeholder:text-ink-faint/60 focus:border-champagne"
                  />
                </Field>

                <button
                  type="button"
                  disabled={!valid}
                  onClick={save}
                  className={cn(
                    "group flex w-full items-center justify-center gap-3 rounded-full px-8 py-4 font-serif text-sm uppercase tracking-[0.2em] transition-all",
                    valid
                      ? "bg-maroon-deep text-ivory hover:bg-maroon"
                      : "cursor-not-allowed bg-maroon/20 text-maroon/40"
                  )}
                >
                  <Sparkle className="h-3.5 w-3.5 text-champagne-light" />
                  Send with love
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="thanks"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: easeLux }}
                className="flex flex-col items-center py-6 text-center"
              >
                <Monogram className="text-4xl" />
                <h3 className="mt-6 font-display text-4xl text-maroon-deep">
                  {attending ? "We can't wait!" : "We'll miss you"}
                </h3>
                <p className="mt-3 max-w-sm text-ink-soft">
                  {attending
                    ? `Thank you, ${name.split(" ")[0]}. Your seat at the celebration is saved with love.`
                    : `Thank you for letting us know, ${name.split(" ")[0]}. You'll be in our hearts that day.`}
                </p>
                <div className="my-7">
                  <Divider width={180} />
                </div>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full bg-gold-foil px-7 py-3 text-sm font-medium text-maroon-deep shadow-gold transition-transform hover:scale-[1.03]"
                >
                  Send my RSVP to the family
                </a>
                <button
                  onClick={() => setSent(false)}
                  className="mt-4 text-xs uppercase tracking-[0.2em] text-maroon/50 underline-offset-4 hover:underline"
                >
                  Edit my response
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Chapter>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow mb-3 block text-maroon/70">{label}</span>
      {children}
    </label>
  );
}

function Choice({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-sm border px-5 py-4 font-display text-lg transition-all",
        active
          ? "border-champagne bg-gold-foil text-maroon-deep shadow-gold"
          : "border-maroon/20 text-ink-soft hover:border-champagne"
      )}
    >
      {children}
    </button>
  );
}

function Stepper({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="grid h-11 w-11 place-items-center rounded-full border border-maroon/25 text-2xl text-maroon transition-colors hover:border-champagne hover:bg-gold-foil/20"
    >
      {children}
    </button>
  );
}
