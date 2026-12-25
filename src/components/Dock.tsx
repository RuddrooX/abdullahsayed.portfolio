"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./DotLetters";
import { JumpLink } from "./JumpLink";

const items = [
  { id: "work", label: "Work", wide: false },
  { id: "funnel", label: "Funnel", wide: true },
  { id: "journey", label: "Journey", wide: true },
];
const cell = "min-h-[46px] min-w-11 items-center justify-center rounded-[13px] px-[9px] text-base font-medium hover:bg-tint hover:text-ink sm:px-3.5";

export function Dock() {
  const path = usePathname();
  const [current, setCurrent] = useState("");

  useEffect(() => {
    setCurrent(path.startsWith("/blog") ? "blog" : path.startsWith("/work") ? "work" : path.startsWith("/proof") ? "proof" : "");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(({ isIntersecting, target }) => setCurrent((now) => (isIntersecting ? target.id : now === target.id ? "" : now))),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const id of [...items.map((item) => item.id), "contact"]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [path]);

  const switchTheme = () => {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    try { localStorage.setItem("as-theme", theme); } catch { /* private mode */ }
  };

  return (
    <nav aria-label="Main" className="fixed bottom-[max(14px,env(safe-area-inset-bottom))] left-1/2 z-20 flex w-max -translate-x-1/2 items-center gap-0.5 rounded-[19px] border border-line bg-card p-1.5 whitespace-nowrap text-mute shadow-[0_10px_30px_rgb(10_26_58/.2)]">
      <JumpLink aria-label="Home" className={`${cell} hidden text-ink min-[361px]:flex`}><Logo size="size-5" /></JumpLink>
      {items.map((item) => (
        <JumpLink key={item.id} to={item.id} className={`${cell} ${item.wide ? "hidden sm:flex" : "flex"} ${current === item.id ? "bg-tint text-ink" : ""}`}>{item.label}</JumpLink>
      ))}
      <Link href="/proof" className={`${cell} flex ${current === "proof" ? "bg-tint text-ink" : ""}`}>Proof</Link>
      <Link href="/blog" className={`${cell} hidden sm:flex ${current === "blog" ? "bg-tint text-ink" : ""}`}>Blog</Link>
      {path !== "/" && !path.startsWith("/proof") && <button type="button" onClick={switchTheme} aria-label="Switch between light and dark" className={`${cell} hidden min-[400px]:flex`}>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[19px]">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M12 3a9 9 0 010 18z" fill="currentColor" />
        </svg>
      </button>}
      <a href="#contact" className="btn ml-1 min-h-[46px]! rounded-[13px]! px-[17px]! text-base"><span>Start <span className="hidden sm:inline">my </span>project</span></a>
    </nav>
  );
}
