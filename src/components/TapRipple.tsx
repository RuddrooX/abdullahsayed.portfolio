"use client";

import { useEffect, useRef } from "react";

type Ring = { x: number; y: number; start: number; color: string };

const controls = "a, button, input, select, textarea, label, [role=tab], .cursor-pointer";
const GRID = 15, REACH = 105, LENGTH = 720;

/** A tap on an empty spot sends one quiet ring through a grid of dots. */
export function TapRipple() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const c = canvas.getContext("2d")!;
    let rings: Ring[] = [], request = 0, pressed = { x: 0, y: 0, time: 0 };

    const frame = (time: number) => {
      c.clearRect(0, 0, innerWidth, innerHeight);
      rings = rings.filter((ring) => time - ring.start < LENGTH);
      for (const { x, y, start, color } of rings) {
        const t = Math.max(0, (time - start) / LENGTH), radius = REACH * (1 - (1 - t) ** 3);
        c.fillStyle = color;
        for (let dx = -REACH; dx <= REACH; dx += GRID) {
          for (let dy = -REACH; dy <= REACH; dy += GRID) {
            const near = Math.exp(-(((Math.hypot(dx, dy) - radius) / 15) ** 2)) * (1 - t);
            if (near < 0.04) continue;
            c.globalAlpha = near * 0.75;
            c.beginPath();
            c.arc(x + dx, y + dy, 1 + 2.4 * near, 0, 6.284);
            c.fill();
          }
        }
      }
      request = rings.length ? requestAnimationFrame(frame) : 0;
    };
    // iPhones don't send clicks for plain areas, so a short press that doesn't move counts as a tap
    const onDown = (event: PointerEvent) => { pressed = { x: event.clientX, y: event.clientY, time: event.timeStamp }; };
    const onUp = (event: PointerEvent) => {
      const target = event.target as Element, { clientX: x, clientY: y } = event;
      if (event.button || Math.hypot(x - pressed.x, y - pressed.y) > 8 || event.timeStamp - pressed.time > 500) return;
      if (target.closest(controls) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const density = Math.min(2, devicePixelRatio || 1);
      canvas.width = innerWidth * density;
      canvas.height = innerHeight * density;
      c.setTransform(density, 0, 0, density, 0, 0);
      rings.push({ x, y, start: performance.now(), color: target.closest(".navy, .bg-navy") ? "#8fb2ff" : "#1f5eff" });
      request ||= requestAnimationFrame(frame);
    };

    addEventListener("pointerdown", onDown);
    addEventListener("pointerup", onUp);
    return () => {
      removeEventListener("pointerdown", onDown);
      removeEventListener("pointerup", onUp);
      cancelAnimationFrame(request);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-10 size-full" />;
}
