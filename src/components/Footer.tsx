import Link from "next/link";
import { site } from "@/data/site";
import { Contact } from "./Contact";
import { Wordmark } from "./DotLetters";
import { JumpLink } from "./JumpLink";
import { Portrait } from "./Portrait";

const columns = [
  [["Work", "work"], ["Funnel", "funnel"], ["Journey", "journey"]],
  [["Competitions", "/achievements"], ["Blog", "/blog"], ["Back to top", ""]],
];
const link = "flex min-h-11 items-center hover:text-sky max-[360px]:text-[15px]";

export function Footer() {
  return (
    <footer className="navy">
      <Contact />
      <div className="wrap">
        <div className="grid grid-cols-[repeat(3,auto)] justify-between gap-x-3.5 gap-y-6 pt-[clamp(60px,7vw,96px)] md:grid-cols-[1.6fr_1fr_1fr_1fr] md:gap-6">
          <div className="col-span-full md:col-span-1">
            <p className="text-xl leading-snug tracking-tight">{site.name}<br />B2B and B2C sales, Dhaka</p>
            <a href="#contact" className="btn mt-5">Work with me</a>
          </div>
          {columns.map((items, i) => (
            <div key={i}>{items.map(([label, to]) => to.startsWith("/")
              ? <Link key={label} href={to} className={link}>{label}</Link>
              : <JumpLink key={label} to={to} className={link}>{label}</JumpLink>)}</div>
          ))}
          <div>
            <a href={site.linkedin} className={link}>LinkedIn</a>
            <a href={`mailto:${site.email}`} className={link}>Email</a>
          </div>
        </div>
        <Wordmark />
      </div>
      <Portrait />
    </footer>
  );
}
