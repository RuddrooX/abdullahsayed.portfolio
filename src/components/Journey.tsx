"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { journey } from "@/data/history";
import { Reveal } from "./Reveal";

export function Journey() {
  const list = useRef<HTMLUListElement>(null);
  const line = useRef<HTMLElement>(null);
  const [reached, setReached] = useState(0);

  useEffect(() => {
    // Kept as constants because React clears the refs just before cleanup
    const years = list.current!, progress = line.current!;
    let request = 0;
    const update = () => {
      request = 0;
      const box = years.getBoundingClientRect(), mark = innerHeight * 0.62;
      progress.style.transform = `scaleY(${Math.max(0, Math.min(1, (mark - box.top) / box.height))})`;
      setReached(([...years.children] as HTMLElement[]).filter((item) => item.getBoundingClientRect().top < mark - 8).length);
    };
    const onScroll = () => { request ||= requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(request); removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <section id="journey" className="wrap band">
      <h2 className="title">From first dial to whole funnel. <span>Each year gave me a bigger part of the sale.</span></h2>
      <div className="relative mt-[46px] pl-[34px] md:pl-10">
        <i className="absolute top-3.5 bottom-3.5 left-2 w-[3px] rounded bg-line" />
        <i ref={line} className="absolute top-3.5 bottom-3.5 left-2 w-[3px] origin-top rounded bg-acc" />
        <ul ref={list} className="grid gap-8 md:gap-[46px]">
          {journey.map((entry, i) => (
            <li key={entry.year} className="relative grid gap-x-8 gap-y-1 md:grid-cols-[150px_1fr]">
              <i className={`absolute top-[7px] -left-[34px] size-[19px] rounded-full border-[3px] transition duration-300 md:top-2.5 md:-left-10 ${i < reached ? "border-acc bg-acc" : "border-line bg-bg"}`} />
              <p className="text-[clamp(34px,3.6vw,44px)] leading-none font-medium tracking-[-.05em]">{entry.year}</p>
              <div>
                <h3 className="mt-1.5 mb-1 text-[23px]">{entry.title}</h3>
                {entry.jobs.map((job) => (
                  <Reveal key={job.company} className="grid gap-x-7 gap-y-1 border-b border-line py-2.5 text-base leading-normal md:grid-cols-[1fr_1.5fr] md:py-[13px] md:text-[17px]">
                    <p><b className="font-semibold">{job.company}</b><br /><span className="text-[15px] text-mute">{job.role}</span></p>
                    <p className="text-mute">{job.text}{job.link && <> <a href={job.link.href} className="underline underline-offset-4">{job.link.label}</a></>}</p>
                  </Reveal>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-[34px] md:ml-10"><Link href="/achievements" className="btn-line">My 90+ competitions</Link></p>
    </section>
  );
}
