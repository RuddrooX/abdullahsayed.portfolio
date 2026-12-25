import type { ReactNode } from "react";

/** Panels stacked in one place, so the page never jumps when another one shows. */
export function Panels({ picked, items, className = "" }: { picked: number; items: { key: string; body: ReactNode }[]; className?: string }) {
  return (
    <div className={`grid ${className}`}>
      {items.map(({ key, body }, i) => (
        <div key={key} data-panel={key} inert={i !== picked} aria-hidden={i !== picked}
          className={`[grid-area:1/1] transition-[opacity,translate] duration-200 ease-out ${i === picked ? "" : `pointer-events-none opacity-0 ${i < picked ? "-translate-y-1.5" : "translate-y-1.5"}`}`}>
          {body}
        </div>
      ))}
    </div>
  );
}
