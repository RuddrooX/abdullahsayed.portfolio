"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useState } from "react";
import { fits } from "@/data/fits";
import { askFor } from "@/lib/need";
import { Panels } from "./Panels";
import { Tabs } from "./Tabs";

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

/** Visitors pick who they are and see what Abdullah did for others like them. */
export function Work() {
  const [picked, setPicked] = useState(0);
  return (
    <section id="work" className="screen">
      <div className="wrap relative z-[1] grid w-full gap-x-16 lg:grid-cols-[1.12fr_1fr]">
        <h2 className="text-[17px] leading-snug font-normal tracking-normal text-mute lg:col-span-2 lg:text-[21px]">What I did for</h2>
        <div className="mt-3 lg:col-span-2 lg:mt-5"><Tabs label="Who I sold for" names={fits.map((fit) => fit.name)} picked={picked} onPick={setPicked} panel="case" /></div>
        <div className="mt-5 lg:col-start-2 lg:row-start-3 lg:mt-0 lg:self-center">
          <div data-shape={fits[picked].shape} className="h-[clamp(88px,16svh,150px)] w-full lg:h-[min(46svh,420px)] lg:w-full" />
        </div>
        <Panels picked={picked} className="mt-5 lg:row-start-3 lg:mt-[min(56px,5svh)]" items={fits.map((item, i) => ({ key: item.name, body: (
          <div id={i === picked ? "case" : undefined} role="tabpanel" aria-label={item.name}>
            <p className="text-[clamp(31px,min(5vw,8svh),66px)] leading-[1.06] font-medium tracking-[-.04em] text-balance">{item.before} <span className="text-sky">{item.after}</span></p>
            <ol className="mt-5 grid gap-y-2.5 lg:mt-[min(32px,3.4svh)] lg:gap-y-3">
              {item.done.map(([title, text]) => (
                <li key={title} className="grid grid-cols-[64px_1fr] gap-x-3 text-[17px] leading-snug lg:grid-cols-[86px_1fr] lg:text-[20px]">
                  <b className="font-medium">{title}</b><span className="text-mute">{text}</span>
                </li>
              ))}
            </ol>
            <div className="mt-5 flex items-center gap-3.5 border-t border-line pt-4 lg:mt-[min(32px,3.4svh)] lg:pt-[min(24px,2.6svh)]">
              {item.logo ? <GreyLogo logo={item.logo} company={item.company} /> : <span className="grid h-12 w-[84px] flex-none place-items-center rounded-xl bg-white text-[17px] font-semibold tracking-tight text-navy">{item.company}</span>}
              <p className="text-[15px] leading-snug text-mute lg:text-[17px]"><b className="font-medium text-white">{item.figure}</b> {item.caption} <Link href={item.href} className="whitespace-nowrap text-white underline decoration-line decoration-2 underline-offset-4 hover:decoration-white">See how<span className="sr-only"> at {item.company}</span></Link></p>
            </div>
            <a href="#contact" onClick={() => askFor(item)} className="btn mt-5 lg:mt-[min(28px,3svh)]">Fix my sales</a>
          </div>
        ) }))} />
      </div>
    </section>
  );
}
