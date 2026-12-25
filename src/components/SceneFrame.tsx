"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Starts the drawing inside it the first time it is on screen. */
export function SceneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("go");
      observer.disconnect();
    }, { threshold: 0.35 });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}
