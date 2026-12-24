"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import desk from "@/images/desk.jpg";
import elevate from "@/images/logo-elevate.png";
import obito from "@/images/logo-obito.png";
import shuttle from "@/images/logo-shuttle.png";
import wellness from "@/images/logo-wellness.png";
import { BusRoute, Houses, Skyline, VideoCall } from "./Scenes";

type Case = {
  company: string; logo: StaticImageData; figure: string; caption: string; scene: ReactNode;
  result: string; text: string; type: string; photo?: StaticImageData;
};

const cases: Case[] = [
  { company: "Shuttle", logo: shuttle, figure: "8", caption: "new routes opened", scene: <BusRoute />, photo: desk, result: "Brought in DHL and Commure.", text: "Found the decision-makers on LinkedIn, then made more than 110 calls a day until the right people said yes.", type: "B2B, outbound" },
  { company: "Obito Digital", logo: obito, figure: "47", caption: "qualified leads a month", scene: <Skyline />, result: "Closed $56,000 in US retainers.", text: "Cold called US businesses, booked the discovery meetings, and signed Fetch Wireless and Peckman Law.", type: "B2B, outbound" },
  { company: "Wellness Pro Academy", logo: wellness, figure: "24", caption: "sales in one quarter", scene: <VideoCall />, result: "Closed $37,000 in coaching sales.", text: "Sold to individual buyers while supervising eight people on a 161,000-lead list.", type: "B2C, inbound" },
  { company: "Elevate Living Estates", logo: elevate, figure: "43 of 43", caption: "guests left five stars", scene: <Houses />, result: "Raised early check-in uptake by 30%.", text: "Handled bookings, guest calls and upsells for five UK Airbnb properties.", type: "B2C, inbound" },
];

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
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("go");
      observer.disconnect();
    }, { threshold: 0.35 });
    observer.observe(scene.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <article className={`w-[min(310px,82vw)] flex-none snap-start lg:w-auto ${item.photo ? "lg:col-span-3" : ""}`}>
      <div className={`mb-3.5 h-[318px] overflow-hidden rounded-[22px] bg-navy text-white lg:h-auto ${item.photo ? "lg:grid lg:grid-cols-[1.35fr_1fr]" : ""}`}>
        {item.photo && (
          <div className="relative hidden lg:block">
            <Image src={item.photo} alt="Abdullah’s desk with a calling dashboard on the monitor" fill className="object-cover object-[60%_35%]" />
          </div>
        )}
        <div ref={scene} className="flex h-full flex-col justify-between pt-6">
          <p className="px-6 pb-3 leading-snug text-[#c5d4f2]">
            <b className="block text-[clamp(40px,4.2vw,54px)] leading-[1.1] font-medium tracking-tighter text-white">{item.figure}</b>
            {item.caption}
          </p>
          {item.scene}
        </div>
      </div>
      <div className="flex min-h-[46px] items-center justify-between gap-3.5">
        <h3>{item.company}</h3>
        <CompanyLogo company={item.company} logo={item.logo} />
      </div>
      <p className="mt-0.5 mb-1.5 text-[19px] leading-snug font-medium tracking-tight">{item.result}</p>
      <p className="max-w-[38em] text-mute">{item.text}</p>
      <p className="mt-2 text-[15px] text-mute">{item.type}</p>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" className="wrap band">
      <h2 className="title">What happened after I called. <span>Every lit window, face and star is a real lead, sale or guest.</span></h2>
      <div tabIndex={0} role="region" aria-label="Client results" className="no-bar -mx-6 mt-10 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-x-6 lg:gap-y-12 lg:overflow-visible lg:px-0">
        {cases.map((item) => <CaseCard key={item.company} item={item} />)}
      </div>
    </section>
  );
}
