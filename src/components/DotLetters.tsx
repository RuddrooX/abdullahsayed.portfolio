import { letters, type Letter } from "@/lib/letters";

export function DotLetter({ letter, className = "" }: { letter: Letter; className?: string }) {
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true" className={`block ${className}`}>
      {[...letters[letter]].map((bit, i) => (
        <circle key={i} cx={10 + 20 * (i % 4)} cy={10 + 20 * Math.floor(i / 4)} r="8.6" fill="currentColor" opacity={bit === "1" ? 1 : 0.18} />
      ))}
    </svg>
  );
}

export function Logo({ size = "size-[27px]" }: { size?: string }) {
  return (
    <span className="inline-flex gap-1.5">
      <DotLetter letter="A" className={size} />
      <DotLetter letter="S" className={size} />
    </span>
  );
}
