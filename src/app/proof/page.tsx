import type { Metadata } from "next";
import Link from "next/link";
import { Campaigns } from "@/components/Campaigns";
import { CountUp } from "@/components/CountUp";
import { JumpLink } from "@/components/JumpLink";
import { ProofList } from "@/components/ProofList";
import { proof, total } from "@/data/proof";

const title = "Source of Proof";
const description = `${proof.length} companies. ${total} closed since 2023. Every client, number and tool behind it.`;
export const metadata: Metadata = { title, description, openGraph: { title, description } };

export default function ProofPage() {
  return (
    <article className="home navy">
      <section className="screen">
        <div className="wrap relative z-[1] grid w-full gap-x-16 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <JumpLink to="" className="inline-flex min-h-11 items-center text-mute underline underline-offset-4">← Back to the site</JumpLink>
            <h1 className="mt-1 text-[21px] tracking-tight text-mute lg:mt-6 lg:text-[28px]">{title}</h1>
            <p className="mt-1 text-[clamp(60px,9vw,128px)] leading-none font-medium tracking-[-.06em]"><CountUp text={total} /></p>
            <p className="mt-2 text-mute lg:mt-4 lg:text-[20px]">closed since 2023. Each dot is $100.</p>
          </div>
          <div data-shape="deals" role="img" aria-label="1,155 dots, one for every $100 closed. Each company’s share lights up in turn." className="mt-5 h-[clamp(100px,15svh,150px)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:h-[min(46svh,400px)] lg:self-center" />
          <div className="mt-4 lg:mt-10"><ProofList /></div>
        </div>
      </section>
      {proof.map((row) => (
        <section key={row.id} id={row.id} className="screen">
          <div className="wrap relative z-[1] grid w-full gap-x-16 lg:grid-cols-[1.12fr_1fr]">
            <div data-shape={row.shape} role="img" aria-label={row.scene} className="h-[clamp(130px,25svh,230px)] lg:col-start-2 lg:row-start-1 lg:h-[min(52svh,460px)] lg:self-center" />
            <div className="mt-6 lg:col-start-1 lg:row-start-1 lg:mt-0">
              <p className="text-[15px] leading-snug text-mute lg:text-[17px]"><b className="font-medium text-white">{row.company}</b>, {row.place}<br />{row.type}, {row.dates}</p>
              <h2 className="mt-3 text-[clamp(27px,3.7vw,50px)] leading-[1.08]! tracking-[-.04em]!">{row.title}</h2>
              <p className="mt-4 flex flex-wrap items-baseline gap-x-3 lg:mt-6">
                <b className="text-[clamp(42px,5.4vw,76px)] leading-none font-medium tracking-[-.05em] whitespace-nowrap text-sky"><CountUp text={row.figure} /></b>
                <span className="text-base text-mute lg:text-[19px]">{row.caption}</span>
              </p>
              {row.campaigns && <Campaigns items={row.campaigns} />}
              {row.clients.length > 0 && <p className="mt-4 text-[17px] leading-snug lg:mt-6 lg:text-[20px]">{row.clients.map((client, i) => <span key={client}>{i > 0 && <span className="text-mute"> and </span>}{client}</span>)}</p>}
              <dl className="mt-4 grid gap-y-2 lg:mt-5 lg:gap-y-2.5">
                {row.facts.map(([figure, text]) => (
                  <div key={figure} className="grid grid-cols-[72px_1fr] gap-x-3 text-base leading-snug lg:grid-cols-[96px_1fr] lg:text-[18px]">
                    <dt className="font-medium">{figure}</dt><dd className="text-mute">{text}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex flex-wrap items-center gap-1.5 lg:mt-7">
                <ul aria-label="Tools and channels" className="contents">{row.tools.map((tool) => <li key={tool} className="rounded-lg bg-tint px-2.5 py-1 text-[14px] leading-snug lg:text-[15px]">{tool}</li>)}</ul>
                {row.slug && <Link href={`/work/${row.slug}`} className="mr-2 inline-flex lg:ml-1.5 min-h-11 items-center underline decoration-line decoration-2 underline-offset-4 hover:decoration-white">See how<span className="sr-only"> at {row.company}</span></Link>}
              </div>
            </div>
          </div>
        </section>
      ))}
    </article>
  );
}
