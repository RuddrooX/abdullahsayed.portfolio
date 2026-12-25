"use client";

import { useState } from "react";
import { stages } from "@/data/funnel";
import { Tabs } from "./Tabs";

export function Funnel() {
  const [picked, setPicked] = useState(0);
  const stage = stages[picked];
  return (
    <section id="funnel" className="screen">
      <div className="wrap relative z-[1] w-full">
        <h2 className="title">1 person for the whole funnel. <span className="lg:block">Pick a stage to see how I run it.</span></h2>
        <div data-shape="funnel" data-picked={picked} className="mt-4 h-[clamp(140px,22svh,280px)] md:h-[clamp(170px,29svh,290px)]" />
        <Tabs label="Funnel stages" names={stages.map((s) => s.name)} picked={picked} onPick={setPicked} panel="stage" />
        <div id="stage" role="tabpanel" aria-label={stage.name} key={stage.name} className="rise mt-4 grid min-h-[306px] content-start gap-x-16 gap-y-4 md:min-h-[150px] md:mt-9 md:grid-cols-[1.5fr_1fr]">
          <div>
            <h3 className="text-[clamp(21px,2vw,26px)] font-medium">{stage.title}</h3>
            <p className="mt-2 max-w-[34em] text-mute">{stage.text}</p>
            <p className="mt-3 max-w-[34em]"><span className="text-sky">Done when</span> {stage.done}</p>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 md:block">
            <b className="text-[clamp(40px,5vw,68px)] leading-none font-medium tracking-tighter whitespace-nowrap">{stage.figure}</b>
            <p className="text-mute md:mt-2">{stage.caption}</p>
            <p className="basis-full text-[15px] text-mute md:mt-3">With {stage.tools.map((tool) => tool.name).join(", ")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
