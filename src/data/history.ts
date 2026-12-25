import type { StaticImageData } from "next/image";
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

export const journey: { year: string; added: string; title: string; jobs: Job[] }[] = [
  { year: "2023", added: "Open", title: "Learned to open doors", jobs: [
    { company: "Synergy Sail Technology", role: "Sales Development Representative", text: "Won six retainer clients and signed myWellabee by following buying signals on Wellfound. Earned a Quarterly Performance Award." },
  ] },
  { year: "2024", added: "Close", title: "Learned to close", jobs: [
    { company: "Obito Digital", role: "Sales & Account Specialist", text: "Turned cold calls into two US retainers, one for 12 months and one for four, worth $56,000." },
  ] },
  { year: "2025", added: "Lead", title: "Led a team and key accounts", jobs: [
    { company: "Wellness Pro Academy", role: "Sales & GTM Executive", text: "Supervised eight people while closing 24 coaching sales myself." },
    { company: "Shuttle", role: "B2B Sales & Key Accounts Manager", text: "Won DHL and Commure as key accounts, which opened eight new routes." },
  ] },
  { year: "2026", added: "Run it all", title: "Ran the whole funnel", jobs: [
    { company: "Obby", role: "Sales Development Specialist", text: "Closed three US pool builders. Automated email follow-up lifted booked calls by 34%." },
    { company: "Elevate Living Estates", role: "Inbound Sales & Guest Relations Specialist", text: "Took every guest from first enquiry to five-star review." },
    { company: "AWNN", role: "Sales & GTM Strategy Lead", text: "Signed Basenote UK for $18,000 and pitched six Unilever brands and Coca-Cola Bangladesh." },
  ] },
  { year: "Now", added: "Build", title: "Building my own", jobs: [
    { company: "Storiél", role: "Clothing brand", text: "I help with positioning, the offer and go-to-market.", link: { label: "Facebook", href: "https://www.facebook.com/storiel.global" } },
    { company: "Co.Lab Studio", role: "Influencer agency", text: "I run brand outreach and automate the follow-up.", link: { label: "Instagram", href: "https://www.instagram.com/colab_.studio/" } },
    { company: "Next", role: "GTM engineering", text: "I’m learning Clay, n8n and Make.com to connect lead data, buying signals and the CRM into one system." },
  ] },
];

type Award = { place: string; name: string; host: string; photo?: StaticImageData; me?: StaticImageData };

export const awards: Award[] = [
  { place: "Champion", name: "Hult Prize at EWU, 2025–26", host: "Social enterprise competition, East West University", photo: hult, me: hultMe },
  { place: "1st runner-up", name: "BizMaster’25", host: "Business case competition by Anwar Cement Sheet", photo: bizmaster, me: bizmasterMe },
  { place: "1st runner-up", name: "Mechnoverse’26 Bizverse", host: "Business case competition by BYD, Dubo Tech and Sustain Labs", photo: mechnoverse, me: mechnoverseMe },
  { place: "1st runner-up", name: "NITER IPE Revel’26", host: "Business case competition by PRAN-RFL Group", photo: revel, me: revelMe },
  { place: "2nd runner-up", name: "CaseSprint Season 2", host: "Business case competition by Dabur and Ghari Detergent", photo: casesprint, me: casesprintMe },
  { place: "2nd runner-up", name: "Vitalizers 3.0", host: "Business case competition by Syngenta, Berger and X Ceramics", photo: vitalizers, me: vitalizersMe },
  { place: "Champion", name: "MindSparks’26", host: "Business case competition by Bank Asia" },
  { place: "Global top 10", name: "Indian Case Challenge 2022", host: "Case competition by IIT Kharagpur" },
];
