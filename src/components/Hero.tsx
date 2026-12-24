"use client";

import { useState } from "react";
import { roles, site } from "@/data/site";
import { Logo } from "./DotLetters";
import { Globe } from "./Globe";

export function Hero() {
  const [index, setIndex] = useState(0);
  const [notice, setNotice] = useState("");
  const role = roles[index];

  const nextRole = () => {
    setIndex((index + 1) % roles.length);
    setNotice("");
  };
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setNotice("Email address copied.");
    } catch {
      setNotice("Copying is blocked here. Press and hold the address to copy it.");
    }
  };

  return (
    <div className="navy relative min-h-[max(690px,100svh)] overflow-hidden">
      <Globe />
      <div className="wrap pointer-events-none relative z-10 pt-[clamp(44px,13vh,140px)] pb-[350px] md:pb-[120px] [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
        <div className="mb-[30px] flex items-center gap-4 max-[360px]:gap-2.5">
          <span className="flex-none rounded-[18px] bg-brand px-3.5 pt-4 pb-2.5"><Logo /></span>
          <div>
            <p className="text-xl leading-snug font-medium tracking-tight">{site.name}</p>
            <p className="text-[15px] text-mute">
              is {role.article}{" "}
              <button type="button" onClick={nextRole} className="ml-0.5 min-h-[34px] rounded-[9px] bg-tint px-3 text-base font-medium whitespace-nowrap text-white active:scale-[.96] max-[360px]:px-2 max-[360px]:text-sm">
                {role.label}
                <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-2 inline size-3.5 fill-none stroke-current stroke-2 align-[-2px]" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 2l4 4-4 4M3 11V9a3 3 0 013-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 01-3 3H3" />
                </svg>
              </button>
            </p>
          </div>
        </div>
        {/* All headlines share one grid cell, so the page never jumps when the role changes */}
        <h1 className="grid max-w-[10.6em] text-[clamp(38px,5.2vw,64px)] md:max-w-[9.4em]">
          {roles.map((r, i) => (
            <span key={r.label} className={`[grid-area:1/1] ${i === index ? "rise" : "invisible"}`} aria-hidden={i !== index}>
              {r.problem} <span className="text-sky">{r.answer}</span>
            </span>
          ))}
        </h1>
        <div className="mt-8 mb-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a href="#contact" className="btn">Work with me</a>
          <button type="button" onClick={copyEmail} className="min-h-11 text-mute underline decoration-line decoration-2 underline-offset-[6px] hover:text-white">{site.email}</button>
        </div>
        <p role="status" className="min-h-[3.2em] text-[15px] text-mute">{notice || role.proof}</p>
      </div>
    </div>
  );
}
