import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { PageHeader } from "@/components/PageHeader";
import { awards, climb } from "@/data/history";

export const metadata: Metadata = { title: "Case competitions" };

const recognised = new Set([13, 41, 56, 63, 71, 78, 84, 89]);

export default function Achievements() {
  return (
    <article>
      <PageHeader back="/#journey" title="90+ case competitions. More than 80 without a prize. I kept entering."
        text="Since 2021, alongside work and my degree, I’ve built the case, faced the judges, heard no, and signed up for the next one. It is the same muscle you need on call 109 of the day.">
        <figure>
          <svg viewBox="0 0 300 120" role="img" aria-label="90 dots, one for each competition, with 8 lit for the ones that earned recognition" className="go block w-full" style={{ "--n": 55 } as CSSProperties}>
            {Array.from({ length: 90 }, (_, i) => (
              <circle key={i} cx={10 + 20 * (i % 15)} cy={10 + 20 * Math.floor(i / 15)} r={recognised.has(i) ? 8 : 5} fill={recognised.has(i) ? "#fff" : "#2f58ab"} className="lit" style={{ "--i": i } as CSSProperties} />
            ))}
          </svg>
          <figcaption className="mt-[18px] text-[#c5d4f2]">Each dot is an entry. White marks 2 wins, 5 runner-up finishes and 1 global top 10.</figcaption>
        </figure>
      </PageHeader>
      <div className="wrap pb-[clamp(70px,8vw,110px)]">
        <ol className="grid gap-x-6 gap-y-5 pt-[clamp(44px,5vw,68px)] md:grid-cols-4">
          {climb.map((step) => (
            <li key={step.year} className="border-t-[3px] border-line pt-4 last:border-brand">
              <b className="mb-2.5 block text-4xl leading-[1.1] font-medium tracking-[-.05em]">{step.year}</b>
              <h3>{step.title}</h3>
              <p className="mt-1 text-base text-mute">{step.text}</p>
            </li>
          ))}
        </ol>
        <h2 className="mt-[clamp(48px,6vw,76px)] text-[clamp(26px,3vw,36px)]">The eight that came through</h2>
        <ul className="pt-5">
          {awards.map((award) => (
            <li key={award.name} className="grid items-baseline gap-x-7 gap-y-1 border-b border-line py-5 md:grid-cols-[180px_1fr]">
              <b className="font-medium text-acc">{award.place}</b>
              <div><h3>{award.name}</h3><p className="text-mute">{award.host}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
