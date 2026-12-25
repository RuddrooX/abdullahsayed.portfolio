"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { markets, needs, people, site, starts } from "@/data/site";
import { connected, saveLead } from "@/lib/leads";
import { onNeed } from "@/lib/need";

const OTHER = "another country";
const typing = "border-b-2 border-sky bg-transparent px-1 leading-[1.35] text-white placeholder:text-mute focus:outline-none focus:border-white";

/** A choice inside the sentence. The mark after it stays on its line. */
function Choice({ label, options, value, onChange, end = "" }: { label: string; options: string[]; value: string; onChange: (value: string) => void; end?: string }) {
  return (
    <span className="whitespace-nowrap"><select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className="choice">
      {options.map((option) => <option key={option} className="bg-white text-base text-navy">{option}</option>)}
    </select>{end}</span>
  );
}

/** One sentence to finish. Abdullah’s answer to the chosen problem shows under it. */
export function Contact() {
  const [who, setWho] = useState(people[0]);
  const [need, setNeed] = useState(needs[0].need);
  useEffect(() => onNeed((ask) => { setWho(ask.who); setNeed(ask.need); }), []);
  const [market, setMarket] = useState(markets[0]);
  const [country, setCountry] = useState("");
  const [start, setStart] = useState(starts[0]);
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState(""); // hidden field that only bots fill in
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const typed = useRef<HTMLInputElement>(null);
  useEffect(() => { if (market === OTHER) typed.current?.focus({ preventScroll: true }); }, [market]);

  const answer = needs.find((item) => item.need === need) ?? needs[0];
  const place = market === OTHER ? country.trim() : market;
  const message = `Hi Abdullah, I’m ${who} and ${need}.${place ? ` My buyers are in ${place}.` : ""} I’d like to start ${start}.`;
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Fix my sales")}&body=${encodeURIComponent(message)}`;

  const send = async (event: FormEvent) => {
    event.preventDefault();
    if (trap || sending || !connected) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setStatus("Please add your email so I can reply.");
    setSending(true);
    setStatus("Sending…");
    try {
      await saveLead({ who, need, market: place || null, start_when: start, email: email.trim() });
      setStatus("Sent. Thank you, I’ll reply within 24 hours.");
      setEmail("");
    } catch {
      setStatus("That didn’t send. Please copy the message and email it to me instead.");
    }
    setSending(false);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setStatus(`Message copied. Send it to ${site.email}`);
    } catch {
      setStatus(`Copying is blocked here. Write to ${site.email}`);
    }
  };

  return (
    <section id="contact" className="screen">
      <div className="wrap relative z-[1] w-full">
        <h2 className="title">Want to hear yes more often? <span className="block">Tap your answers. I’ll reply within 24 hours.</span></h2>
        <form noValidate onSubmit={send} className="mt-5 grid gap-3 lg:mt-9 lg:grid-cols-[1.55fr_1fr] lg:gap-5">
          <div className="rounded-[24px] bg-card px-5 pt-4 pb-5 lg:rounded-[32px] lg:p-10">
            <p className="text-[clamp(20px,2.6vw,34px)] leading-[1.95] font-medium tracking-[-.025em]">
              Hi Abdullah, I’m <Choice label="Who are you?" options={people} value={who} onChange={setWho} /> and{" "}
              <Choice label="What’s the problem?" options={needs.map((item) => item.need)} value={need} onChange={setNeed} end="." /> My buyers are in{" "}
              {market === OTHER
                ? <span className="whitespace-nowrap"><input ref={typed} aria-label="Type your country" placeholder="type a country" autoComplete="country-name" maxLength={60} value={country} onChange={(e) => setCountry(e.target.value)} onBlur={() => { if (!country.trim()) setMarket(markets[0]); }} className={`${typing} w-[7.4em]`} />.</span>
                : <Choice label="Where are your buyers?" options={[...markets, OTHER]} value={market} onChange={setMarket} end="." />}{" "}
              I’d like to start <Choice label="When?" options={starts} value={start} onChange={setStart} end="." />
              {connected && <>{" "}Reach me at <span className="whitespace-nowrap"><input type="email" autoComplete="email" aria-label="Your email address" placeholder="your email" maxLength={200} value={email} onChange={(e) => setEmail(e.target.value)} className={`${typing} w-[9em]`} />.</span></>}
            </p>
            <input value={trap} onChange={(e) => setTrap(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-px" />
            <div className="mt-4 flex flex-wrap items-center gap-2.5 lg:mt-8">
              {connected
                ? <button type="submit" disabled={sending} className="btn min-w-[130px] disabled:opacity-60">Send</button>
                : <a href={mailto} onClick={() => setStatus("Your email app should be open with this message. If it isn’t, press Copy and send it yourself.")} className="btn min-w-[130px]">Send</a>}
              <button type="button" onClick={copy} className="btn-line">Copy</button>
            </div>
            <p role="status" className="text-[15px] leading-snug text-mute not-empty:mt-3">{status}</p>
          </div>
          <div aria-live="polite" className="rounded-[24px] bg-brand px-5 py-4 lg:flex lg:flex-col lg:justify-between lg:rounded-[32px] lg:p-10">
            <p key={need} className="rise text-[19px] leading-snug font-medium tracking-[-.02em] text-balance lg:text-[29px] lg:leading-[1.2]">{answer.first}</p>
            <p key={answer.proof} className="rise mt-1.5 text-[15px] leading-snug text-white lg:mt-6 lg:text-[18px]">{answer.proof}</p>
          </div>
        </form>
      </div>
    </section>
  );
}
