import { Funnel } from "@/components/Funnel";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Work } from "@/components/Work";
import { cases } from "@/data/cases";

export default function Home() {
  return (
    <div className="home navy">
      <Hero />
      <Work cases={cases.map(({ slug, industry, company, logo, problem, answer, plan, need, who, figure, caption }) => ({ slug, industry, company, logo, problem, answer, plan, need, who, figure, caption }))} />
      <Funnel />
      <Journey />
    </div>
  );
}
