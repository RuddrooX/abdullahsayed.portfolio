import Link from "next/link";
import { site } from "@/data/site";
import { Contact } from "./Contact";
import { Wordmark } from "./DotLetters";
import { JumpLink } from "./JumpLink";
import { Me } from "./Me";

const columns: [string, string][][] = [
  [["Work", "work"], ["Funnel", "funnel"], ["Journey", "journey"]],
  [["Source of Proof", "/proof"], ["Blog", "/blog"], ["Achievements", "/achievements"]],
];
const link = "flex min-h-11 items-center hover:text-sky";

export function Footer() {
  return (
    <footer className="navy overflow-hidden">
      <Contact />
      <div className="wrap relative border-t border-line pt-9 lg:grid lg:grid-cols-[1fr_1.15fr] lg:gap-x-10 lg:pt-14">
        <div className="relative z-[1]">
          <p className="text-[21px] leading-snug tracking-tight lg:text-[26px]">{site.name}<br /><span className="text-mute">{site.title}</span></p>
          <a href="#contact" className="btn mt-5">Start my project</a>
          <nav aria-label="Footer" className="mt-6 grid grid-cols-[repeat(3,auto)] justify-between gap-x-4 lg:mt-14 lg:justify-start lg:gap-x-16">
            {columns.map((items, i) => (
              <div key={i}>{items.map(([label, to]) => to.startsWith("/")
                ? <Link key={label} href={to} className={link}>{label}</Link>
                : <JumpLink key={label} to={to} className={link}>{label}</JumpLink>)}</div>
            ))}
            <div>
              <a href={site.linkedin} className={link}>LinkedIn</a>
              <a href={`mailto:${site.email}`} className={link}>Email</a>
              <JumpLink className={link}>Back to top</JumpLink>
            </div>
          </nav>
        </div>
        <Me />
      </div>
      <div className="wrap relative z-[1] -mt-6 pb-[104px] lg:mt-0"><Wordmark /></div>
    </footer>
  );
}
