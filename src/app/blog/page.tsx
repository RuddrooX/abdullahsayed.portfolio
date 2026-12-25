import type { Metadata } from "next";
import { PostGrid } from "@/components/BlogList";
import { PageHeader } from "@/components/PageHeader";

const title = "Blog";
const description = "Plain advice on calling, email and hiring for sales.";
export const metadata: Metadata = { title, description, openGraph: { title, description } };

export default function Blog() {
  return (
    <div>
      <PageHeader back="blog" title={title} text={description} />
      <div className="wrap pb-[clamp(70px,8vw,110px)]"><PostGrid /></div>
    </div>
  );
}
