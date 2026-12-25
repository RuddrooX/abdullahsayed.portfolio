"use client";

import Link from "next/link";
import { useState } from "react";
import { Tabs } from "./Tabs";

type Item = { slug: string; short: string; company: string; figure: string; caption: string; result: string; steps: { title: string; text: string }[] };

export function Work({ cases }: { cases: Item[] }) {
  const [picked, setPicked] = useState(0);
  const item = cases[picked];
  return (
    <section id="work" className="screen">
      <div className="wrap relative z-[1] grid w-full gap-x-14 lg:grid-cols-[1.02fr_1fr] lg:grid-rows-[auto_auto_1fr]">
        <h2 className="title">4 companies. <span className="lg:block">What I did, step by step.</span></h2>
        <div className="mt-4 lg:mt-9"><Tabs label="Companies" names={cases.map((c) => c.short)} picked={picked} onPick={setPicked} panel="case" /></div>
        <div className="mt-4 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:self-center">
          <div data-shape={item.slug} className="h-[clamp(140px,20svh,230px)] lg:h-[min(46svh,430px)]" />
          <p key={item.slug} className="rise mt-3 flex items-baseline gap-3 lg:mt-7 lg:justify-center">
            <b className="text-[clamp(40px,5vw,68px)] leading-none font-medium tracking-tighter whitespace-nowrap">{item.figure}</b>
            <span className="text-mute">{item.caption}</span>
          </p>
        </div>
        <div id="case" role="tabpanel" aria-label={item.company} key={item.company} className="rise mt-3 min-h-[292px] lg:mt-8 lg:min-h-[285px]">
          <h3 className="text-[clamp(21px,2vw,26px)] font-medium">{item.result}</h3>
          <ol className="mt-2.5 grid gap-2.5 lg:mt-5 lg:gap-4">
            {item.steps.map((step) => (
              <li key={step.title} className="grid grid-cols-[58px_1fr] gap-x-3 text-base leading-normal lg:grid-cols-[110px_1fr] lg:text-[17px]">
                <b className="font-medium text-sky">{step.title}</b>
                <span className="text-mute">{step.text}</span>
              </li>
            ))}
          </ol>
          <Link href={`/work/${item.slug}`} className="mt-1 inline-flex min-h-11 items-center font-medium underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-white lg:mt-5">
            Full story<span className="sr-only"> of {item.company}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
