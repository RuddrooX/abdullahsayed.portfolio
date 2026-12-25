"use client";

import { useState, type FormEvent } from "react";
import { markets, needs, site, starts } from "@/data/site";
import { connected, saveLead } from "@/lib/leads";

const field = "max-w-full border-b-2 border-sky bg-transparent px-1 py-[3px] leading-[1.3] text-white placeholder:text-mute";

function Choice({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (value: string) => void }) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className={field}>
      {options.map((option) => <option key={option} className="bg-white text-base text-navy">{option}</option>)}
    </select>
  );
}

export function Contact() {
  const [need, setNeed] = useState(needs[0]);
  const [company, setCompany] = useState("");
  const [market, setMarket] = useState(markets[0]);
  const [start, setStart] = useState(starts[0]);
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState(""); // hidden field that only bots fill in
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("I’m looking for a full-time sales role, remote or in Dhaka.");

  const message = `Hi Abdullah, I need ${need} for ${company || "my company"}. We sell to customers in ${market}, and I'd like to start ${start}.${email ? ` You can reach me at ${email}.` : ""}`;
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Sales role")}&body=${encodeURIComponent(message)}`;

  const send = async (event: FormEvent) => {
    event.preventDefault();
    if (trap || sending || !connected) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setStatus("Please add your email so I can reply.");
    setSending(true);
    setStatus("Sending…");
    try {
      await saveLead({ need, company: company.trim() || null, market, start_when: start, email: email.trim() });
      setStatus("Sent. Thank you, I’ll reply by email.");
      setCompany("");
      setEmail("");
    } catch {
      setStatus("That didn’t send. Please use Open in email instead.");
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
      <div className="wrap relative z-[1] grid w-full items-end gap-x-12 gap-y-3 lg:grid-cols-[1.35fr_1fr]">
      <div>
      <h2 className="title">Ready to hear from more customers? <span>Finish the sentence.</span></h2>
      <form noValidate onSubmit={send} className="mt-5 lg:mt-10">
        <p className="text-[clamp(21px,2.2vw,29px)] leading-[1.8] font-medium tracking-[-.025em]">
          Hi Abdullah, I need <Choice label="What do you need?" options={needs} value={need} onChange={setNeed} /> for{" "}
          <input aria-label="Your company" placeholder="company name" maxLength={120} value={company} onChange={(e) => setCompany(e.target.value)} className={`${field} w-[9.5em]`} />. We sell to customers in{" "}
          <Choice label="Your market" options={markets} value={market} onChange={setMarket} />, and I’d like to start{" "}
          <Choice label="When" options={starts} value={start} onChange={setStart} />. You can reach me at{" "}
          <input type="email" autoComplete="email" aria-label="Your email address" placeholder="your email" maxLength={200} value={email} onChange={(e) => setEmail(e.target.value)} className={`${field} w-[9.5em]`} />.
        </p>
        <input value={trap} onChange={(e) => setTrap(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-px" />
        <div className="mt-6 mb-3 flex flex-wrap items-center gap-x-3 gap-y-3">
          {connected && <button type="submit" disabled={sending} className="btn disabled:opacity-60">Send</button>}
          <a href={mailto} className={connected ? "btn-line" : "btn"}>Open in email</a>
          <button type="button" onClick={copy} className="btn-line">Copy it</button>
        </div>
        <p role="status" className="text-[15px] text-mute">{status}</p>
      </form>
      </div>
      <div data-shape="portrait" role="img" aria-label="Portrait of Abdullah Sayed, arms crossed, made of dots" className="mx-auto h-[min(40svh,340px)] w-full lg:h-[min(76svh,680px)]" />
      </div>
    </section>
  );
}
