import { useEffect, useRef, useState } from "react";

/**
 * A section that stays on screen while the page scrolls through its steps.
 * On screens too short to hold it, the steps only change when they are pressed.
 */
export function useHeld(steps: number) {
  const section = useRef<HTMLElement>(null);
  const [picked, setPicked] = useState(0);

  /** How far the page scrolls while the section is held */
  const travel = () => {
    const outer = section.current!;
    return outer.offsetHeight - (outer.firstElementChild as HTMLElement).offsetHeight;
  };

  useEffect(() => {
    let request = 0;
    const update = () => {
      request = 0;
      if (!section.current) return; // the page is being left
      const distance = travel();
      if (distance > 50) setPicked(Math.max(0, Math.min(steps - 1, Math.floor((-section.current.getBoundingClientRect().top / distance) * steps))));
    };
    const onScroll = () => { request ||= requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(request);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [steps]);

  const pick = (index: number) => {
    const distance = travel();
    if (distance > 50) scrollTo({ top: scrollY + section.current!.getBoundingClientRect().top + ((index + 0.8) / steps) * distance });
    else setPicked(index);
  };
  return { section, picked, pick };
}
