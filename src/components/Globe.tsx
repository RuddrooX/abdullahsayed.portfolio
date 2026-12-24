"use client";

import { useEffect, useRef } from "react";
import land from "@/data/land.json";
import { runScene } from "@/lib/canvas";

type Point = [number, number, number];

const RAD = Math.PI / 180;
const TILT = 30 * RAD;
const REST = -62 * RAD;

const onSphere = (longitude: number, latitude: number): Point => [
  Math.cos(latitude * RAD) * Math.sin(longitude * RAD),
  Math.sin(latitude * RAD),
  Math.cos(latitude * RAD) * Math.cos(longitude * RAD),
];

const dots: Point[] = [];
for (let i = 0; i < land.length; i += 2) dots.push(onSphere(land[i], land[i + 1]));

const dhaka = onSphere(90.4, 23.8);
const cities: [string, Point][] = [
  ["London", onSphere(-0.1, 51.5)],
  ["Buffalo", onSphere(-78.9, 42.9)],
  ["Wyoming", onSphere(-111, 43.7)],
  ["Los Angeles", onSphere(-118.2, 34)],
];

/** A point on the raised line between two cities, t from 0 to 1. */
function onLine(a: Point, b: Point, t: number): Point {
  const angle = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
  const from = Math.sin((1 - t) * angle) / Math.sin(angle);
  const to = Math.sin(t * angle) / Math.sin(angle);
  const lift = 1 + 0.3 * Math.sin(Math.PI * t) * Math.min(1, angle / 1.6);
  return [0, 1, 2].map((i) => (a[i] * from + b[i] * to) * lift) as Point;
}

/** Dotted globe with call lines from Dhaka. Drag to spin it. */
export function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const c = canvas.getContext("2d")!;
    let width = 0, height = 0, radius = 0, cx = 0, cy = 0;
    let turn = REST, spin = 0, clock = 0;
    let dragging = false, lastX = 0;

    const project = ([x, y, z]: Point): Point => {
      const cos = Math.cos(turn), sin = Math.sin(turn);
      const depth = z * cos - x * sin;
      return [
        cx + (x * cos + z * sin) * radius,
        cy - (y * Math.cos(TILT) - depth * Math.sin(TILT)) * radius,
        y * Math.sin(TILT) + depth * Math.cos(TILT),
      ];
    };
    const circle = (x: number, y: number, r: number) => {
      c.beginPath();
      c.arc(x, y, r, 0, 7);
      c.fill();
    };
    const label = (text: string, [x, y]: Point) => {
      c.font = `500 ${width < 500 ? 13 : 15}px "Onest Variable", Arial, sans-serif`;
      const flip = x + c.measureText(text).width + 16 > width;
      c.textAlign = flip ? "right" : "left";
      c.lineWidth = 5;
      c.lineJoin = "round";
      c.strokeStyle = "#0a1a3a";
      c.fillStyle = "#fff";
      c.strokeText(text, x + (flip ? -10 : 10), y - 7);
      c.fillText(text, x + (flip ? -10 : 10), y - 7);
    };

    const stop = runScene(canvas, {
      resize(w, h) {
        width = w;
        height = h;
        if (w < 760) {
          radius = w * 0.54;
          cx = w / 2;
          cy = h - radius / 2;
        } else {
          radius = Math.min(w * 0.29, h / 2);
          cx = Math.min(w * 0.76, w / 2 + 400);
          cy = h * 0.56;
        }
      },
      draw(_, step) {
        clock += step;
        if (!dragging) {
          spin *= 0.95;
          turn += spin * step + (REST + Math.sin(clock * 0.006) * 0.5 - turn) * 0.012 * step;
        }
        const size = width < 500 ? 1.25 : 1.7;
        c.clearRect(0, 0, width, height);
        c.fillStyle = "#fff";
        for (const dot of dots) {
          const [x, y, z] = project(dot);
          if (z < -0.12) continue;
          c.globalAlpha = Math.max(0.1, 0.2 + z * 0.7);
          circle(x, y, size * (0.7 + Math.max(0, z) * 0.5));
        }
        cities.forEach(([name, city], i) => {
          c.fillStyle = "#5b8dff";
          const head = step ? ((clock * 0.0032 + i * 0.25) % 1) * 1.35 : 1;
          for (let t = 0; t <= 1; t += 0.0125) {
            const [x, y, z] = project(onLine(dhaka, city, t));
            if (z < 0 && Math.hypot(x - cx, y - cy) <= radius) continue;
            const behind = head - t;
            c.globalAlpha = behind >= 0 && behind < 0.32 ? 1 - behind * 2.2 : 0.26;
            circle(x, y, size * (behind >= 0 && behind < 0.06 ? 2.1 : 1.05));
          }
          c.globalAlpha = 1;
          const spot = project(city);
          if (spot[2] > 0.12) {
            circle(spot[0], spot[1], 4);
            label(name, spot);
          }
        });
        const spot = project(dhaka);
        if (spot[2] > 0.05) {
          c.fillStyle = c.strokeStyle = "#5b8dff";
          circle(spot[0], spot[1], 5.5);
          const pulse = (clock % 90) / 90;
          c.globalAlpha = 1 - pulse;
          c.lineWidth = 2;
          c.beginPath();
          c.arc(spot[0], spot[1], 6 + pulse * 20, 0, 7);
          c.stroke();
          c.globalAlpha = 1;
          label("Dhaka", spot);
        }
      },
    });

    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      spin = (e.clientX - lastX) / radius;
      turn += spin;
      lastX = e.clientX;
    };
    const up = () => (dragging = false);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    return () => {
      stop();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <canvas ref={ref} role="img" aria-label="A dotted globe with call lines from Dhaka to London, Buffalo, Wyoming and Los Angeles. Drag to spin it."
      className="absolute inset-0 size-full cursor-grab touch-pan-y active:cursor-grabbing" />
  );
}
