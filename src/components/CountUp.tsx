"use client";

import { useEffect, useRef } from "react";

/** Counts up to the first number in the text, once it is on screen and picked. */
export function CountUp({ text, on = true }: { text: string; on?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const element = ref.current!;
    const match = text.match(/[\d,]+/);
    if (!on || !match || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const goal = Number(match[0].replace(/,/g, ""));
    let request = 0, start = 0;
    const count = (time: number) => {
      start ||= time;
      const t = Math.min(1, (time - start) / 650), now = Math.round(goal * (1 - (1 - t) ** 4));
      element.textContent = text.replace(match[0], now.toLocaleString("en-US"));
      if (t < 1) request = requestAnimationFrame(count);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      request = requestAnimationFrame(count);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(request);
      element.textContent = text;
    };
  }, [text, on]);
  return <><span ref={ref} aria-hidden="true">{text}</span><span className="sr-only">{text}</span></>;
}
