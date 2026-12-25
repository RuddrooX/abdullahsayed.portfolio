"use client";

import { useEffect, useRef } from "react";

/** A dotted road between two sections. The car drives along it as the page scrolls. */
export function Road() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const road = ref.current!;
    let request = 0, before = -1;
    const drive = () => {
      request = 0;
      const box = road.getBoundingClientRect();
      const q = Math.max(0, Math.min(1, (innerHeight * 0.96 - box.top) / (innerHeight * 0.86)));
      if (q === before) return;
      if (before >= 0) road.style.setProperty("--face", q < before ? "-1" : "1");
      before = q;
      road.style.setProperty("--q", String(q));
      road.style.setProperty("--spin", `${(q * (box.width - 84)) / 8}rad`);
    };
    const onScroll = () => { request ||= requestAnimationFrame(drive); };
    drive();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(request);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="wrap band" aria-hidden="true">
      <div ref={ref} className="road">
        <svg viewBox="0 0 84 40" className="car">
          <path d="M5 31V23q0-5 6-6l10-2 9-9q3-3 8-3h16q5 0 8 3l8 9 7 2q5 1 5 6v8z" fill="#1f5eff" />
          <path d="M27 15l7-7q2-1.5 5-1.5h5V15zM48 6.5h6q3 0 5 2l5 6.5H48z" fill="#dce8ff" />
          <rect x="77" y="20" width="5" height="5" rx="2" fill="#fff" stroke="#8fb2ff" />
          {[21, 65].map((x) => (
            <g key={x} className="wheel" style={{ transformOrigin: `${x}px 31px` }}>
              <circle cx={x} cy="31" r="8" fill="#0a1a3a" stroke="#8fb2ff" strokeWidth="1.5" />
              <path d={`M${x - 5} 31h10M${x} 26v10`} stroke="#dce8ff" strokeWidth="2" strokeLinecap="round" />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
