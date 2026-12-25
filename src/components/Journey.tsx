"use client";

import Link from "next/link";
import { useState } from "react";
import { journey } from "@/data/history";
import { Tabs } from "./Tabs";

export function Journey() {
  const [picked, setPicked] = useState(journey.length - 1);
  const entry = journey[picked];
  return (
    <section id="journey" className="screen">
      <div className="wrap relative z-[1] w-full">
        <h2 className="title">From first dial to whole funnel. <span className="lg:block">A bigger part of the sale each year.</span></h2>
        <div data-shape="career" data-picked={picked} className="mt-4 h-[clamp(110px,15svh,270px)] md:h-[clamp(130px,23svh,270px)]" />
        <Tabs label="Years" names={journey.map((e) => e.year)} notes={journey.map((e) => e.added)} picked={picked} onPick={setPicked} panel="year" />
        <div id="year" role="tabpanel" aria-label={entry.year} key={entry.year} className="rise mt-4 min-h-[330px] md:mt-9 md:min-h-[165px]">
          <h3 className="text-[clamp(21px,2vw,26px)] font-medium">{entry.title}</h3>
          <div className="mt-2.5 grid gap-x-9 gap-y-3 md:grid-cols-3">
            {entry.jobs.map((job) => (
              <div key={job.company} className="text-base leading-normal">
                <p><b className="font-semibold">{job.company}</b> <span className="text-[15px] text-mute md:block">{job.role}</span></p>
                <p className="mt-1 text-mute">{job.text}{job.link && <> <a href={job.link.href} className="text-white underline underline-offset-4">{job.link.label}</a></>}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-5 flex flex-wrap gap-2.5"><Link href="/blog" className="btn-line px-4!">Read the blog</Link><Link href="/achievements" className="btn-line px-4!">90+ competitions</Link></p>
      </div>
    </section>
  );
}
