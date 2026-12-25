"use client";

import { journey } from "@/data/history";
import { useHeld } from "@/lib/useHeld";
import { Panels } from "./Panels";
import { Tabs } from "./Tabs";

/** Stays on screen while the page scrolls through the years. The dots become a new object for each one. */
export function Journey() {
  const { section, picked, pick } = useHeld(journey.length);
  return (
    <section ref={section} id="journey" className="taller:h-[200svh]">
      <div className="screen taller:sticky taller:top-0">
        <div className="wrap relative z-[1] grid w-full gap-x-14 lg:grid-cols-[1.05fr_1fr]">
          <h2 className="text-[17px] leading-snug font-normal tracking-normal text-mute lg:text-[21px]">From first dial to whole funnel</h2>
          <div data-shape="career" data-held={journey.length} data-picked={picked} role="img"
            aria-label="Dots that form a ringing phone, a contract being signed, a team of 9, a turning funnel, then a panjabi and a play button. Drag to turn them."
            className="mt-2 h-[clamp(150px,33svh,320px)] cursor-grab touch-pan-y active:cursor-grabbing lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:h-[min(70svh,600px)] lg:self-center" />
          <div className="years mt-3 lg:mt-6"><Tabs label="Years" names={journey.map((e) => e.year)} picked={picked} onPick={pick} panel="year" /></div>
          <Panels picked={picked} className="mt-2 lg:mt-8" items={journey.map((entry, i) => ({ key: entry.year, body: (
            <div id={i === picked ? "year" : undefined} role="tabpanel" aria-label={entry.year}>
              <h3 className="text-[clamp(27px,min(4.6vw,7.4svh),60px)] leading-[1.06] font-medium tracking-[-.04em] text-balance">{entry.title}</h3>
              <p className="mt-1.5 text-[17px] leading-snug text-sky lg:mt-4 lg:text-[21px]"><b className="font-medium">{entry.figure}</b> {entry.caption}</p>
              <div className="mt-2.5 grid gap-y-1.5 lg:mt-7 lg:gap-y-3">
                {entry.jobs.map((job) => (
                  <p key={job.company} className="max-w-[36em] text-[15px] leading-snug text-mute lg:text-[17px] lg:leading-normal">
                    <b className="font-medium text-white">{job.company}</b> <span className="hidden lg:inline">{job.role}. </span>{job.text}{job.link && <> <a href={job.link.href} className="text-white underline underline-offset-4">{job.link.label}</a></>}
                  </p>
                ))}
              </div>
              <p className="mt-2.5 text-[14px] leading-snug text-mute lg:mt-6 lg:text-[15px]">Tools: {entry.stack.join(", ")}</p>
            </div>
          ) }))} />
        </div>
      </div>
    </section>
  );
}
