import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { proof, total } from "@/data/history";

const title = "Every company, every number";
const description = `7 companies since 2023. The dollar amounts add up to ${total}.`;
export const metadata: Metadata = { title, description, openGraph: { title, description } };

export default function ProofPage() {
  return (
    <article>
      <PageHeader back="" title={title} text={description} />
      <div className="wrap pt-6 pb-[clamp(70px,8vw,110px)] lg:pt-12">
        <ul>
          {proof.map((row) => {
            const body = (
              <>
                <span className="min-w-0 leading-snug">
                  <b className="block text-[19px] font-medium lg:text-[23px]">{row.company}</b>
                  <span className="block text-[15px] text-mute lg:text-[17px]">{row.year}, {row.detail}</span>
                </span>
                <b className="text-[23px] font-medium tracking-tight whitespace-nowrap lg:text-[32px]">{row.figure}</b>
              </>
            );
            const look = "grid min-h-[72px] grid-cols-[1fr_auto] items-center gap-4 border-b border-line py-3 lg:min-h-[84px]";
            return <li key={row.company}>{row.slug ? <Link href={`/work/${row.slug}`} className={`${look} transition-colors hover:text-acc`}>{body}</Link> : <div className={look}>{body}</div>}</li>;
          })}
        </ul>
        <p className="flex items-baseline justify-between gap-4 pt-6 lg:pt-8"><span className="text-[17px] text-mute lg:text-[20px]">Closed since 2023</span><b className="text-[clamp(36px,6vw,72px)] leading-none font-medium tracking-[-.05em]">{total}</b></p>
      </div>
    </article>
  );
}
