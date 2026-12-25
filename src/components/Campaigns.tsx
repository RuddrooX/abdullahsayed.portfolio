"use client";

import { useState } from "react";
import { chosen } from "@/lib/proof-shapes";

/** The campaigns. Pressing or pointing at one lights up its picture in the dots. */
export function Campaigns({ items }: { items: [string, string][] }) {
  const [picked, setPicked] = useState(-1);
  const pick = (index: number) => { setPicked(index); chosen.campaign = index; };
  return (
    <ul aria-label="Campaigns" className="mt-4 grid grid-cols-2 gap-2 lg:mt-7 lg:grid-cols-3" onPointerLeave={(event) => event.pointerType === "mouse" && pick(-1)}>
      {items.map(([brand, work], i) => (
        <li key={brand}>
          <button type="button" aria-pressed={picked === i} onClick={(event) => pick(picked === i && event.detail && matchMedia("(hover: none)").matches ? -1 : i)} onPointerEnter={(event) => event.pointerType === "mouse" && pick(i)}
            className="h-full min-h-[58px] w-full rounded-[14px] bg-navy-2 px-3 py-2 text-left leading-snug transition-colors aria-pressed:bg-brand">
            <b className="block text-base font-medium">{brand}</b>
            <span className={`block text-[14px] ${picked === i ? "text-white" : "text-mute"}`}>{work}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
