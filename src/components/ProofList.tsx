"use client";

import { proof } from "@/data/proof";
import { chosen, setShares } from "@/lib/proof-shapes";

setShares(proof.map((row) => row.amount));

/** Every company and its number. Pointing at one lights up its share of the dots. */
export function ProofList() {
  const light = (index: number) => { chosen.company = proof[index]?.amount ? index : -1; };
  return (
    <ul onPointerLeave={() => light(-1)}>
      {proof.map((row, i) => (
        <li key={row.id} className="border-b border-line last:border-0">
          <a href={`#${row.id}`} onPointerEnter={() => light(i)} onFocus={() => light(i)} onBlur={() => light(-1)} className="group flex min-h-11 items-center justify-between gap-3 leading-tight lg:min-h-[52px]">
            <span className="text-mute transition-colors group-hover:text-white lg:text-[19px]">{row.company}</span>
            <b className="font-medium whitespace-nowrap lg:text-[21px]">{row.figure === "$1,000+" ? "8 routes" : row.figure}</b>
          </a>
        </li>
      ))}
    </ul>
  );
}
