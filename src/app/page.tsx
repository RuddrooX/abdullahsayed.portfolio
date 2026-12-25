import { Funnel } from "@/components/Funnel";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Proof } from "@/components/Proof";
import { Work } from "@/components/Work";
import { cases } from "@/data/cases";

export default function Home() {
  return (
    <div className="home navy">
      <Hero />
      <Work cases={cases.map(({ slug, industry, about, company, logo, figure, caption, stats, buyer, asks, did }) => ({ slug, industry, about, company, logo, figure, caption, stats, buyer, asks, did }))} />
      <Funnel />
      <Journey />
      <Proof />
    </div>
  );
}
