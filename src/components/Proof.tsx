import Link from "next/link";
import { proof, total } from "@/data/history";
import { CountUp } from "./CountUp";

/** Every company with its number, adding up to the total. */
export function Proof() {
  return (
    <section id="proof" className="screen">
      <div className="wrap relative z-[1] w-full">
        <h2 className="title">7 companies. <span>Every number, added up.</span></h2>
        <ul className="mt-4 border-t border-line lg:mt-[min(36px,3svh)]">
          {proof.map((row) => {
            const body = (
              <>
                <span className="min-w-0 leading-snug">
                  <b className="block text-[17px] font-medium lg:text-[min(21px,2.6svh)]">{row.company}</b>
                  <span className="block text-[13px] text-mute lg:text-[min(16px,2.1svh)] lg:leading-tight">{row.year}<span className="hidden lg:inline">{row.industry && `, ${row.industry}`}</span>, {row.detail}</span>
                </span>
                <b className="text-[22px] font-medium tracking-tight whitespace-nowrap lg:text-[min(30px,3.8svh)]">{row.figure}</b>
              </>
            );
            const look = "grid min-h-[54px] grid-cols-[1fr_auto] items-center gap-4 border-b border-line py-1.5 lg:min-h-[min(62px,6.6svh)] lg:py-0.5";
            return <li key={row.company}>{row.slug ? <Link href={`/work/${row.slug}`} className={`${look} transition-colors hover:border-white`}>{body}</Link> : <div className={look}>{body}</div>}</li>;
          })}
        </ul>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 lg:mt-[min(32px,2.6svh)]">
          <p><b className="block text-[clamp(50px,min(8vw,11svh),112px)] leading-[.95] font-medium tracking-[-.06em]"><CountUp text={total} /></b><span className="mt-1 block text-mute lg:text-[20px]">closed since 2023</span></p>
          <a href="#contact" className="btn hidden lg:inline-flex">Start my project</a>
        </div>
      </div>
    </section>
  );
}
