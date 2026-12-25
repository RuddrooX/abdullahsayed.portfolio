"use client";

import { journey } from "@/data/history";
import { useHeld } from "@/lib/useHeld";
import { Panels } from "./Panels";
import { Tabs } from "./Tabs";

/** Stays on screen while the page scrolls through the years. */
export function Journey() {
  const { section, picked, pick } = useHeld(journey.length);
  return (
    <section ref={section} id="journey" className="taller:h-[190svh]">
      <div className="screen taller:sticky taller:top-0">
        <div className="wrap relative z-[1] w-full">
          <h2 className="title">First dial to whole funnel. <span className="lg:block">Scroll through the years.</span></h2>
          <div data-shape="career" data-held={journey.length} data-picked={picked} className="mt-4 h-[clamp(84px,13svh,270px)] md:h-[clamp(120px,23svh,260px)]" />
          <Tabs label="Years" names={journey.map((e) => e.year)} notes={journey.map((e) => e.added)} picked={picked} onPick={pick} panel="year" />
          <Panels picked={picked} className="mt-3 md:mt-7" items={journey.map((entry, i) => ({ key: entry.year, body: (
            <div id={i === picked ? "year" : undefined} role="tabpanel" aria-label={entry.year} className="gap-x-16 md:grid md:grid-cols-[auto_1fr]">
              <div className="flex flex-wrap items-baseline gap-x-3 md:block md:w-[300px]">
                <b className="text-[clamp(36px,4.6vw,62px)] leading-none font-medium tracking-tighter whitespace-nowrap">{entry.figure}</b>
                <span className="text-base text-mute md:mt-1.5 md:block">{entry.caption}</span>
              </div>
              <div>
                <h3 className="mt-2.5 text-[clamp(19px,1.9vw,24px)] font-medium md:mt-0">{entry.title}</h3>
                <div className={`mt-1.5 grid gap-x-8 gap-y-2 md:mt-3 ${entry.jobs.length > 2 ? "md:grid-cols-3" : entry.jobs.length > 1 ? "md:grid-cols-2" : ""}`}>
                  {entry.jobs.map((job) => (
                    <div key={job.company} className="max-w-[34em] text-[15px] leading-normal md:text-base">
                      <p className="leading-snug"><b className="font-semibold">{job.company}</b> <span className="text-[14px] text-mute md:block">{job.role}</span></p>
                      <p className="mt-0.5 text-mute">{job.text}{job.link && <> <a href={job.link.href} className="text-white underline underline-offset-4">{job.link.label}</a></>}</p>
                    </div>
                  ))}
                </div>
                <ul aria-label="Tools and skills" className="mt-3 flex flex-wrap gap-1.5 md:mt-4">
                  {entry.stack.map((tool) => <li key={tool} className="rounded-lg bg-tint px-2.5 py-1 text-[14px] leading-snug">{tool}</li>)}
                </ul>
              </div>
            </div>
          ) }))} />
        </div>
      </div>
    </section>
  );
}
