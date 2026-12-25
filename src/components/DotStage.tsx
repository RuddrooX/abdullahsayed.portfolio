"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { cities, globe, most, project, shapes, touch, type Shape, type ShapeName, type Spot } from "@/lib/shapes";

const LEVELS = 10, TINTS = 6;
/** White to blue in a few steps */
const tints = Array.from({ length: TINTS + 1 }, (_, i) => { const t = i / TINTS; return `rgb(${Math.round(255 - 164 * t)} ${Math.round(255 - 114 * t)} 255)`; });

/**
 * One field of dots for the whole page. Every element with data-shape is a place for it to settle,
 * and the dots fly to whichever one belongs to the section on screen.
 */
export function DotStage() {
  const ref = useRef<HTMLCanvasElement>(null);
  const path = usePathname();

  useEffect(() => {
    const canvas = ref.current!;
    const c = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const places = [...document.querySelectorAll<HTMLElement>("[data-shape]")].map((box) => ({ box, section: box.closest("section") ?? box }));
    if (!places.length) return;

    const x = new Float32Array(most), y = new Float32Array(most), size = new Float32Array(most), light = new Float32Array(most);
    const blue = new Float32Array(most), pace = Float32Array.from({ length: most }, () => 0.15 + Math.random() * 0.17);
    const spot: Spot = { x: 0, y: 0, size: 0, light: 0, blue: 0, jump: false };
    const font = getComputedStyle(document.body).fontFamily;
    let width = 0, height = 0, request = 0, last = 0;
    let place: (typeof places)[number] | null = null, name = "", since = 0, boxLeft = 0, boxTop = 0;
    let mouse: { x: number; y: number } | null = null, tap = { x: 0, y: 0, time: -9999 };
    let drag: number | null = null, awake = false, held = 0;

    const resize = () => {
      const density = Math.min(2, devicePixelRatio || 1);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * density;
      canvas.height = height * density;
      c.setTransform(density, 0, 0, density, 0, 0);
    };

    /** The section that holds the middle of the screen */
    const nearest = () => {
      let best = places[0], gap = Infinity;
      for (const item of places) {
        const box = item.section.getBoundingClientRect(), middle = height * 0.52;
        const away = box.top > middle ? box.top - middle : box.bottom < middle ? middle - box.bottom : 0;
        if (away < gap) [best, gap] = [item, away];
      }
      return best;
    };

    const names = (left: number, top: number, unit: number, shown: number) => {
      c.font = `500 ${width < 500 ? 13 : 15}px ${font}`;
      c.lineWidth = 5;
      c.lineJoin = "round";
      cities.forEach(([text, city], i) => {
        const [px, py, near] = project(city);
        if (near < 0.12) return;
        const cx = left + px * unit, cy = top + py * unit, flip = cx + c.measureText(text).width + 18 > width;
        c.globalAlpha = shown * Math.min(1, (near - 0.12) * 6);
        c.fillStyle = i ? "#8fb2ff" : "#fff";
        c.beginPath();
        c.arc(cx, cy, i ? 4 : 5.5, 0, 6.284);
        c.fill();
        c.textAlign = flip ? "right" : "left";
        c.strokeStyle = "#0a1a3a";
        c.fillStyle = "#fff";
        c.strokeText(text, cx + (flip ? -11 : 11), cy - 7);
        c.fillText(text, cx + (flip ? -11 : 11), cy - 7);
      });
      c.globalAlpha = 1;
    };

    const draw = (time: number) => {
      const step = last ? Math.min(3, (time - last) / 16.7) : 1;
      last = time;
      const now = nearest(), box = now.box.getBoundingClientRect(), wanted = now.box.dataset.shape as ShapeName;
      c.clearRect(0, 0, width, height);
      const first = !place;
      const shape: Shape = shapes[wanted], steps = Number(now.box.dataset.held ?? 0);
      // How far the reader is through a held section, read here so nothing waits for React
      if (steps) {
        const outer = now.section.getBoundingClientRect(), distance = outer.height - (now.section.firstElementChild as HTMLElement).offsetHeight;
        const goal = distance > 50 ? Math.max(0, Math.min(steps, (-outer.top / distance) * steps)) : Number(now.box.dataset.picked) + 0.9;
        held = place !== now || still.matches ? goal : held + (goal - held) * (1 - 0.45 ** step);
      }
      if (now !== place || wanted !== name) {
        if (now !== place) [boxLeft, boxTop] = [box.left, box.top];
        [place, name, since] = [now, wanted, time];
      }
      const unit = Math.min(box.width / shape.width, box.height / shape.height);
      const ux = shape.stretch ? box.width / shape.width : unit, uy = shape.stretch ? box.height / shape.height : unit;
      const left = box.left + (box.width - ux * shape.width) / 2, top = box.top + (box.height - uy * shape.height) / 2;
      const grow = shape.stretch ? Math.min(1.25, Math.max(0.72, box.width / (shape.natural ?? 900))) : unit;
      // Dots ride along with the page while it scrolls, so they never lag behind their section
      const dx = box.left - boxLeft, dy = box.top - boxTop;
      [boxLeft, boxTop] = [box.left, box.top];
      const calm = still.matches ? 1 : Math.min(1, Math.max(0, (time - since - 160) / 320));
      const clock = still.matches ? 4000 : time;
      const ring = (time - tap.time) / 750;

      if (wanted === "globe" && !still.matches && drag === null) {
        globe.spin *= 0.95 ** step;
        globe.turn += globe.spin * step + (globe.rest + Math.sin(time * 0.00036) * 0.5 - globe.turn) * 0.012 * step;
      }

      touch.x = mouse ? (mouse.x - left) / ux : -999;
      touch.y = mouse ? (mouse.y - top) / uy : -999;
      touch.tapX = (tap.x - left) / ux;
      touch.tapY = (tap.y - top) / uy;
      touch.tapTime = tap.time;

      const paths = new Map<number, Path2D>();
      for (let i = 0; i < most; i++) {
        const shown = i < shape.count;
        spot.jump = false;
        shape.place(shown ? i : i % shape.count, clock, held, spot);
        let tx = left + spot.x * ux, ty = top + spot.y * uy;
        if (first && !still.matches) {
          x[i] = tx + (Math.random() - 0.5) * width * 1.1;
          y[i] = ty + (Math.random() - 0.5) * height * 0.9;
        }
        if (mouse) {
          const ax = tx - mouse.x, ay = ty - mouse.y, away = Math.hypot(ax, ay);
          if (away < 95 && away > 0.01) { const push = (1 - away / 95) ** 2 * 30; tx += (ax / away) * push; ty += (ay / away) * push; }
        }
        if (ring < 1) {
          const ax = tx - tap.x, ay = ty - tap.y, away = Math.hypot(ax, ay) || 1;
          const push = Math.exp(-(((away - ring * 260) / 42) ** 2)) * 26 * (1 - ring);
          tx += (ax / away) * push; ty += (ay / away) * push;
        }
        const goal = shown ? spot.size * grow : 0, bright = shown ? spot.light : 0;
        const k = still.matches || spot.jump ? 1 : 1 - (1 - pace[i] - ((steps ? 0.65 : 0.5) - pace[i]) * calm) ** step;
        x[i] += dx + (tx - x[i] - dx) * k;
        y[i] += dy + (ty - y[i] - dy) * k;
        size[i] += (goal - size[i]) * Math.min(1, k * 1.3);
        light[i] += (bright - light[i]) * Math.min(1, k * 1.3);
        if (shown) blue[i] += (spot.blue - blue[i]) * Math.min(1, k * 1.3);

        const r = size[i];
        if (r < 0.12 || light[i] < 0.03 || x[i] < -9 || x[i] > width + 9 || y[i] < -9 || y[i] > height + 9) continue;
        const key = Math.ceil(light[i] * LEVELS) * 8 + Math.round(blue[i] * TINTS);
        let group = paths.get(key);
        if (!group) paths.set(key, (group = new Path2D()));
        group.moveTo(x[i] + r, y[i]);
        group.arc(x[i], y[i], r, 0, 6.284);
      }
      for (const [key, group] of paths) {
        c.globalAlpha = Math.min(1, (key >> 3) / LEVELS);
        c.fillStyle = tints[key & 7];
        c.fill(group);
      }
      c.globalAlpha = 1;
      if (wanted === "globe" && calm > 0) names(left, top, unit, calm);
    };

    const loop = (time: number) => {
      request = 0;
      if (!awake) return;
      draw(time);
      if (!still.matches) request = requestAnimationFrame(loop);
    };
    const wake = () => { if (awake) request ||= requestAnimationFrame(loop); };

    const seen = new Set<Element>();
    const sight = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) seen.add(entry.target); else seen.delete(entry.target);
      const before = awake;
      awake = seen.size > 0;
      if (awake && !before) { last = 0; wake(); }
      if (!awake) c.clearRect(0, 0, width, height);
    });
    places.forEach(({ section }) => sight.observe(section));
    const changes = new MutationObserver(wake);
    places.forEach(({ box }) => changes.observe(box, { attributes: true }));
    const size2 = new ResizeObserver(() => { resize(); wake(); });
    size2.observe(canvas);

    const down = (event: PointerEvent) => {
      if (!still.matches) tap = { x: event.clientX, y: event.clientY, time: performance.now() };
      if ((event.target as Element).closest("[data-shape=globe]")) drag = event.clientX;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && !still.matches) mouse = { x: event.clientX, y: event.clientY };
      if (drag === null) return;
      globe.spin = (event.clientX - drag) / (place!.box.clientWidth / 2);
      globe.turn += globe.spin;
      drag = event.clientX;
      if (still.matches) wake();
    };
    const up = () => { drag = null; };
    const leave = () => { mouse = null; };
    addEventListener("pointerdown", down);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);
    document.documentElement.addEventListener("pointerleave", leave);
    const onScroll = () => still.matches && wake();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      awake = false;
      cancelAnimationFrame(request);
      sight.disconnect();
      changes.disconnect();
      size2.disconnect();
      removeEventListener("pointerdown", down);
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
      document.documentElement.removeEventListener("pointerleave", leave);
      removeEventListener("scroll", onScroll);
    };
  }, [path]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 size-full" />;
}
