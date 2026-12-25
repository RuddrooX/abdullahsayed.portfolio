import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { PageHeader } from "@/components/PageHeader";
import { WinPhoto } from "@/components/WinPhoto";
import { awards } from "@/data/history";

export const metadata: Metadata = { title: "Achievements that shaped my GTM Sales mindset", description: "Marketing and branding solutions and start-up MVPs that Abdullah Sayed built and pitched to judges." };

const recognised = new Set([13, 41, 56, 63, 71, 78, 84, 89]);

export default function Achievements() {
  return (
    <article>
      <PageHeader back="journey" title="Achievements that shaped my GTM Sales mindset"
        text="With my teams, I built marketing and branding solutions for business cases, and start-up MVPs for ideation rounds. I’ve pitched 90+ times since 2021, and most ended in a no. That taught me to come back with something better.">
        <figure>
          <svg viewBox="0 0 300 120" role="img" aria-label="90 dots, one for each time I pitched, with 8 lit for the ones that earned recognition" className="go block w-full" style={{ "--n": 55 } as CSSProperties}>
            {Array.from({ length: 90 }, (_, i) => (
              <circle key={i} cx={10 + 20 * (i % 15)} cy={10 + 20 * Math.floor(i / 15)} r={recognised.has(i) ? 8 : 5} fill={recognised.has(i) ? "#fff" : "#2f58ab"} className="lit" style={{ "--i": i } as CSSProperties} />
            ))}
          </svg>
          <figcaption className="mt-[18px] text-[#c5d4f2]">Each dot is a time I pitched. White marks 2 wins, 5 runner-up finishes and 1 global top 10.</figcaption>
        </figure>
      </PageHeader>
      <div className="wrap pt-[clamp(52px,6vw,84px)] pb-[clamp(70px,8vw,110px)]">
        <h2 className="title">8 that earned recognition. <span>I’m in colour. The people in grey are my teammates.</span></h2>
        <p className="mt-4 text-mute">Tap a photo to see the original.</p>
        <ul className="mt-9 grid gap-x-6 gap-y-10 md:grid-cols-2 md:gap-y-14">
          {awards.map((award) => award.photo && award.me && (
            <li key={award.name}>
              <WinPhoto photo={award.photo} me={award.me} alt={`${award.name}, ${award.place}`} />
              <p className="mt-4 font-medium text-acc">{award.place}</p>
              <h3 className="mt-0.5 text-[22px]">{award.name}</h3>
              <p className="mt-0.5 text-mute">{award.host}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-12 grid gap-x-6 border-t border-line pt-8 max-md:gap-y-7 md:mt-16 md:grid-cols-2">
          {awards.filter((award) => !award.photo).map((award) => (
            <li key={award.name}>
              <p className="font-medium text-acc">{award.place}</p>
              <h3 className="mt-0.5 text-[22px]">{award.name}</h3>
              <p className="mt-0.5 text-mute">{award.host}</p>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
