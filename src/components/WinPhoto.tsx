"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

/** An achievement photo in grey with Abdullah in colour. Pressing it shows the original photo. */
export function WinPhoto({ photo, me, alt }: { photo: StaticImageData; me: StaticImageData; alt: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [seen, setSeen] = useState(false);
  const [original, setOriginal] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSeen(true);
      observer.disconnect();
    }, { threshold: 0.45 });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <button ref={ref} type="button" aria-pressed={original} aria-label={`Original colours: ${alt}`} onClick={() => setOriginal(!original)}
      className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-navy">
      <Image src={photo} alt="" className={`size-full object-cover transition-[filter] duration-700 ${original ? "" : "brightness-[.82] grayscale"}`} />
      <Image src={me} alt="" className={`me absolute inset-0 size-full object-cover transition-opacity duration-1000 ${seen && !original ? "opacity-100" : "opacity-0"}`} />
    </button>
  );
}
