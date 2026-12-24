"use client";

import { useEffect, useRef } from "react";
import { runScene } from "@/lib/canvas";

const kept = [1, 0.62, 0.36, 0.2, 0.2]; // share of leads left at each stage
const halfHeight = (p: number) => (p < 0.8 ? 1 - 0.86 * (p / 0.8) ** 0.85 : 0.14 + 0.2 * ((p - 0.8) / 0.2));

export function FunnelCanvas({ stage }: { stage: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const selected = useRef(stage);
  useEffect(() => { selected.current = stage; }, [stage]);

  useEffect(() => {
    const canvas = ref.current!;
    const c = canvas.getContext("2d")!;
    let width = 0, height = 0;
    const leads = Array.from({ length: innerWidth < 600 ? 380 : 640 }, () => ({
      p: Math.random(), y: Math.random() * 2 - 1, luck: Math.random(), speed: 0.0011 + Math.random() * 0.0011,
    }));
    return runScene(canvas, {
      resize(w, h) { width = w; height = h; },
      draw(_, step) {
        const style = getComputedStyle(document.documentElement);
        const accent = style.getPropertyValue("--acc"), reach = height * 0.43;
        c.clearRect(0, 0, width, height);
        c.globalAlpha = 0.55;
        c.strokeStyle = "#8b9cbd";
        c.lineWidth = 1.5;
        for (const side of [-1, 1]) {
          c.beginPath();
          for (let i = 0; i <= 60; i++) c.lineTo((i / 60) * width, height / 2 + side * (halfHeight(i / 60) * reach + 7));
          c.stroke();
        }
        for (const lead of leads) {
          lead.p += lead.speed * step;
          if (lead.p > 1) { lead.p = 0; lead.luck = Math.random(); lead.y = Math.random() * 2 - 1; }
          const at = Math.min(4, Math.floor(lead.p * 5));
          let alpha = 1;
          if (lead.luck > kept[at]) {
            if (lead.luck > (at ? kept[at - 1] : 1)) continue;
            alpha = Math.max(0, 1 - (lead.p * 5 - at) * 2.4); // this lead drops out here
          }
          const hot = at === selected.current;
          c.globalAlpha = alpha * (hot ? 1 : 0.5);
          c.fillStyle = hot ? accent : "#8b9cbd";
          c.beginPath();
          c.arc(lead.p * width, height / 2 + lead.y * halfHeight(lead.p) * reach + (1 - alpha) * 14, (width < 500 ? 2.3 : 3.2) * alpha * (hot ? 1.25 : 1), 0, 6.284);
          c.fill();
        }
        c.globalAlpha = 1;
      },
    });
  }, []);

  return <canvas ref={ref} role="img" aria-label="Illustration: many dots enter a funnel and fewer reach each stage" className="block h-[clamp(140px,18vw,220px)] w-full" />;
}
