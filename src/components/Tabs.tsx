"use client";

import { useRef, type KeyboardEvent } from "react";

/** A row of tabs that also works with the arrow keys. */
export function Tabs({ label, names, picked, onPick, panel }: { label: string; names: string[]; picked: number; onPick: (index: number) => void; panel: string; }) {
  const row = useRef<HTMLDivElement>(null);
  const onKey = (event: KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const next = (picked + step + names.length) % names.length;
    onPick(next);
    (row.current!.children[next] as HTMLElement).focus();
  };
  return (
    <div ref={row} role="tablist" aria-label={label} onKeyDown={onKey} className="grid" style={{ gridTemplateColumns: `repeat(${names.length}, minmax(0, 1fr))` }}>
      {names.map((name, i) => (
        <button key={name} type="button" role="tab" aria-selected={i === picked} aria-controls={panel} tabIndex={i === picked ? 0 : -1} onClick={() => onPick(i)}
          className="min-h-12 border-t-2 border-line py-1 text-[clamp(15px,1.5vw,18px)] font-medium text-mute transition-colors hover:text-white aria-selected:border-white aria-selected:text-white">
          {name}
        </button>
      ))}
    </div>
  );
}
