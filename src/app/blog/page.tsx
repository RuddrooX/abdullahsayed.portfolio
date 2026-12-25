import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { PostFilter } from "@/components/PostGrid";
import { card, posts, stages } from "@/lib/posts";

const title = "Sales advice you can use today";
const description = "Short posts for founders who still do the selling. Pick the part that’s stuck.";
export const metadata: Metadata = { title, description, openGraph: { title, description } };

export default function Blog() {
  return (
    <div>
      <PageHeader back="blog" title={title} text={description} />
      <div className="wrap pt-9 pb-[clamp(70px,8vw,110px)]"><PostFilter posts={posts.map(card)} stages={stages} /></div>
    </div>
  );
}
