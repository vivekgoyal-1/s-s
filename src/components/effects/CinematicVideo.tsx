"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { media, type MediaKey } from "@/lib/assets";
import { cn } from "@/lib/utils";

/**
 * The footage engine. By default a silent, looping clip that plays only
 * while in view (IntersectionObserver) and pauses when scrolled past —
 * gentle on battery and bandwidth. With `interactive`, it becomes a
 * click-to-play film with sound and native controls.
 */
export function CinematicVideo({
  clip,
  src,
  poster,
  className,
  videoClassName,
  objectPosition = "center",
  loop = true,
  autoPlayInView = true,
  interactive = false,
  priority = false,
  overlayClassName,
  onSoundStart,
  onSoundEnd,
}: {
  clip?: MediaKey;
  src?: string;
  poster?: string;
  className?: string;
  videoClassName?: string;
  objectPosition?: string;
  loop?: boolean;
  autoPlayInView?: boolean;
  interactive?: boolean;
  priority?: boolean;
  overlayClassName?: string;
  onSoundStart?: () => void;
  onSoundEnd?: () => void;
}) {
  const conf = clip ? media[clip] : undefined;
  const resolvedSrc = src ?? conf?.src ?? "";
  const resolvedPoster = poster ?? conf?.poster;

  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (interactive || !autoPlayInView) return;
    const el = videoRef.current;
    const wrap = wrapRef.current;
    if (!el || !wrap) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (el.preload === "none") el.preload = "auto";
          el.play().then(() => setPlaying(true)).catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(wrap);
    return () => io.disconnect();
  }, [interactive, autoPlayInView]);

  const startWithSound = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = false;
    el.controls = true;
    el.play()
      .then(() => {
        setPlaying(true);
        onSoundStart?.();
      })
      .catch(() => {});
  };

  return (
    <div ref={wrapRef} className={cn("relative h-full w-full overflow-hidden", className)}>
      <video
        ref={videoRef}
        className={cn("h-full w-full object-cover", videoClassName)}
        style={{ objectPosition }}
        poster={resolvedPoster}
        muted={!interactive}
        loop={loop}
        playsInline
        preload={priority ? "auto" : "none"}
        controlsList="nodownload noplaybackrate"
        disablePictureInPicture
        onEnded={interactive ? () => onSoundEnd?.() : undefined}
        onPause={interactive ? () => onSoundEnd?.() : undefined}
      >
        <source src={resolvedSrc} type="video/mp4" />
      </video>

      {/* Click-to-play affordance for the sound film */}
      {interactive && (
        <AnimatePresence>
          {!playing && (
            <motion.button
              type="button"
              onClick={startWithSound}
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className={cn(
                "group absolute inset-0 grid place-items-center bg-night-deep/30",
                overlayClassName
              )}
              aria-label="Play the invitation film"
            >
              <span className="relative grid h-20 w-20 place-items-center rounded-full border border-champagne/70 bg-night/30 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
                <span className="absolute inset-0 animate-pulseGlow rounded-full shadow-glow" />
                <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-champagne-light" aria-hidden>
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
