"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Case } from "@/data/cases";
import { SceneFrame } from "./SceneFrame";

function CompanyLogo({ company, logo }: { company: string; logo: StaticImageData }) {
  const [inColour, setInColour] = useState(false);
  return (
    <button type="button" aria-pressed={inColour} aria-label={`Show the ${company} logo in colour`} onClick={() => setInColour(!inColour)}
      className="group grid h-11 w-[92px] flex-none place-items-center justify-items-end rounded-[10px] p-1 dark:justify-items-center dark:bg-white">
      <Image src={logo} alt={`${company} logo`} className={`max-h-9 w-auto max-w-full mix-blend-multiply transition-opacity ${inColour ? "" : "opacity-60 grayscale group-hover:opacity-100 group-hover:grayscale-0"}`} />
    </button>
  );
}

function CaseCard({ item }: { item: Case }) {
  return (
    <article className={`relative w-[min(310px,82vw)] flex-none snap-start lg:w-auto ${item.photo ? "lg:col-span-3" : ""}`}>
      <div className={`mb-3.5 h-[318px] overflow-hidden rounded-[22px] bg-navy text-white lg:h-auto ${item.photo ? "lg:grid lg:grid-cols-[1.35fr_1fr]" : ""}`}>
        {item.photo && (
          <div className="relative hidden lg:block">
            <Image src={item.photo} alt="Abdullah’s desk with a calling dashboard on the monitor" fill className="object-cover object-[60%_35%]" />
          </div>
        )}
        <SceneFrame className="flex h-full flex-col justify-between pt-6">
          <p className="px-6 pb-3 leading-snug text-[#c5d4f2]">
            <b className="block text-[clamp(40px,4.2vw,54px)] leading-[1.1] font-medium tracking-tighter text-white">{item.figure}</b>
            {item.caption}
          </p>
          {item.scene}
        </SceneFrame>
      </div>
      <div className="flex min-h-[46px] items-center justify-between gap-3.5">
        <h3>{item.company}</h3>
        <CompanyLogo company={item.company} logo={item.logo} />
      </div>
      <p className="mt-0.5 mb-1.5 text-[19px] leading-snug font-medium tracking-tight">{item.result}</p>
      <p className="max-w-[38em] text-mute">{item.text}</p>
      <p className="mt-1"><Link href={`/work/${item.slug}`} className="inline-flex min-h-11 items-center font-medium text-acc underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-current">See how<span className="sr-only"> it happened at {item.company}</span></Link></p>
    </article>
  );
}

export function Work({ cases }: { cases: Case[] }) {
  return (
    <section id="work" className="wrap band">
      <h2 className="title">What happened after I called. <span>Every lit window, face and star is a real lead, sale or guest.</span></h2>
      <div tabIndex={0} role="region" aria-label="Client results" className="no-bar -mx-6 mt-10 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-x-6 lg:gap-y-12 lg:overflow-visible lg:px-0">
        {cases.map((item) => <CaseCard key={item.company} item={item} />)}
      </div>
    </section>
  );
}
