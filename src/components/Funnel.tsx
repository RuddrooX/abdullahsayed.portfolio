"use client";

import { stages } from "@/data/funnel";
import { useHeld } from "@/lib/useHeld";
import { Panels } from "./Panels";

/** The funnel stays on screen while the page scrolls, and fills one stage at a time. */
export function Funnel() {
  const { section, picked, pick } = useHeld(stages.length);
  return (
    <section ref={section} id="funnel" className="tall:h-[190svh]">
      <div className="screen tall:sticky tall:top-0">
        <div className="wrap relative z-[1] grid w-full gap-x-20 lg:grid-cols-[1fr_1.02fr] lg:grid-rows-[auto_1fr]">
          <h2 className="title">1 person, whole funnel. <span className="lg:block">Scroll to see how I run it.</span></h2>
          <div className="mt-10 grid h-[clamp(150px,26svh,250px)] grid-cols-[1fr_92px] gap-x-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:h-[min(56svh,520px)] lg:grid-cols-[1fr_130px] lg:gap-x-7 lg:self-center">
            <div data-shape="funnel" onClick={(event) => { const box = event.currentTarget.getBoundingClientRect(); pick(Math.max(0, Math.min(stages.length - 1, Math.floor(((event.clientY - box.top) / box.height) * stages.length)))); }} data-held={stages.length} data-picked={picked} role="img" aria-label="A funnel with 5 tiers. The stage you are reading is lit." className="cursor-pointer" />
            <div role="group" aria-label="Funnel stages" className="grid grid-rows-5">
              {stages.map((item, i) => (
                <button key={item.name} type="button" aria-pressed={i === picked} onClick={() => pick(i)}
                  className={`flex items-center border-l-2 pl-3.5 text-left text-[17px] font-medium transition-colors duration-200 hover:text-white lg:text-[21px] ${i === picked ? "border-white text-white" : i < picked ? "border-sky text-sky" : "border-line text-mute"}`}>
                  {item.name}
                </button>
              ))}
            </div>
          </div>
          <Panels picked={picked} className="mt-7 lg:mt-10" items={stages.map((stage) => ({ key: stage.name, body: (
            <>
              <h3 className="text-[clamp(21px,2.1vw,28px)] font-medium">{stage.title}</h3>
              <p className="mt-1.5 max-w-[32em] text-base leading-normal text-mute lg:mt-3 lg:text-[17px]">{stage.text}</p>
              <p className="mt-2 max-w-[32em] text-base leading-normal lg:mt-4 lg:text-[17px]"><span className="text-sky">Done when</span> {stage.done}</p>
              <p className="mt-3 flex flex-wrap items-baseline gap-x-3 lg:mt-7">
                <b className="text-[clamp(34px,4.6vw,62px)] leading-none font-medium tracking-tighter whitespace-nowrap">{stage.figure}</b>
                <span className="text-base whitespace-nowrap text-mute">{stage.caption}</span>
              </p>
              <p className="mt-2 text-[15px] text-mute lg:mt-4">With {stage.tools.map((tool) => tool.name).join(", ")}</p>
            </>
          ) }))} />
        </div>
      </div>
    </section>
  );
}
