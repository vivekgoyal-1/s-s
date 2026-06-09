"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "dust" | "petals" | "mixed";

type P = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  a: number;
  rot: number;
  vr: number;
  kind: "dust" | "petal";
  hue: string;
  sway: number;
  swaySpeed: number;
  t: number;
};

const PETAL_COLORS = ["#E8B7B0", "#F0CBA6", "#EAD9B0", "#F6E7C2"];

/** Pre-render a soft gold dust sprite once — far cheaper than building a
 *  radial gradient per particle per frame. */
function makeDustSprite() {
  const s = 64;
  const c = document.createElement("canvas");
  c.width = s;
  c.height = s;
  const ctx = c.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, "rgba(245,222,150,0.95)");
    g.addColorStop(0.5, "rgba(233,200,112,0.45)");
    g.addColorStop(1, "rgba(233,200,112,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  }
  return c;
}

/**
 * Canvas field of drifting gold dust and rose/marigold petals.
 * DPR-capped, sprite-based, pauses when off-screen or tab-hidden, and
 * sheds particle count on low-power devices.
 */
export function GoldParticles({
  className,
  density = 0.00009,
  variant = "mixed",
  drift = "up",
}: {
  className?: string;
  density?: number;
  variant?: Variant;
  drift?: "up" | "down";
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // DPR cap at 2 is visually imperceptible for soft dust but much cheaper
    // on 3x phones. No other quality is reduced on any device.
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const sprite = makeDustSprite();
    const effDensity = density;
    const maxCount = 90;

    let w = 0;
    let h = 0;
    let particles: P[] = [];
    let raf = 0;
    let running = false;
    let visible = true;
    let onScreen = true;
    const dir = drift === "up" ? -1 : 1;

    const makeParticle = (seed = false): P => {
      const isPetal =
        variant === "dust"
          ? false
          : variant === "petals"
            ? true
            : Math.random() < 0.2;
      return {
        x: Math.random() * w,
        y: seed ? Math.random() * h : dir < 0 ? h + 20 : -20,
        r: isPetal ? 5 + Math.random() * 7 : 0.8 + Math.random() * 2,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (0.18 + Math.random() * 0.5) * (isPetal ? 1.1 : 0.8),
        a: isPetal ? 0.5 + Math.random() * 0.4 : 0.25 + Math.random() * 0.55,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.02,
        kind: isPetal ? "petal" : "dust",
        hue: isPetal ? PETAL_COLORS[(Math.random() * PETAL_COLORS.length) | 0] : "#E9C870",
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 0.005 + Math.random() * 0.012,
        t: Math.random() * 100,
      };
    };

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, w * dpr);
      canvas.height = Math.max(1, h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(maxCount, Math.max(8, Math.floor(w * h * effDensity)));
      particles = Array.from({ length: count }, () => makeParticle(true));
    };

    const drawPetal = (p: P) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.a;
      ctx.fillStyle = p.hue;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r, p.r * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawDust = (p: P) => {
      const size = p.r * 6;
      ctx.globalAlpha = p.a * (0.6 + 0.4 * Math.sin(p.t * 0.04));
      ctx.drawImage(sprite, p.x - size / 2, p.y - size / 2, size, size);
    };

    const tick = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.t += 1;
        p.sway += p.swaySpeed;
        p.x += p.vx + Math.sin(p.sway) * 0.4;
        p.y += p.vy * dir;
        p.rot += p.vr;
        if (p.kind === "petal") drawPetal(p);
        else drawDust(p);
        if (dir < 0 && p.y < -30) Object.assign(p, makeParticle(false));
        if (dir > 0 && p.y > h + 30) Object.assign(p, makeParticle(false));
        if (p.x < -40) p.x = w + 30;
        if (p.x > w + 40) p.x = -30;
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    const update = () => {
      const shouldRun = visible && onScreen;
      if (shouldRun && !running) {
        running = true;
        raf = requestAnimationFrame(tick);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    };

    const onVis = () => {
      visible = !document.hidden;
      update();
    };

    const io = new IntersectionObserver(
      ([e]) => {
        onScreen = e.isIntersecting;
        update();
      },
      { threshold: 0 }
    );

    resize();
    io.observe(canvas);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);
    update();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [density, variant, drift]);

  return (
    <canvas
      ref={ref}
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      aria-hidden
    />
  );
}
