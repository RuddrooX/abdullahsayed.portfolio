"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CountUp } from "./CountUp";
import { Panels } from "./Panels";
import { Tabs } from "./Tabs";

type Item = {
  slug: string; industry: string; about: string; company: string; logo: StaticImageData; figure: string; caption: string;
  stats: { figure: string; caption: string }[]; buyer: string; asks: string; did: string;
};

/** Grey until it is pressed or pointed at. */
function GreyLogo({ logo, company }: { logo: StaticImageData; company: string }) {
  const [colour, setColour] = useState(false);
  return (
    <button type="button" aria-pressed={colour} aria-label={`${company} logo in colour`} onClick={() => setColour(!colour)}
      className="group grid h-12 w-[84px] flex-none place-items-center rounded-xl bg-white p-1.5">
      <Image src={logo} alt="" className={`max-h-9 w-auto max-w-full transition-[filter,opacity] duration-300 group-hover:opacity-100 group-hover:grayscale-0 ${colour ? "" : "opacity-70 grayscale"}`} />
    </button>
  );
}

export function Work({ cases }: { cases: Item[] }) {
  const [picked, setPicked] = useState(0);
  return (
    <section id="work" className="screen">
      <div className="wrap relative z-[1] grid w-full gap-x-16 lg:grid-cols-[1.08fr_1fr]">
        <h2 className="title lg:col-span-2">4 industries. <span>Pick yours, see what I closed.</span></h2>
        <div className="mt-4 lg:col-span-2 lg:mt-[min(32px,3svh)]"><Tabs label="Industries" names={cases.map((c) => c.industry)} picked={picked} onPick={setPicked} panel="case" /></div>
        <div className="relative lg:col-start-2 lg:row-start-3 lg:mt-10">
          <div data-shape={cases[picked].slug} className="absolute top-5 right-0 h-[92px] w-[38%] lg:static lg:h-[min(44svh,400px)] lg:w-full" />
        </div>
        <Panels picked={picked} className="mt-4 lg:row-start-3 lg:mt-[min(36px,3.4svh)]" items={cases.map((item, i) => ({ key: item.slug, body: (
          <div id={i === picked ? "case" : undefined} role="tabpanel" aria-label={item.industry}>
            <p className="min-h-[88px] pr-[40%] lg:min-h-0 lg:pr-0">
              <b className="block text-[clamp(46px,min(7.4vw,12svh),104px)] leading-[.95] font-medium tracking-[-.06em] whitespace-nowrap"><CountUp text={item.figure} on={i === picked} /></b>
              <span className="mt-1.5 block leading-snug text-mute lg:mt-3 lg:text-[21px]">{item.caption}</span>
            </p>
            <div className="mt-3 flex items-center gap-3.5 lg:mt-[min(24px,2.4svh)]">
              <GreyLogo logo={item.logo} company={item.company} />
              <div className="leading-snug">
                <h3 className="text-[clamp(18px,1.7vw,22px)] font-medium">{item.company}</h3>
                <p className="text-[15px] text-mute">{item.about}</p>
              </div>
            </div>
            <dl className="mt-3 grid grid-cols-3 border-y border-line py-2.5 lg:mt-[min(24px,2.4svh)] lg:py-[min(16px,1.5svh)]">
              {item.stats.map((stat) => (
                <div key={stat.caption} className="flex flex-col-reverse justify-end border-l border-line pl-3 first:border-0 first:pl-0 lg:pl-5">
                  <dt className="text-[14px] leading-tight text-mute lg:text-[15px]">{stat.caption}</dt>
                  <dd className="text-[clamp(21px,2.3vw,30px)] leading-tight font-medium tracking-tight">{stat.figure}</dd>
                </div>
              ))}
            </dl>
            <dl className="mt-3.5 grid grid-cols-[74px_1fr] gap-x-3 gap-y-1.5 text-[15px] leading-normal lg:mt-[min(20px,2svh)] lg:grid-cols-[96px_1fr] lg:gap-y-2 lg:text-[17px]">
              {[["Who buys", item.buyer], ["They ask", item.asks], ["What I did", item.did]].map(([label, text]) => (
                <div key={label} className="contents"><dt className="text-sky">{label}</dt><dd>{text}</dd></div>
              ))}
            </dl>
            <p className="mt-3.5 flex items-center gap-5 lg:mt-[min(24px,2.2svh)]">
              <a href="#contact" className="btn min-h-12!">Start my project</a>
              <Link href={`/work/${item.slug}`} className="inline-flex min-h-11 items-center font-medium underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-white">Full story<span className="sr-only"> of {item.company}</span></Link>
            </p>
          </div>
        ) }))} />
      </div>
    </section>
  );
}
