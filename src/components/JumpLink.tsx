"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";

const home = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`;

/**
 * Links to a section of the home page, or to its top when there is no section.
 * On GitHub Pages next/link changes the address but doesn't scroll to the section,
 * so this is a plain link that does the scrolling itself.
 */
export function JumpLink({ to = "", ...rest }: { to?: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const href = to ? `${home}#${to}` : home;
  const jump = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || location.pathname !== home) return;
    const target = to ? document.getElementById(to) : document.body;
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView();
    history.replaceState(history.state, "", href);
  };
  return <a {...rest} href={href} onClick={jump} />;
}
