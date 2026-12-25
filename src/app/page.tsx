import { Funnel } from "@/components/Funnel";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <div className="home navy">
      <Hero />
      <Work />
      <Funnel />
      <Journey />
    </div>
  );
}
