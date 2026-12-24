"use client";

import { useEffect, useRef } from "react";
import data from "@/data/portrait.json";
import { runScene } from "@/lib/canvas";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
const columns = data.columns;
const rows = data.dots.length / columns;

/** Portrait made of dots. The dots start scattered and form the face as the page ends. */
export function Portrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const frame = frameRef.current!;
    const c = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const dots = [...data.dots].flatMap((letter, i) => {
      const light = ALPHABET.indexOf(letter);
      return light
        ? [{ x: i % columns, y: Math.floor(i / columns), light: light / 63, dx: Math.random() * 2 - 1, dy: Math.random() * 2 - 1, order: Math.random() }]
        : [];
    });
    let width = 0, height = 0, unit = 1, left = 0, top = 0, scatter = 1;

    return runScene(canvas, {
      resize(w, h) {
        width = w;
        height = h;
        const outer = canvas.getBoundingClientRect(), inner = frame.getBoundingClientRect();
        unit = inner.width / columns;
        left = inner.left - outer.left;
        top = inner.top - outer.top;
      },
      draw(time, step) {
        const target = Math.max(0, Math.min(1, (canvas.getBoundingClientRect().bottom - innerHeight) / (height * 0.8)));
        scatter = still.matches ? 0 : scatter + (target - scatter) * Math.min(1, 0.16 * step);
        const drift = scatter ** 1.35, spread = Math.min(width * 0.42, 420);
        c.clearRect(0, 0, width, height);
        c.fillStyle = "#fff";
        c.globalAlpha = 1 - 0.62 * scatter;
        c.beginPath();
        for (const dot of dots) {
          if (scatter > 0.55 && dot.order < (scatter - 0.55) * 1.7) continue;
          const x = left + (dot.x + 0.5) * unit + dot.dx * drift * spread + Math.sin(dot.y * 0.11 + time * 0.002) * scatter * 26;
          const y = top + (dot.y + 0.5) * unit + (dot.dy * 0.5 + 0.55) * drift * (height - top - unit * rows * 0.4) * 0.8;
          const pulse = still.matches ? 1 : 1 + 0.13 * Math.sin(time * 0.0021 + dot.x * 0.13 + dot.y * 0.09);
          const size = (0.17 + 0.83 * dot.light) * unit * 0.54 * (1 + scatter * 0.35) * pulse;
          c.moveTo(x + size, y);
          c.arc(x, y, size, 0, 6.284);
        }
        c.fill();
        c.globalAlpha = 1;
      },
    });
  }, []);

  return (
    <div className="relative overflow-hidden pt-9 pb-[78px]">
      <canvas ref={canvasRef} role="img" aria-label="Portrait of Abdullah Sayed, arms crossed, that forms from scattered dots as you reach the end" className="pointer-events-none absolute inset-0 size-full" />
      <div ref={frameRef} aria-hidden="true" className="mx-auto w-[min(94vw,540px)]" style={{ aspectRatio: `${columns} / ${rows}` }} />
    </div>
  );
}
