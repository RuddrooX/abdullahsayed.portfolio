"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { stages } from "@/data/funnel";
import { FunnelCanvas } from "./FunnelCanvas";
import { Pipeline } from "./Pipeline";

export function Funnel() {
  const [picked, setPicked] = useState({ stage: 0, tap: 0 });
  const tabs = useRef<HTMLDivElement>(null);
  const stage = stages[picked.stage];
  const pick = (index: number) => setPicked({ stage: index, tap: picked.tap + 1 });

  const onKey = (event: KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const next = (picked.stage + step + stages.length) % stages.length;
    pick(next);
    (tabs.current!.children[next] as HTMLElement).focus();
  };

  return (
    <section id="funnel" className="wrap band">
      <h2 className="title">One person for the whole funnel. <span>Pick a stage and watch the stack light up.</span></h2>
      <div className="mt-[38px] overflow-hidden rounded-[22px] border border-line bg-card">
        <FunnelCanvas stage={picked.stage} />
        <div ref={tabs} role="tablist" aria-label="Funnel stages" onKeyDown={onKey} className="grid grid-cols-5 gap-[5px] border-y border-line p-2">
          {stages.map((item, i) => (
            <button key={item.name} type="button" role="tab" aria-selected={i === picked.stage} aria-controls="stage" tabIndex={i === picked.stage ? 0 : -1} onClick={() => pick(i)}
              className="min-h-12 rounded-xl px-0.5 text-[clamp(14px,1.5vw,17px)] font-medium text-mute hover:text-ink aria-selected:bg-brand aria-selected:text-white">{item.name}</button>
          ))}
        </div>
        <div id="stage" role="tabpanel" aria-live="polite" className="grid gap-x-16 gap-y-7 p-[clamp(24px,3.6vw,46px)] md:grid-cols-[1.6fr_1fr]">
          <div>
            <h3 className="text-2xl font-medium">{stage.title}</h3>
            <p className="mt-2.5 max-w-[34em] text-mute">{stage.text}</p>
          </div>
          <div>
            <b className="block text-[clamp(46px,5.2vw,68px)] leading-[1.05] font-medium tracking-[-.055em] whitespace-nowrap">{stage.figure}</b>
            <p className="mt-2.5 text-mute">{stage.caption}</p>
          </div>
        </div>
      </div>
      <Pipeline picked={picked} />
    </section>
  );
}
