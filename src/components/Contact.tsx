"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { markets, needs, site } from "@/data/site";
import { connected, saveLead } from "@/lib/leads";
import { onNeed } from "@/lib/need";

const option = "min-h-12 rounded-[14px] bg-tint px-3.5 py-2.5 text-left text-base leading-snug font-medium transition-colors hover:bg-[#24488f] aria-pressed:bg-white aria-pressed:text-navy lg:min-h-[60px] lg:px-5 lg:text-[19px]";
const field = "min-h-[52px] w-full max-w-[420px] rounded-[14px] border-2 border-line bg-transparent px-4 text-[17px] text-white placeholder:text-mute focus:border-sky focus:outline-none";
const OTHER = "Other";

/** Tap the problem, tap the country, send. Everything else is asked in the reply. */
export function Contact() {
  const [need, setNeed] = useState("");
  useEffect(() => onNeed(setNeed), []);
  const [picked, setPicked] = useState("");
  const [country, setCountry] = useState("");
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState(""); // hidden field that only bots fill in
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("Open to projects and full-time roles, remote or in Dhaka.");
  const typed = useRef<HTMLInputElement>(null);
  useEffect(() => { if (picked === OTHER) typed.current?.focus({ preventScroll: true }); }, [picked]);

  const market = picked === OTHER ? country.trim() : picked;
  const message = `Hi Abdullah, ${need ? `${need.replace(/^My/, "my")}.` : "I need help with my sales."}${market ? ` My customers are in ${market}.` : ""} Can you help?`;
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Start my project")}&body=${encodeURIComponent(message)}`;

  const send = async (event: FormEvent) => {
    event.preventDefault();
    if (trap || sending || !connected) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setStatus("Please add your email so I can reply.");
    setSending(true);
    setStatus("Sending…");
    try {
      await saveLead({ need: need || "Help with sales", market: market || null, email: email.trim() });
      setStatus("Sent. Thank you, I’ll reply by email.");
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
        <h2 className="title">What’s slowing your sales? <span className="block">Tap one. I’ll take it from there.</span></h2>
        <form noValidate onSubmit={send} className="mt-5 lg:mt-9">
          <div role="group" aria-label="Your problem" className="grid grid-cols-2 gap-2 lg:grid-cols-3 lg:gap-3">
            {needs.map((text) => <button key={text} type="button" aria-pressed={need === text} onClick={() => setNeed(text)} className={option}>{text}</button>)}
          </div>
          <p id="where" className="mt-5 text-[17px] text-mute lg:mt-8 lg:text-[19px]">Where are your customers?</p>
          <div role="group" aria-labelledby="where" className="mt-2 flex flex-wrap gap-2 lg:gap-3">
            {[...markets, OTHER].map((text) => <button key={text} type="button" aria-pressed={picked === text} onClick={() => setPicked(text)} className={option}>{text.replace(/^the /, "")}</button>)}
          </div>
          {picked === OTHER && <input ref={typed} aria-label="Type your country" placeholder="Type your country" autoComplete="country-name" maxLength={60} value={country} onChange={(e) => setCountry(e.target.value)} className={`${field} mt-2 lg:mt-3`} />}
          {connected && <input type="email" autoComplete="email" aria-label="Your email address" placeholder="Your email, so I can reply" maxLength={200} value={email} onChange={(e) => setEmail(e.target.value)} className={`${field} mt-5 block`} />}
          <input value={trap} onChange={(e) => setTrap(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-px" />
          <div className="mt-6 mb-3 flex flex-wrap items-center gap-3 lg:mt-9">
            {connected
              ? <button type="submit" disabled={sending} className="btn disabled:opacity-60">Start my project</button>
              : <a href={mailto} onClick={() => setStatus("Your email app should be open with the message ready. If it isn’t, press Copy and send it yourself.")} className="btn">Start my project</a>}
            <button type="button" onClick={copy} className="btn-line">Copy</button>
          </div>
          <p role="status" className="text-[15px] text-mute">{status}</p>
        </form>
      </div>
    </section>
  );
}
