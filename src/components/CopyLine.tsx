"use client";

import { useState } from "react";

/** A line the reader can say or send, with a button to copy it. */
export function CopyLine({ text }: { text: string }) {
  const [label, setLabel] = useState("Copy");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setLabel("Copied");
    } catch {
      setLabel("Press and hold to copy");
    }
    setTimeout(() => setLabel("Copy"), 1800);
  };
  return (
    <div className="mt-5 rounded-[18px] border border-line bg-card px-5 pt-[18px] pb-2.5">
      <blockquote className="text-[19px] leading-normal font-medium tracking-tight">{text}</blockquote>
      <button type="button" onClick={copy} aria-live="polite" className="-ml-1 min-h-11 px-1 text-[15px] font-medium text-acc">{label}</button>
    </div>
  );
}
