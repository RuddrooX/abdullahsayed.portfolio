import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { posts } from "@/data/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return { title: post?.title, description: post?.summary };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const index = posts.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const post = posts[index], next = posts[(index + 1) % posts.length];
  return (
    <article>
      <PageHeader narrow back="/#blog" title={post.title} text="By Abdullah Sayed, December 2026" />
      <div className="article wrap max-w-[768px]! pb-[clamp(70px,8vw,110px)]">
        <Image src={post.image} alt={post.alt} className="mt-9 mb-2.5 aspect-[1.9] w-full rounded-[22px] object-cover object-[50%_38%]" />
        {post.body}
        <p className="mt-10! border-t border-line pt-[22px]">Read next: <Link href={`/blog/${next.slug}`} className="underline underline-offset-4">{next.title}</Link></p>
      </div>
    </article>
  );
}
