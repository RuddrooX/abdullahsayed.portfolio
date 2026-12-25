import { BlogList } from "@/components/BlogList";
import { Funnel } from "@/components/Funnel";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Signal } from "@/components/Signal";
import { Work } from "@/components/Work";
import { cases } from "@/data/cases";

export default function Home() {
  return (
    <div className="pb-[clamp(76px,8.5vw,124px)]">
      <Hero />
      <Work cases={cases} />
      <Signal />
      <Funnel />
      <Signal />
      <Journey />
      <Signal />
      <BlogList />
    </div>
  );
}
