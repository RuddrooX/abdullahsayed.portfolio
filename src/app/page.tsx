import { BlogList } from "@/components/BlogList";
import { Funnel } from "@/components/Funnel";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Road } from "@/components/Road";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <div className="pb-[clamp(76px,8.5vw,124px)]">
      <Hero />
      <Work />
      <Road />
      <Funnel />
      <Road />
      <Journey />
      <Road />
      <BlogList />
    </div>
  );
}
