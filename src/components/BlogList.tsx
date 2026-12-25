import Image from "next/image";
import Link from "next/link";
import { posts } from "@/data/posts";

export function PostGrid() {
  return (
    <div className="mt-9 grid gap-x-6 gap-y-8 md:grid-cols-2">
      {posts.map((post) => (
        <Link key={post.slug} href={`/blog/${post.slug}`} className="group grid grid-cols-[104px_1fr] items-center gap-x-4 md:block">
          <div className="aspect-square overflow-hidden rounded-2xl bg-navy md:mb-4 md:aspect-[1.9] md:rounded-[22px]">
            <Image src={post.image} alt="" className="size-full object-cover object-[50%_38%] transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div>
            <h3 className="text-lg group-hover:text-acc md:text-[22px]">{post.title}</h3>
            <p className="mt-1.5 text-[15px] leading-snug text-mute md:text-[17px]">{post.summary}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function BlogList() {
  return (
    <section id="blog" className="wrap band">
      <h2 className="title">From the blog. <span>Plain advice on calling, email and hiring for sales.</span></h2>
      <PostGrid />
      <p className="mt-9"><Link href="/blog" className="btn-line">All posts</Link></p>
    </section>
  );
}
