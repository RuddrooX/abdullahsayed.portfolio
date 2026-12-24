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

const word = (text: string) =>
  ([...text] as Letter[]).map((letter, i) => <DotLetter key={i} letter={letter} className="h-auto min-w-0 flex-1" />);

export function Wordmark() {
  return (
    <div role="img" aria-label="Abdullah Sayed" className="mt-[clamp(40px,5vw,64px)] flex flex-col gap-5 md:flex-row md:gap-[4.2%]">
      <span className="flex gap-[3.6%] md:flex-[8]">{word("ABDULLAH")}</span>
      <span className="flex w-[62.5%] gap-[3.6%] text-sky md:w-auto md:flex-[5]">{word("SAYED")}</span>
    </div>
  );
}
