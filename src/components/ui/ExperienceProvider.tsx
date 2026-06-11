"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import { soundtrack } from "@/lib/assets";

type Experience = {
  entered: boolean;
  enter: (withSound?: boolean) => void;
  soundOn: boolean;
  toggleSound: () => void;
  scrollTo: (target: string | number) => void;
  /** Temporarily pause the score (e.g. while the full film plays) and resume after. */
  duck: (active: boolean) => void;
};

const Ctx = createContext<Experience | null>(null);

export function useExperience() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useExperience must be used within ExperienceProvider");
  return ctx;
}

const VOLUME = 0.5;

export function ExperienceProvider({ children }: { children: React.ReactNode }) {
  const [entered, setEntered] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);
  const duckedRef = useRef(false);

  /* Lock the document until the guest enters */
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("gate-locked", !entered);
    return () => root.classList.remove("gate-locked");
  }, [entered]);

  /* Buttery inertia scrolling (the award-winning "expensive" feel) */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.stop();
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (entered) lenis.start();
    else lenis.stop();
  }, [entered]);

  /* Recurring "peek" once the gates have opened — every few seconds the page
     dips down to reveal a sliver of the next chapter and settles back in one
     continuous sine-wave motion, hinting that the story continues below.
     Stops for good the moment the guest scrolls on their own. */
  useEffect(() => {
    if (!entered) return;
    const lenis = lenisRef.current;
    if (!lenis) return;

    const PEEK_PX = 170;
    const PEEK_MS = 2600;
    const REST_MS = 3000;

    let cancelled = false;
    let raf = 0;
    let timer = 0;

    const cancel = () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
    window.addEventListener("wheel", cancel, { passive: true });
    window.addEventListener("touchstart", cancel, { passive: true });
    window.addEventListener("pointerdown", cancel, { passive: true });
    window.addEventListener("keydown", cancel);

    const peek = () => {
      if (cancelled || window.scrollY > 2) return;
      let start = 0;
      const frame = (now: number) => {
        if (cancelled) return;
        if (!start) start = now;
        const t = Math.min((now - start) / PEEK_MS, 1);
        // full sine wave: starts, bottoms out, and ends with zero velocity
        const y = (PEEK_PX * (1 - Math.cos(2 * Math.PI * t))) / 2;
        lenis.scrollTo(y, { immediate: true });
        if (t < 1) {
          raf = requestAnimationFrame(frame);
        } else {
          timer = window.setTimeout(peek, REST_MS);
        }
      };
      raf = requestAnimationFrame(frame);
    };

    timer = window.setTimeout(peek, REST_MS);

    return () => {
      cancel();
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("pointerdown", cancel);
      window.removeEventListener("keydown", cancel);
    };
  }, [entered]);

  const fade = useCallback((to: number, onDone?: () => void) => {
    const a = audioRef.current;
    if (!a) return;
    if (fadeRef.current) window.clearInterval(fadeRef.current);
    fadeRef.current = window.setInterval(() => {
      const diff = to - a.volume;
      if (Math.abs(diff) < 0.04) {
        a.volume = Math.max(0, Math.min(1, to));
        if (fadeRef.current) window.clearInterval(fadeRef.current);
        onDone?.();
      } else {
        a.volume = Math.max(0, Math.min(1, a.volume + Math.sign(diff) * 0.04));
      }
    }, 80);
  }, []);

  const playAudio = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    a.volume = 0;
    a.play()
      .then(() => fade(VOLUME))
      .catch(() => {});
  }, [fade]);

  const enter = useCallback(
    (withSound = true) => {
      setEntered(true);
      if (withSound) {
        setSoundOn(true);
        playAudio();
      }
    },
    [playAudio]
  );

  const toggleSound = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    if (soundOn) {
      fade(0, () => a.pause());
      setSoundOn(false);
    } else {
      a.play()
        .then(() => fade(VOLUME))
        .catch(() => {});
      setSoundOn(true);
    }
  }, [soundOn, fade]);

  const scrollTo = useCallback((target: string | number) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(target, { offset: -10, duration: 1.6 });
    } else if (typeof target === "string") {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: target, behavior: "smooth" });
    }
  }, []);

  const duck = useCallback(
    (active: boolean) => {
      const a = audioRef.current;
      if (!a) return;
      if (active) {
        if (soundOn && !a.paused) {
          duckedRef.current = true;
          fade(0, () => a.pause());
        }
      } else if (duckedRef.current) {
        duckedRef.current = false;
        a.play()
          .then(() => fade(VOLUME))
          .catch(() => {});
      }
    },
    [soundOn, fade]
  );

  return (
    <Ctx.Provider value={{ entered, enter, soundOn, toggleSound, scrollTo, duck }}>
      {children}
      <audio ref={audioRef} loop preload="auto" aria-hidden>
        <source src={soundtrack} type="audio/mpeg" />
      </audio>
    </Ctx.Provider>
  );
}
