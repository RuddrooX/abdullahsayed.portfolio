"use client";

import { useEffect, useRef, useState } from "react";
import { stages } from "@/data/funnel";

/** The funnel stays on screen while the page scrolls, and fills one stage at a time. */
export function Funnel() {
  const section = useRef<HTMLElement>(null);
  const figure = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState(0);
  const stage = stages[picked];

  /** How far the page scrolls while the funnel is held. 0 on very short screens, where it isn't held. */
  const travel = () => section.current!.offsetHeight - (section.current!.firstElementChild as HTMLElement).offsetHeight;

  useEffect(() => {
    let request = 0;
    const update = () => {
      request = 0;
      if (!section.current || !figure.current) return; // the page is being left
      const distance = travel();
      if (distance < 50) return;
      const q = Math.max(0, Math.min(0.999, -section.current!.getBoundingClientRect().top / distance)) * stages.length;
      figure.current!.dataset.picked = q.toFixed(3);
      setPicked(Math.floor(q));
    };
    const onScroll = () => { request ||= requestAnimationFrame(update); };
    figure.current!.dataset.picked = "0";
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(request);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  const pick = (index: number) => {
    const distance = travel();
    if (distance < 50) {
      figure.current!.dataset.picked = String(index + 0.7);
      return setPicked(index);
    }
    scrollTo({ top: scrollY + section.current!.getBoundingClientRect().top + ((index + 0.7) / stages.length) * distance });
  };

  return (
    <section ref={section} id="funnel" className="tall:h-[190svh]">
      <div className="screen tall:sticky tall:top-0">
        <div className="wrap relative z-[1] grid w-full gap-x-20 lg:grid-cols-[1fr_1.02fr] lg:grid-rows-[auto_1fr]">
          <h2 className="title">1 person, whole funnel. <span className="lg:block">Scroll to see how I run it.</span></h2>
          <div className="mt-10 grid h-[clamp(150px,26svh,250px)] grid-cols-[1fr_92px] gap-x-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:h-[min(56svh,520px)] lg:grid-cols-[1fr_130px] lg:gap-x-7 lg:self-center">
            <div ref={figure} data-shape="funnel" role="img" aria-label="A funnel with 5 tiers. The stage you are reading is lit." />
            <div role="group" aria-label="Funnel stages" className="grid grid-rows-5">
              {stages.map((item, i) => (
                <button key={item.name} type="button" aria-pressed={i === picked} onClick={() => pick(i)}
                  className={`flex items-center border-l-2 pl-3.5 text-left text-[17px] font-medium transition-colors hover:text-white lg:text-[21px] ${i === picked ? "border-white text-white" : i < picked ? "border-sky text-sky" : "border-line text-mute"}`}>
                  {item.name}
                </button>
              ))}
            </div>
          </div>
          <div aria-live="polite" key={stage.name} className="rise mt-7 min-h-[226px] lg:mt-10 lg:min-h-[330px]">
            <h3 className="text-[clamp(21px,2.1vw,28px)] font-medium">{stage.title}</h3>
            <p className="mt-1.5 max-w-[32em] text-base leading-normal text-mute lg:mt-3 lg:text-[17px]">{stage.text}</p>
            <p className="mt-2 max-w-[32em] text-base leading-normal lg:mt-4 lg:text-[17px]"><span className="text-sky">Done when</span> {stage.done}</p>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-3 lg:mt-7">
              <b className="text-[clamp(34px,4.6vw,62px)] leading-none font-medium tracking-tighter whitespace-nowrap">{stage.figure}</b>
              <span className="text-base whitespace-nowrap text-mute">{stage.caption}</span>
            </p>
            <p className="mt-2 text-[15px] text-mute lg:mt-4">With {stage.tools.map((tool) => tool.name).join(", ")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
