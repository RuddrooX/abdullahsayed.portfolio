"use client";

import { useEffect, useRef } from "react";
import { letters } from "@/lib/letters";

type Dot = { x: number; y: number; vx: number; vy: number; size: number; color: string; life: number; fall: number };

const colors = ["#1f5eff", "#5b8dff", "#8fb2ff"];
const controls = "a, button, input, select, textarea, label, [role=tab], .cursor-pointer";

/** A firework made of dots wherever the page is clicked. The middle spells A, then S, then A again. */
export function ClickBurst() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const c = canvas.getContext("2d")!;
    let dots: Dot[] = [], request = 0, last = 0, clicks = 0;
    let pressed = { x: 0, y: 0, time: 0 };

    const frame = (time: number) => {
      const step = Math.min(3, (time - last) / 16.7);
      last = time;
      c.clearRect(0, 0, innerWidth, innerHeight);
      dots = dots.filter((dot) => dot.life > 0);
      for (const dot of dots) {
        dot.x += dot.vx * step;
        dot.y += dot.vy * step;
        dot.vx *= 0.94 ** step;
        dot.vy = dot.vy * 0.94 ** step + dot.fall * step;
        dot.life -= 0.016 * step;
        c.globalAlpha = Math.max(0, Math.min(1, dot.life * 1.6));
        c.fillStyle = dot.color;
        c.beginPath();
        c.arc(dot.x, dot.y, dot.size, 0, 6.284);
        c.fill();
      }
      request = dots.length ? requestAnimationFrame(frame) : 0;
    };

    // iPhones don't send clicks for plain areas, so a short press that doesn't move counts as one
    const onDown = (event: PointerEvent) => { pressed = { x: event.clientX, y: event.clientY, time: event.timeStamp }; };
    const onUp = (event: PointerEvent) => {
      const target = event.target as Element;
      const moved = Math.hypot(event.clientX - pressed.x, event.clientY - pressed.y);
      if (event.button || moved > 8 || event.timeStamp - pressed.time > 500) return;
      if (target.closest(controls) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const { clientX: x, clientY: y } = event;
      const density = Math.min(2, devicePixelRatio || 1);
      canvas.width = innerWidth * density;
      canvas.height = innerHeight * density;
      c.setTransform(density, 0, 0, density, 0, 0);

      for (const [count, speed, size] of [[26, 11, 3.4], [16, 7.5, 2.4]]) {
        for (let i = 0; i < count; i++) {
          const angle = (i / count) * 6.283 + Math.random() * 0.16, v = speed * (0.85 + Math.random() * 0.3);
          dots.push({ x, y, vx: Math.cos(angle) * v, vy: Math.sin(angle) * v, size, color: colors[i % 3], life: 1, fall: 0.07 });
        }
      }
      const ink = target.closest(".navy") ? "#fff" : "#1f5eff";
      [...letters[clicks++ % 2 ? "S" : "A"]].forEach((bit, i) => {
        if (bit === "1") dots.push({ x, y, vx: ((i % 4) - 1.5) * 1.05, vy: (Math.floor(i / 4) - 1.5) * 1.05, size: 5.4, color: ink, life: 1.25, fall: 0 });
      });
      if (!request) {
        last = performance.now();
        request = requestAnimationFrame(frame);
      }
    };

    addEventListener("pointerdown", onDown);
    addEventListener("pointerup", onUp);
    return () => {
      removeEventListener("pointerdown", onDown);
      removeEventListener("pointerup", onUp);
      cancelAnimationFrame(request);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 size-full" />;
}
