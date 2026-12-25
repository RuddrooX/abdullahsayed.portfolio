import Link from "next/link";
import { card, posts } from "@/lib/posts";
import { PostGrid } from "./PostGrid";

/** The three newest posts on the home page. */
export function BlogList() {
  return (
    <section id="blog" className="wrap band">
      <h2 className="title mb-9">From the blog. <span>Plain sales advice you can use on your next call.</span></h2>
      <PostGrid posts={posts.slice(0, 3).map(card)} />
      <p className="mt-9"><Link href="/blog" className="btn-line">All {posts.length} posts</Link></p>
    </section>
  );
}
