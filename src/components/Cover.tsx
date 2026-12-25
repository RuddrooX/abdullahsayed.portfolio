"use client";

import { useEffect, useRef } from "react";
import covers from "@/data/covers.json";
import { runScene } from "@/lib/canvas";
import type { CoverName } from "@/lib/posts";

const { columns, rows, pictures } = covers;

/** A picture made of dots. The dots fill in from the left, then swell under the pointer. */
export function Cover({ name, className = "" }: { name: CoverName; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const c = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const light = [...pictures[name]].map((letter) => (letter.charCodeAt(0) - 65) / 9);
    let width = 0, height = 0, unit = 1, left = 0, top = 0, shown = 0, near = 0, hover = false, x = 0, y = 0;

    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      hover = event.pointerType === "mouse" && event.clientX > box.left && event.clientX < box.right && event.clientY > box.top && event.clientY < box.bottom;
      if (hover) [x, y] = [event.clientX - box.left, event.clientY - box.top];
    };
    addEventListener("pointermove", move, { passive: true });

    const stop = runScene(canvas, {
      resize(w, h) {
        [width, height] = [w, h];
        unit = Math.max(w / columns, h / rows);
        left = (w - unit * columns) / 2;
        top = (h - unit * rows) / 2;
      },
      draw(time, step) {
        shown = still.matches ? 1 : Math.min(1, shown + 0.016 * step);
        near += ((hover ? 1 : 0) - near) * Math.min(1, 0.14 * step);
        c.clearRect(0, 0, width, height);
        for (const lit of [false, true]) {
          c.fillStyle = lit ? "#fff" : "#2f58ab";
          c.globalAlpha = lit ? 1 : 0.55;
          c.beginPath();
          for (let i = 0; i < light.length; i++) {
            if (light[i] > 0.12 !== lit) continue;
            const column = i % columns, row = Math.floor(i / columns);
            const px = left + (column + 0.5) * unit, py = top + (row + 0.5) * unit;
            const grow = lit ? Math.max(0, Math.min(1, shown * 2.2 - (column / columns) * 1.2)) : 1;
            const swell = near * Math.exp(-((px - x) ** 2 + (py - y) ** 2) / (unit * 4.5) ** 2);
            const breathe = still.matches ? 0 : 0.05 * Math.sin(time * 0.0016 + column * 0.3 + row * 0.2);
            const size = unit * Math.min(0.5, (lit ? (0.14 + 0.28 * light[i]) * (1 + breathe) : 0.09) * grow + swell * 0.17);
            if (size <= 0) continue;
            c.moveTo(px + size, py);
            c.arc(px, py, size, 0, 6.284);
          }
          c.fill();
        }
        c.globalAlpha = 1;
      },
    });
    return () => {
      stop();
      removeEventListener("pointermove", move);
    };
  }, [name]);

  return <canvas ref={ref} aria-hidden="true" className={`block bg-navy ${className}`} />;
}
