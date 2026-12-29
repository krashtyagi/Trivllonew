"use client";

import React, { useEffect, useRef } from "react";

interface Flake {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  wobbleAmp: number;
  wobbleSpeed: number;
  phase: number;
  rotation: number;
  spin: number;
  opacity: number;
  spriteIdx: number;
}

const SPRITE_PATHS = [
  "/ice-flakes/flake-1.png",
  "/ice-flakes/flake-2.png",
];

export function SnowfallOverlay() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let running = true;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const sprites: HTMLImageElement[] = [];
    let loadedCount = 0;

    const createFlake = (randomY: boolean): Flake => {
      const size = 10 + Math.random() * 14;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -size - Math.random() * 48,
        size,
        speedY: 0.75 + (size / 24) * 1.15 + Math.random() * 0.35,
        driftX: (Math.random() - 0.5) * 0.4,
        wobbleAmp: 0.3 + Math.random() * 0.75,
        wobbleSpeed: 0.008 + Math.random() * 0.014,
        phase: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.02,
        opacity: 0.4 + Math.random() * 0.42,
        spriteIdx: Math.random() < 0.5 ? 0 : 1,
      };
    };

    resize();
    const count = width < 640 ? 22 : width < 1024 ? 32 : 44;
    const flakes: Flake[] = Array.from({ length: count }, () =>
      createFlake(true),
    );

    let time = 0;

    const tick = () => {
      if (!running) return;
      time += 1;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY;
        f.x +=
          f.driftX + Math.sin(time * f.wobbleSpeed + f.phase) * f.wobbleAmp * 0.45;
        f.rotation += f.spin;

        // Pass cleanly through and exit the bottom — never settle or accumulate
        if (f.y > height + f.size + 12) {
          flakes[i] = createFlake(false);
          continue;
        }
        if (f.x < -f.size - 12) {
          f.x = width + f.size;
        } else if (f.x > width + f.size + 12) {
          f.x = -f.size;
        }

        const sprite = sprites[f.spriteIdx];
        if (!sprite || !sprite.complete || sprite.naturalWidth === 0) continue;

        ctx.save();
        ctx.globalAlpha = f.opacity;
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rotation);
        ctx.drawImage(sprite, -f.size / 2, -f.size / 2, f.size, f.size);
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    const startIfReady = () => {
      if (loadedCount === SPRITE_PATHS.length && running && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    SPRITE_PATHS.forEach((src, idx) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        loadedCount += 1;
        startIfReady();
      };
      img.onerror = () => {
        loadedCount += 1;
        startIfReady();
      };
      img.src = src;
      sprites[idx] = img;
    });

    const handleVisibility = () => {
      if (document.hidden) {
        running = false;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        running = true;
        ctx.clearRect(0, 0, width, height);
        startIfReady();
      }
    };

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[55] h-screen w-screen select-none"
    />
  );
}

export default SnowfallOverlay;
