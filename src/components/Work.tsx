"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Tabs } from "./Tabs";

type Item = { slug: string; industry: string; about: string; company: string; logo: StaticImageData; role: string; figure: string; caption: string; result: string; steps: { title: string; text: string }[] };

export function Work({ cases }: { cases: Item[] }) {
  const [picked, setPicked] = useState(0);
  const item = cases[picked];
  return (
    <section id="work" className="screen">
      <div className="wrap relative z-[1] grid w-full gap-x-14 lg:grid-cols-[1.02fr_1fr] lg:grid-rows-[auto_auto_1fr]">
        <h2 className="title">Find your industry. <span className="lg:block">See what I did there.</span></h2>
        <div className="mt-4 lg:mt-9"><Tabs label="Industries" names={cases.map((c) => c.industry)} picked={picked} onPick={setPicked} panel="case" /></div>
        <div className="mt-4 flex items-center gap-5 lg:block lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:self-center">
          <div data-shape={item.slug} className="h-[clamp(112px,17svh,200px)] min-w-0 flex-1 lg:h-[min(46svh,430px)]" />
          <p key={item.slug} className="rise w-[116px] flex-none lg:mt-7 lg:flex lg:w-auto lg:items-baseline lg:justify-center lg:gap-3">
            <b className="block text-[clamp(32px,5vw,68px)] leading-none font-medium tracking-tighter whitespace-nowrap">{item.figure}</b>
            <span className="mt-1 block leading-snug text-mute lg:mt-0">{item.caption}</span>
          </p>
        </div>
        <div id="case" role="tabpanel" aria-label={item.company} key={item.company} className="rise mt-3 min-h-[318px] lg:mt-8 lg:min-h-[350px]">
          <div className="flex items-center gap-3.5">
            <span className="grid h-12 w-[84px] flex-none place-items-center rounded-xl bg-white p-1.5"><Image src={item.logo} alt="" className="max-h-9 w-auto max-w-full" /></span>
            <div className="leading-snug">
              <h3 className="text-[clamp(20px,2vw,25px)] font-medium">{item.company}</h3>
              <p className="text-[15px] text-mute">{item.about}</p>
            </div>
          </div>
          <p className="mt-3 text-[18px] leading-snug font-medium lg:mt-5 lg:text-[21px]">{item.result}</p>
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
