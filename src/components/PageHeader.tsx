import Link from "next/link";
import type { ReactNode } from "react";
import { JumpLink } from "./JumpLink";

const backLink = "mb-[22px] inline-flex min-h-11 items-center text-mute underline underline-offset-4";

export function PageHeader({ back, title, text, narrow = false, children }: { back: string; title: string; text: string; narrow?: boolean; children?: ReactNode }) {
  return (
    <header className="navy pt-[clamp(44px,8vh,90px)] pb-[clamp(40px,5vw,64px)]">
      <div className={`wrap ${narrow ? "max-w-[768px]!" : ""} ${children ? "grid items-end gap-x-12 gap-y-8 md:grid-cols-[1.3fr_1fr]" : ""}`}>
        <div>
          {back.startsWith("/")
            ? <Link href={back} className={backLink}>← All posts</Link>
            : <JumpLink to={back} className={backLink}>← Back to the site</JumpLink>}
          <h1 className="max-w-[15em] text-[clamp(33px,4.4vw,54px)]">{title}</h1>
          <p className="mt-[18px] max-w-[36em] text-mute">{text}</p>
        </div>
        {children}
      </div>
    </header>
  );
}
