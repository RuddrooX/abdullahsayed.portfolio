"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { addingNow, stages, toolCount } from "@/data/funnel";

/** The tool stack as a line. A lead travels along it with the scroll and lights each stage. */
export function Pipeline({ picked }: { picked: { stage: number; tap: number } }) {
  const track = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const positions = useRef<number[]>([]);
  const pinnedAt = useRef<number | null>(null);
  const [active, setActive] = useState(-1);
  const [done, setDone] = useState(false);

  const moveTo = useCallback((progress: number) => {
    const spots = positions.current, length = spots.at(-1) || 1;
    track.current?.style.setProperty("--q", String(progress));
    setActive(spots.findLastIndex((spot) => progress * length >= spot - 6));
  }, []);

  const jump = useCallback((stage: number) => {
    const spots = positions.current;
    if (!spots.length) return;
    pinnedAt.current = scrollY; // stay here until the reader scrolls on
    moveTo(spots[stage] / (spots.at(-1) || 1));
  }, [moveTo]);

  useEffect(() => {
    // Kept as constants because React clears the refs just before cleanup
    const box = track.current!, items = list.current!, end = strip.current!;
    let request = 0;
    const update = () => {
      request = 0;
      if (pinnedAt.current !== null && Math.abs(scrollY - pinnedAt.current) < 60) return;
      pinnedAt.current = null;
      const down = innerWidth <= 820, top = box.getBoundingClientRect().top, length = positions.current.at(-1) || 1;
      const progress = down ? (innerHeight * 0.52 - top) / length : (innerHeight * 0.8 - top) / (innerHeight * 0.42);
      moveTo(progress < 0 ? -10 / length : Math.min(1, progress));
      setDone(progress >= 1 && end.getBoundingClientRect().top < innerHeight * 0.72);
    };
    const measure = () => {
      const down = innerWidth <= 820;
      positions.current = ([...items.children] as HTMLElement[]).map((item) => (down ? item.offsetTop : item.offsetLeft));
      box.style.setProperty("--len", `${positions.current.at(-1)}px`);
      update();
    };
    const onScroll = () => { request ||= requestAnimationFrame(update); };
    const size = new ResizeObserver(measure);
    size.observe(box);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      size.disconnect();
      cancelAnimationFrame(request);
      removeEventListener("scroll", onScroll);
    };
  }, [moveTo]);

  useEffect(() => { if (picked.tap) jump(picked.stage); }, [picked, jump]);

  return (
    <div className="mt-4 rounded-[22px] bg-navy bg-[radial-gradient(circle,#1b3a78_1.2px,transparent_1.5px)] bg-[length:20px_20px] p-[clamp(24px,3.4vw,44px)] text-white">
      <h3 className="text-[clamp(23px,2.4vw,30px)] font-medium">{toolCount} tools. One revenue pipeline.</h3>
      <p className="mt-2 text-[#b9c8e8]">Every tool has one job, and each stage hands the next one a warmer lead.</p>
      <div ref={track} className="relative mt-[30px] mb-3.5">
        <i className="lead-line" />
        <i className="lead-dot" />
        <ol ref={list} className="grid gap-[18px] min-[821px]:grid-cols-5 min-[821px]:gap-3.5">
          {stages.map((stage, i) => {
            const on = i === active, passed = i < active;
            return (
              <li key={stage.name} onClick={() => jump(i)} className="relative cursor-pointer pl-9 min-[821px]:pt-8 min-[821px]:pl-0">
                <i className={`absolute top-0 left-0 z-[2] size-[21px] rounded-full border-[3px] transition duration-300 ${on ? "scale-115 border-white bg-brand" : passed ? "border-sky bg-brand" : "border-[#41639f] bg-navy"}`} />
                <b className={`text-lg leading-none font-medium transition-colors ${on || passed ? "" : "text-[#8fa6d3]"}`}>{stage.name}</b>
                <ul className="mt-2 grid grid-cols-2 gap-2 min-[821px]:mt-3 min-[821px]:grid-cols-1">
                  {stage.tools.map((tool, k) => (
                    <li key={tool.name} style={{ transitionDelay: `${k * 70}ms` }}
                      className={`rounded-xl border px-3 py-2.5 text-[15px] leading-[1.3] font-medium transition duration-300 ${on ? "-translate-y-[3px] border-brand bg-brand" : passed ? "border-[#4f7ce0] bg-navy-2" : "border-[#2a4580] bg-navy-2"}`}>
                      {tool.name}
                      <span className={`mt-0.5 block text-sm font-normal ${on ? "text-[#e2ebff]" : "text-[#b9c8e8]"}`}>{tool.job}</span>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
      <div ref={strip} className={`flex flex-wrap items-center gap-x-5 gap-y-2 rounded-[14px] border border-dashed px-[18px] py-[15px] transition duration-300 ${done ? "border-sky bg-navy-2" : "border-[#41639f] bg-navy"}`}>
        <b className="text-lg font-medium">Adding now: automation</b>
        <p className="flex-[1_1_260px] text-base text-[#b9c8e8]">Enriching every lead, then letting a buying signal start the outreach and update the CRM.</p>
        <ul className="flex flex-wrap gap-2">
          {addingNow.map((tool, k) => (
            <li key={tool} style={{ transitionDelay: `${k * 110}ms` }} className={`rounded-[10px] px-3.5 py-1.5 text-[15px] font-medium transition duration-300 ${done ? "-translate-y-[3px] bg-brand" : "bg-navy-3"}`}>{tool}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
