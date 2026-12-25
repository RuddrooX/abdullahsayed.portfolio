import Link from "next/link";
import { site } from "@/data/site";
import { Contact } from "./Contact";

const link = "inline-flex min-h-11 items-center hover:text-white";

export function Footer() {
  return (
    <footer className="navy overflow-hidden">
      <Contact />
      <div className="wrap relative z-[1] flex flex-wrap items-center gap-x-5 border-t border-line pt-3 pb-[96px] text-[15px] text-mute">
        <p className="mr-auto min-w-[13em] py-2">{site.name}, Dhaka</p>
        <Link href="/blog" className={link}>Blog</Link>
        <Link href="/achievements" className={link}>Competitions</Link>
        <a href={site.linkedin} className={link}>LinkedIn</a>
        <a href={`mailto:${site.email}`} className={link}>Email</a>
      </div>
    </footer>
  );
}
