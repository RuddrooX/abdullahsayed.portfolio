"use client";

import Link from "next/link";
import { useState } from "react";
import { proof, total } from "@/data/proof";
import { roles, site } from "@/data/site";
import { CountUp } from "./CountUp";
import { Logo } from "./DotLetters";

export function Hero() {
  const [index, setIndex] = useState(0);
  const [changed, setChanged] = useState(false); // the first headline shows at once, later ones rise in
  const role = roles[index];

  const nextRole = () => {
    setIndex((index + 1) % roles.length);
    setChanged(true);
  };

  return (
    <section className="relative min-h-[max(660px,100svh)] overflow-hidden">
      <div data-shape="globe" role="img" aria-label="A dotted globe with lines from Dhaka to London, Buffalo, Wyoming and Los Angeles. Drag to spin it."
        className="absolute top-[calc(100%-70vw)] left-[-4vw] size-[108vw] cursor-grab touch-pan-y active:cursor-grabbing md:top-1/2 md:right-[max(-70px,calc(50vw-740px))] md:left-auto md:size-[min(50vw,88svh)] md:-translate-y-[46%]" />
      <div className="wrap pointer-events-none relative z-10 pt-[clamp(40px,9svh,140px)] pb-[250px] md:pt-[clamp(40px,12svh,150px)] md:pb-[120px] [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
        <div className="mb-[30px] flex items-center gap-3.5 max-[360px]:gap-2.5">
          <span className="flex-none rounded-[18px] bg-brand px-3.5 pt-4 pb-2.5"><Logo /></span>
          <div>
            <p className="text-xl leading-snug font-medium tracking-tight">{site.name}</p>
            <p className="text-[15px] text-mute">
              {role.lead}{" "}
              <button type="button" onClick={nextRole} className="ml-0.5 min-h-[34px] rounded-[9px] bg-tint px-2.5 text-[15px] md:px-3 md:text-base font-medium whitespace-nowrap text-white active:scale-[.96] max-[360px]:px-2 max-[360px]:text-sm">
                {role.label}
                <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-1.5 inline size-3.5 fill-none stroke-current stroke-2 align-[-2px]" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 2l4 4-4 4M3 11V9a3 3 0 013-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 01-3 3H3" />
                </svg>
              </button>
            </p>
          </div>
        </div>
        {/* All headlines share one grid cell, so the page never jumps when the role changes */}
        <h1 className="grid max-w-[10.6em] text-[clamp(34px,4.9vw,62px)] md:max-w-[9.4em]">
          {roles.map((r, i) => (
            <span key={r.label} className={`[grid-area:1/1] ${i !== index ? "invisible" : changed ? "rise" : ""}`} aria-hidden={i !== index}>
              {r.problem} <span className="text-sky">{r.answer}</span>
            </span>
          ))}
        </h1>
        <p className="mt-6 md:mt-[min(32px,3svh)]" key={role.figure} role="status">
          <b className="block text-[clamp(50px,min(7vw,12svh),96px)] leading-[.95] font-medium tracking-[-.06em] whitespace-nowrap"><CountUp text={role.figure} /></b>
          <span className="mt-1.5 block text-mute md:text-[19px]">{role.caption}</span>
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 md:mt-[min(32px,3svh)]">
          <a href="#contact" className="btn">Start my project</a>
          <Link href="/proof" className="group -mx-1.5 flex min-h-11 flex-col rounded-lg bg-navy/85 px-1.5 py-1 justify-center leading-tight">
            <span className="font-medium underline decoration-line decoration-2 underline-offset-[5px] group-hover:decoration-white">Source of Proof</span>
            <span className="mt-1.5 text-[13px] whitespace-nowrap text-mute md:text-[15px]">{proof.length} companies, {total}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
