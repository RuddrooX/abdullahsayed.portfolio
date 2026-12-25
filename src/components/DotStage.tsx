"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { table } from "@/lib/career";
import { makePainter, PARTS } from "@/lib/painter";
import { cities, globe, most, project, shapes, type Shape, type ShapeName, type Spot } from "@/lib/shapes";
import { touch } from "@/lib/touch";

/**
 * One field of dots for the whole page. Every element with data-shape is a place for it to settle,
 * and the dots fly to whichever one belongs to the section on screen.
 * The layer is part of the page, so it scrolls with it. It is only fixed while a section is held.
 */
export function DotStage() {
  const layer = useRef<HTMLDivElement>(null);
  const path = usePathname();

  useEffect(() => {
    const stage = layer.current!, canvas = stage.querySelector("canvas")!, labels = [...stage.querySelectorAll("span")];
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const places = [...document.querySelectorAll<HTMLElement>("[data-shape]")].map((box) => ({ box, section: box.closest("section") ?? box }));
    if (!places.length) return;
    const painter = makePainter(canvas);

    const x = new Float32Array(most), y = new Float32Array(most), size = new Float32Array(most), light = new Float32Array(most);
    const blue = new Float32Array(most), pace = Float32Array.from({ length: most }, () => 0.15 + Math.random() * 0.17);
    const dots = new Float32Array(most * PARTS);
    const spot: Spot = { x: 0, y: 0, size: 0, light: 0, blue: 0, jump: false };
    let width = 0, height = 0, density = 1, request = 0, last = 0, before = 0;
    let place: (typeof places)[number] | null = null, name = "", since = 0, boxLeft = 0, boxTop = 0;
    let mouse: { x: number; y: number } | null = null, tap = { x: 0, y: 0, time: -9999 };
    let drag: { x: number; on: typeof globe | typeof table } | null = null, awake = false, held = 0, fixed = false, named = false;
    const wide = labels.map(() => 0);

    const resize = () => {
      density = Math.min(2, devicePixelRatio || 1);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * density;
      canvas.height = height * density;
      labels.forEach((label, i) => { wide[i] = label.offsetWidth; });
      painter.resize(width, height, density);
    };

    /** The section that holds the middle of the screen */
    const nearest = () => {
      let best = places[0], gap = Infinity;
      const middle = innerHeight * 0.52;
      for (const item of places) {
        const box = item.section.getBoundingClientRect();
        const away = box.top > middle ? box.top - middle : box.bottom < middle ? middle - box.bottom : 0;
        if (away < gap) [best, gap] = [item, away];
      }
      return best;
    };

    const names = (left: number, top: number, unit: number, shown: number) => cities.forEach(([, city], i) => {
      const [px, py, near] = project(city), cx = left + px * unit, cy = top + py * unit, flip = cx + wide[i] + 6 > width;
      labels[i].style.opacity = String(shown * Math.max(0, Math.min(1, (near - 0.12) * 6)));
      labels[i].style.transform = `translate(${flip ? cx - wide[i] : cx}px,${cy}px)`;
      labels[i].dataset.flip = String(flip);
    });

    const draw = (time: number) => {
      const step = last ? Math.min(3, (time - last) / 16.7) : 1;
      last = time;
      const now = nearest(), box = now.box.getBoundingClientRect(), wanted = now.box.dataset.shape as ShapeName;
      const first = !place;
      const shape: Shape = shapes[wanted], steps = Number(now.box.dataset.held ?? 0);
      let pinned = false;
      // How far the reader is through a held section, read here so nothing waits for React
      if (steps) {
        const outer = now.section.getBoundingClientRect(), inner = (now.section.firstElementChild as HTMLElement).offsetHeight, distance = outer.height - inner;
        pinned = distance > 50 && outer.top <= 0 && outer.bottom >= inner;
        const goal = distance > 50 ? Math.max(0, Math.min(steps, (-outer.top / distance) * steps)) : Number(now.box.dataset.picked) + 0.5;
        held = place !== now || still.matches ? goal : held + (goal - held) * (1 - 0.62 ** step);
      }
      if (now !== place || wanted !== name) {
        if (now !== place) [boxLeft, boxTop] = [box.left, box.top];
        [place, name, since] = [now, wanted, time];
      }
      if (pinned !== fixed) { fixed = pinned; stage.style.position = fixed ? "fixed" : "absolute"; }
      const down = fixed ? 0 : Math.round(scrollY * density) / density, shift = fixed ? 0 : scrollY - down;
      stage.style.transform = `translateY(${down}px)`;

      const unit = Math.min(box.width / shape.width, box.height / shape.height);
      const ux = shape.stretch ? box.width / shape.width : unit, uy = shape.stretch ? box.height / shape.height : unit;
      const left = box.left + (box.width - ux * shape.width) / 2, top = box.top + shift + (box.height - uy * shape.height) / 2;
      const grow = shape.stretch ? Math.min(1.25, Math.max(0.72, box.width / (shape.natural ?? 900))) : unit;
      // Dots ride along with the page while it scrolls, so they never lag behind their section
      const dx = box.left - boxLeft, dy = box.top - boxTop;
      [boxLeft, boxTop] = [box.left, box.top];
      const calm = still.matches ? 1 : Math.min(1, Math.max(0, (time - since - 160) / 320));
      const clock = still.matches ? 4000 : time;
      const ring = (time - tap.time) / 750;

      if (!drag && !still.matches) {
        globe.spin *= 0.95 ** step;
        globe.turn += globe.spin * step + (globe.rest + Math.sin(time * 0.00036) * 0.5 - globe.turn) * 0.012 * step;
        table.spin *= 0.95 ** step;
        table.turn += table.spin * step - table.turn * 0.014 * step;
      }

      touch.x = mouse ? (mouse.x - left) / ux : -999;
      touch.y = mouse ? (mouse.y - top) / uy : -999;
      touch.tapX = (tap.x - left) / ux;
      touch.tapY = (tap.y - top) / uy;
      touch.tapTime = tap.time;

      let count = 0;
      for (let i = 0; i < most; i++) {
        const shown = i < shape.count;
        if (!shown && size[i] < 0.12) { size[i] = 0; continue; }
        spot.jump = false;
        shape.place(shown ? i : i % shape.count, clock, held, spot);
        let tx = left + spot.x * ux, ty = top + spot.y * uy;
        if (first && !still.matches) {
          x[i] = tx + (Math.random() - 0.5) * width * 1.1;
          y[i] = ty + (Math.random() - 0.5) * height * 0.9;
        } else if (!size[i] && before) { // a dot that was not in use splits off from one that was
          x[i] = x[i % before];
          y[i] = y[i % before];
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
        const k = still.matches || spot.jump ? 1 : 1 - (1 - pace[i] - ((steps ? 0.72 : 0.5) - pace[i]) * calm) ** step;
        x[i] += dx + (tx - x[i] - dx) * k;
        y[i] += dy + (ty - y[i] - dy) * k;
        size[i] += (goal - size[i]) * Math.min(1, k * 1.3);
        light[i] += (bright - light[i]) * Math.min(1, k * 1.3);
        if (shown) blue[i] += (spot.blue - blue[i]) * Math.min(1, k * 1.3);

        if (size[i] < 0.12 || light[i] < 0.03 || x[i] < -9 || x[i] > width + 9 || y[i] < -9 || y[i] > height + 9) continue;
        dots[count] = x[i]; dots[count + 1] = y[i]; dots[count + 2] = size[i]; dots[count + 3] = Math.min(1, light[i]); dots[count + 4] = blue[i];
        count += PARTS;
      }
      before = shape.count;
      painter.paint(dots, count / PARTS);
      if (wanted === "globe") names(left, top, unit, calm);
      if (named && wanted !== "globe") labels.forEach((label) => { label.style.opacity = "0"; });
      named = wanted === "globe";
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
      const was = awake;
      awake = seen.size > 0;
      stage.style.visibility = awake ? "visible" : "hidden";
      if (awake && !was) { last = 0; wake(); }
    });
    places.forEach(({ section }) => sight.observe(section));
    const changes = new MutationObserver(wake);
    places.forEach(({ box }) => changes.observe(box, { attributes: true }));
    const area = new ResizeObserver(() => { resize(); wake(); });
    area.observe(canvas);

    const down = (event: PointerEvent) => {
      if (!still.matches) tap = { x: event.clientX, y: event.clientY, time: performance.now() };
      const on = (event.target as Element).closest<HTMLElement>("[data-shape=globe],[data-shape=career]");
      if (on) drag = { x: event.clientX, on: on.dataset.shape === "globe" ? globe : table };
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && !still.matches) mouse = { x: event.clientX, y: event.clientY };
      if (!drag) return;
      drag.on.spin = (event.clientX - drag.x) / (place!.box.clientWidth / 2);
      drag.on.turn += drag.on.spin;
      drag.x = event.clientX;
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
      stage.style.visibility = "hidden";
      stage.style.transform = "";
      cancelAnimationFrame(request);
      sight.disconnect();
      changes.disconnect();
      area.disconnect();
      removeEventListener("pointerdown", down);
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
      document.documentElement.removeEventListener("pointerleave", leave);
      removeEventListener("scroll", onScroll);
    };
  }, [path]);

  return (
    <div ref={layer} key={path} aria-hidden="true" className="pointer-events-none invisible absolute inset-x-0 top-0 z-0 h-lvh overflow-hidden will-change-transform">
      <canvas className="size-full" />
      {cities.map(([city], i) => <span key={city} className={`city ${i ? "" : "home-city"}`}>{city}</span>)}
    </div>
  );
}
