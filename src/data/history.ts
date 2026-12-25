import type { StaticImageData } from "next/image";
import mindsparks from "@/images/competitions/mindsparks.webp";
import mindsparksMe from "@/images/competitions/mindsparks-me.webp";
import bizmaster from "@/images/competitions/bizmaster.webp";
import bizmasterMe from "@/images/competitions/bizmaster-me.webp";
import casesprint from "@/images/competitions/casesprint.webp";
import casesprintMe from "@/images/competitions/casesprint-me.webp";
import hult from "@/images/competitions/hult.webp";
import hultMe from "@/images/competitions/hult-me.webp";
import mechnoverse from "@/images/competitions/mechnoverse.webp";
import mechnoverseMe from "@/images/competitions/mechnoverse-me.webp";
import revel from "@/images/competitions/revel.webp";
import revelMe from "@/images/competitions/revel-me.webp";
import vitalizers from "@/images/competitions/vitalizers.webp";
import vitalizersMe from "@/images/competitions/vitalizers-me.webp";

type Job = { company: string; role: string; text: string; link?: { label: string; href: string } };
export type Year = { year: string; added: string; figure: string; caption: string; title: string; jobs: Job[]; stack: string[] };

export const journey: Year[] = [
  { year: "2023", added: "Open", figure: "7 clients", caption: "won in my first sales role", title: "Learned to open doors", stack: ["Apollo.io", "Wellfound", "Cold email"], jobs: [
    { company: "Synergy Sail Technology", role: "Sales Development Representative", text: "Won 6 retainer clients. Signed myWellabee, an online store, by following buying signals on Wellfound. Earned a Quarterly Performance Award." },
  ] },
  { year: "2024", added: "Close", figure: "$56,000", caption: "closed so far", title: "Learned to close", stack: ["Apollo.io", "Cold calling", "Discovery calls"], jobs: [
    { company: "Obito Digital", role: "Sales & Account Specialist", text: "Turned cold calls into 2 retainers: Fetch Wireless for 12 months and Peckman Law for 4. Then handled Fetch Wireless’s inbound calls." },
  ] },
  { year: "2025", added: "Lead", figure: "$93,000", caption: "closed so far", title: "Led a team and key accounts", stack: ["Sales Navigator", "Skool", "Keap", "GoHighLevel"], jobs: [
    { company: "Wellness Pro Academy", role: "Sales & GTM Executive", text: "Led 8 people and closed 24 sales myself. Moved the CRM from Keap to GoHighLevel." },
    { company: "Shuttle", role: "B2B Sales & Key Accounts Manager", text: "Won DHL and Commure, which opened 8 new routes." },
  ] },
  { year: "2026", added: "Run it all", figure: "$115,500", caption: "closed so far", title: "Ran the whole funnel", stack: ["Email automation", "Calendly", "Upselling", "Proposals"], jobs: [
    { company: "Obby", role: "Sales Development Specialist", text: "Closed 3 pool builders. Automated follow-up lifted booked calls by 34%." },
    { company: "Elevate Living Estates", role: "Inbound Sales & Guest Relations", text: "43 of 43 guests left 5 stars." },
    { company: "AWNN", role: "Sales & GTM Strategy Lead", text: "Signed Basenote UK. Pitched 6 Unilever brands and Coca-Cola Bangladesh." },
  ] },
  { year: "Now", added: "Build", figure: "2 brands", caption: "I’m helping to grow", title: "Building my own", stack: ["Learning Clay", "n8n", "Make.com"], jobs: [
    { company: "Storiél", role: "Clothing brand", text: "Positioning, the offer and go-to-market.", link: { label: "Facebook", href: "https://www.facebook.com/storiel.global" } },
    { company: "Co.Lab Studio", role: "Influencer agency", text: "Brand outreach and automated follow-up.", link: { label: "Instagram", href: "https://www.instagram.com/colab_.studio/" } },
  ] },
];

/** Every company, newest first. The dollar amounts add up to the total. */
export const proof = [
  { company: "AWNN", industry: "Marketing", year: "2026", figure: "$18,000", detail: "Basenote UK, 3 months at $6,000" },
  { company: "Elevate Living Estates", industry: "Property", year: "2026", figure: "43 of 43", detail: "guests left 5 stars", slug: "elevate-living-estates" },
  { company: "Obby", industry: "Marketing", year: "2026", figure: "$4,500", detail: "3 pool builders at $1,500" },
  { company: "Shuttle", industry: "Transport", year: "2025", figure: "8 routes", detail: "from DHL and Commure", slug: "shuttle" },
  { company: "Wellness Pro Academy", industry: "Coaching", year: "2025", figure: "$37,000", detail: "24 sales, about $1,540 each", slug: "wellness-pro-academy" },
  { company: "Obito Digital", industry: "Marketing", year: "2024", figure: "$56,000", detail: "16 months of retainers at $3,500", slug: "obito-digital" },
  { company: "Synergy Sail Technology", year: "2023", figure: "7 clients", detail: "6 retainers and myWellabee" },
];
export const total = "$" + proof.filter((row) => row.figure.startsWith("$")).reduce((sum, row) => sum + Number(row.figure.replace(/\D/g, "")), 0).toLocaleString("en-US");

type Award = { place: string; name: string; host: string; photo?: StaticImageData; me?: StaticImageData };

export const awards: Award[] = [
  { place: "Champion", name: "MindSparks’26", host: "Business case competition at Ahsanullah University, presented by SheSTEM", photo: mindsparks, me: mindsparksMe },
  { place: "Champion", name: "Hult Prize at EWU, 2025–26", host: "Social enterprise competition, East West University", photo: hult, me: hultMe },
  { place: "1st runner-up", name: "BizMaster’25", host: "Business case competition by Anwar Cement Sheet", photo: bizmaster, me: bizmasterMe },
  { place: "1st runner-up", name: "Mechnoverse’26 Bizverse", host: "Business case competition by BYD, Dubo Tech and Sustain Labs", photo: mechnoverse, me: mechnoverseMe },
  { place: "1st runner-up", name: "NITER IPE Revel’26", host: "Business case competition by PRAN-RFL Group", photo: revel, me: revelMe },
  { place: "2nd runner-up", name: "CaseSprint Season 2", host: "Business case competition by Dabur and Ghari Detergent", photo: casesprint, me: casesprintMe },
  { place: "2nd runner-up", name: "Vitalizers 3.0", host: "Business case competition by Syngenta, Berger and X Ceramics", photo: vitalizers, me: vitalizersMe },
  { place: "Global top 10", name: "Indian Case Challenge 2022", host: "Case competition by IIT Kharagpur" },
];
