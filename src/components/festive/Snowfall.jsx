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

// Covers the first screen of the page and scrolls away with it. It must not be position: fixed:
// flakes that stay put while the text moves under them make the whole page look shaky.
// Never intercepts clicks, sits under the nav and dialogs (z-50), and does not run at all for
// visitors who prefer reduced motion. Drawing stops once it is scrolled out of view.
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
      width = canvas.clientWidth;
      height = canvas.clientHeight;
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

    // Watches the canvas, not the window: a phone's address bar showing or hiding resizes the
    // window on every scroll, but not this canvas (its height is in svh).
    const resizeObserver = new ResizeObserver(resize);
    const viewObserver = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    resize();
    resizeObserver.observe(canvas);
    viewObserver.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewObserver.disconnect();
    };
  }, [festive]);

  if (!festive) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="snowfall"
      className="pointer-events-none absolute inset-x-0 top-0 z-40 h-[100svh] w-full [mask-image:linear-gradient(#000_70%,transparent)]"
    />
  );
}
