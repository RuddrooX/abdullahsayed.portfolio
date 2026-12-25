import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { PostGrid } from "@/components/PostGrid";
import { Reveal } from "@/components/Reveal";
import { SceneFrame } from "@/components/SceneFrame";
import { cases } from "@/data/cases";
import { card, posts } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => cases.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = cases.find((c) => c.slug === slug);
  return { title: item?.company, description: item?.headline, openGraph: { title: `${item?.company}: ${item?.headline}`, description: item?.text } };
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const index = cases.findIndex((c) => c.slug === slug);
  if (index < 0) notFound();
  const item = cases[index], next = cases[(index + 1) % cases.length];
  const main = posts.find((post) => post.slug === item.post)!;
  const advice = [main, ...posts.filter((post) => post !== main && post.stage === main.stage), ...posts.filter((post) => post.stage !== main.stage)].slice(0, 3);
  return (
    <>
      <PageHeader back="work" title={item.headline} text={`${item.company}. ${item.role}, ${item.dates}.`}>
        <SceneFrame className="overflow-hidden rounded-[22px] bg-navy-2">{item.scene}</SceneFrame>
      </PageHeader>
      <div className="wrap band">
        <dl className="grid gap-x-6 gap-y-7 border-b border-line pb-11 sm:grid-cols-3">
          {item.numbers.map(({ figure, caption }) => (
            <div key={caption} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-mute">{caption}</dt>
              <dd className="text-[clamp(38px,4.4vw,56px)] leading-none font-medium tracking-tighter">{figure}</dd>
            </div>
          ))}
        </dl>
        <h2 className="title mt-[clamp(56px,7vw,92px)]">How it happened</h2>
        <ol className="mt-9 grid gap-9 lg:grid-cols-3 lg:gap-6">
          {item.steps.map((step, i) => (
            <li key={step.title}>
              <Reveal>
                <span aria-hidden="true" className="mb-4 flex gap-1.5">{item.steps.map((s, n) => <i key={s.title} className={`size-2.5 rounded-full ${n <= i ? "bg-acc" : "bg-line"}`} />)}</span>
                <h3>{step.title}</h3>
                <p className="mt-1.5 max-w-[34em] text-mute">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 rounded-[22px] bg-tint px-6 py-5">
          <span className="rounded-xl bg-white px-3.5 py-2.5"><Image src={item.logo} alt={`${item.company} logo`} className="h-9 w-auto" /></span>
          <p className="text-mute">{item.type}<br />{item.place}</p>
        </div>
      </div>
      <div className="wrap band">
        <h2 className="title mb-8">The advice behind it</h2>
        <PostGrid posts={advice.map(card)} />
      </div>
      <div className="wrap band pb-[clamp(70px,8vw,110px)]">
        <Link href={`/work/${next.slug}`} className="group flex items-end justify-between gap-6 border-t border-line pt-8">
          <span><span className="text-mute">Next: {next.company}</span><span className="mt-1 block max-w-[16em] text-[clamp(26px,3.4vw,40px)] leading-tight font-medium tracking-tight group-hover:text-acc">{next.headline}</span></span>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="mb-2 size-8 flex-none fill-none stroke-acc stroke-2 transition-transform group-hover:translate-x-1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16M13 5l7 7-7 7" /></svg>
        </Link>
      </div>
    </>
  );
}
