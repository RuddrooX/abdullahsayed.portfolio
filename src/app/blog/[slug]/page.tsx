import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Article } from "@/components/Article";
import { Cover } from "@/components/Cover";
import { PageHeader } from "@/components/PageHeader";
import { PostGrid } from "@/components/PostGrid";
import { card, posts } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return { title: post?.title, description: post?.summary, openGraph: { type: "article", title: post?.title, description: post?.summary } };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const index = posts.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const post = posts[index];
  const others = [...posts.slice(index + 1), ...posts.slice(0, index)];
  const next = [...others.filter((p) => p.stage === post.stage), ...others.filter((p) => p.stage !== post.stage)].slice(0, 3);
  return (
    <>
      <div className="read-bar" aria-hidden="true" />
      <article>
        <PageHeader narrow back="/blog" title={post.title} text={`By Abdullah Sayed. ${post.stage}, ${post.minutes} min read`} />
        <div className="article wrap max-w-[768px]!">
          {post.photo
            ? <Image src={post.photo.src} alt={post.photo.alt} className="mt-9 mb-2.5 aspect-[1.9] w-full rounded-[22px] object-cover object-[50%_38%]" />
            : <Cover name={post.cover} className="mt-9 mb-2.5 aspect-[1.9] w-full rounded-[22px]" />}
          <Article tokens={post.body} />
          <aside className="mt-12 rounded-[22px] bg-tint p-6 md:p-8">
            <p className="mt-0! text-[22px] leading-snug font-medium tracking-tight">{post.ask}</p>
            <a href="#contact" className="btn mt-5">Start my project</a>
          </aside>
        </div>
      </article>
      <div className="wrap band pb-[clamp(70px,8vw,110px)]">
        <h2 className="title mb-8">Read next</h2>
        <PostGrid posts={next.map(card)} />
      </div>
    </>
  );
}
