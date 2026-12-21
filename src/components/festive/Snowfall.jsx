"use client";

import { useEffect, useRef } from "react";
import { useFestive } from "@/lib/festive";

// White reads on the dark surfaces, the lavender tints read on the white ones.
const TINTS = ["255,255,255", "190,172,240", "168,190,240"];
const MAX_FLAKES = 70;
const AREA_PER_FLAKE = 18000;

const makeFlake = (width, height, y = Math.random() * height) => {
  const depth = Math.random(); // 0 = far (small, slow, faint), 1 = near
  return {
    x: Math.random() * width,
    y,
    radius: 1.2 + depth * 2.4,
    speed: 18 + depth * 34, // px per second
    sway: 8 + Math.random() * 16,
    phase: Math.random() * Math.PI * 2,
    color: `rgba(${TINTS[Math.floor(Math.random() * TINTS.length)]},${0.4 + depth * 0.4})`,
  };
};

// Never intercepts clicks, sits under the nav and dialogs (z-50), and does not run at all for
// visitors who prefer reduced motion. requestAnimationFrame already pauses in hidden tabs.
export default function Snowfall() {
  const festive = useFestive();
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!festive || !canvas) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;
    let width = 0;
    let height = 0;
    let flakes = [];
    let frame = 0;
    let last = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(MAX_FLAKES, Math.round((width * height) / AREA_PER_FLAKE));
      flakes = flakes.filter((f) => f.x <= width).slice(0, count);
      while (flakes.length < count) flakes.push(makeFlake(width, height));
    };

    const draw = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05); // no jump after a paused tab
      last = now;
      ctx.clearRect(0, 0, width, height);
      flakes.forEach((flake, i) => {
        flake.y += flake.speed * dt;
        flake.phase += dt * 0.8;
        if (flake.y > height + 5) flakes[i] = makeFlake(width, height, -5);
        ctx.fillStyle = flake.color;
        ctx.beginPath();
        ctx.arc(flake.x + Math.sin(flake.phase) * flake.sway, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fill();
      });
      frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [festive]);

  if (!festive) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="snowfall"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
}
