"use client";

import { useEffect, useRef } from "react";
import { runScene } from "@/lib/canvas";

const GAP = 14;

/** A line of dots between two sections. A wave follows the pointer, or the scroll on a phone. */
export function Signal() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const c = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0, height = 0, centre = -1, pointer: number | null = null;

    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer = event.pointerType === "mouse" && Math.abs(event.clientY - (box.top + box.height / 2)) < 170 ? event.clientX - box.left : null;
    };
    addEventListener("pointermove", move, { passive: true });

    const stop = runScene(canvas, {
      resize(w, h) { [width, height] = [w, h]; },
      draw(time, step) {
        const box = canvas.getBoundingClientRect();
        const target = pointer ?? width * Math.max(0, Math.min(1, (innerHeight - box.top) / innerHeight));
        centre = centre < 0 || still.matches ? target : centre + (target - centre) * Math.min(1, 0.09 * step);
        const colors = getComputedStyle(canvas);
        const rest = colors.getPropertyValue("--line"), lit = colors.getPropertyValue("--acc");
        const count = Math.floor(width / GAP), side = (width - (count - 1) * GAP) / 2;
        c.clearRect(0, 0, width, height);
        for (let i = 0; i < count; i++) {
          const x = side + i * GAP, away = (x - centre) / 88, wave = Math.exp(-away * away);
          const lift = wave * Math.cos(away * 2.6 - (still.matches ? 0 : time * 0.0022)) * height * 0.3;
          for (const [color, alpha] of [[rest, 1 - wave], [lit, wave]] as const) {
            if (alpha < 0.02) continue;
            c.globalAlpha = alpha;
            c.fillStyle = color;
            c.beginPath();
            c.arc(x, height / 2 - lift, 2.3 + 2.1 * wave, 0, 6.284);
            c.fill();
          }
        }
        c.globalAlpha = 1;
      },
    });
    return () => {
      stop();
      removeEventListener("pointermove", move);
    };
  }, []);

  return <div className="wrap pt-[clamp(56px,6.5vw,92px)] -mb-5" aria-hidden="true"><canvas ref={ref} className="block h-16 w-full" /></div>;
}
