import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { BusRoute, Houses, Skyline, VideoCall } from "@/components/Scenes";
import desk from "@/images/desk.webp";
import elevate from "@/images/logo-elevate.webp";
import obito from "@/images/logo-obito.webp";
import shuttle from "@/images/logo-shuttle.webp";
import wellness from "@/images/logo-wellness.webp";

export type Case = {
  slug: string; industry: string; about: string; company: string; logo: StaticImageData; photo?: StaticImageData; scene: ReactNode;
  /** The visitor's problem, what changes, and how. Then the number that proves it. */
  problem: string; answer: string; plan: { title: string; text: string }[]; need: string; who: string; figure: string; caption: string;
  text: string; type: string;
  headline: string; role: string; dates: string; place: string;
  numbers: { figure: string; caption: string }[];
  steps: { title: string; text: string }[];
  post: string;
};

export const cases: Case[] = [
  {
    slug: "obito-digital", industry: "Marketing", about: "Marketing retainers, Buffalo, NY", company: "Obito Digital", logo: obito, scene: <Skyline />,
    problem: "Your work is good.", answer: "Your calendar should be full.", need: "I need more leads", who: "an agency owner",
    plan: [{ title: "Find", text: "businesses ready to buy." }, { title: "Call", text: "them before a competitor does." }, { title: "Book", text: "only the ones who fit." }],
    figure: "$56,000", caption: "in retainers that began as cold calls.",
    text: "Cold called US businesses, booked the discovery meetings, and signed Fetch Wireless and Peckman Law.", type: "B2B, outbound",
    headline: "$56,000 in retainers from cold calls.", role: "Sales & Account Specialist", dates: "February 2024 to January 2025", place: "Remote, Buffalo, New York",
    numbers: [{ figure: "47", caption: "qualified leads a month" }, { figure: "$3,500", caption: "a month from each client" }, { figure: "$56,000", caption: "total contract value" }],
    steps: [
      { title: "Find", text: "Sourced US businesses in Apollo.io, 47 qualified leads a month." },
      { title: "Meet", text: "Cold called them and booked discovery meetings with the good fits." },
      { title: "Sign", text: "Closed Fetch Wireless for 12 months and Peckman Law for 4, at $3,500 a month each." },
    ],
    post: "first-20-seconds",
  },
  {
    slug: "wellness-pro-academy", industry: "Coaching", about: "Online coaching programs, Wyoming", company: "Wellness Pro Academy", logo: wellness, scene: <VideoCall />,
    problem: "They love your content.", answer: "Now help them buy.", need: "my leads go quiet", who: "a coach",
    plan: [{ title: "Sort", text: "your audience by who is ready." }, { title: "Ask", text: "what is stopping them." }, { title: "Close", text: "without pressure or discounts." }],
    figure: "$37,000", caption: "from 24 sales in 1 quarter.",
    text: "Sold to individual buyers while supervising eight people on a 161,000-lead list.", type: "B2C, inbound",
    headline: "24 sales in one quarter, while leading a team of 8.", role: "Sales & GTM Executive", dates: "January to June 2025", place: "Remote, Wyoming",
    numbers: [{ figure: "$37,000", caption: "closed in Q2 2025" }, { figure: "24", caption: "program sales, about $1,540 each" }, { figure: "161,000", caption: "leads on the team’s list" }],
    steps: [
      { title: "Sort", text: "Worked a 161,000-lead list with a team of 8 that I supervised." },
      { title: "Talk", text: "Spoke with leads from the company’s Skool community." },
      { title: "Close", text: "Made 24 program sales in Q2 2025, about $1,540 each." },
    ],
    post: "think-about-it",
  },
  {
    slug: "elevate-living-estates", industry: "Property", about: "Short-stay rentals, UK", company: "Elevate Living Estates", logo: elevate, scene: <Houses />,
    problem: "Slow replies lose guests.", answer: "I answer every one.", need: "I reply too slowly", who: "a founder",
    plan: [{ title: "Answer", text: "every enquiry and every call." }, { title: "Offer", text: "the extra they’ll really use." }, { title: "Stay", text: "with them until checkout." }],
    figure: "43 of 43 guests", caption: "left 5 stars. Early check-ins up 30%.",
    text: "Handled bookings, guest calls and upsells for five UK Airbnb homes at £1,300 a day.", type: "B2C, inbound",
    headline: "43 guests. 43 five-star ratings.", role: "Inbound Sales & Guest Relations Specialist", dates: "May to August 2026", place: "Remote, London",
    numbers: [{ figure: "£1,300", caption: "a day to rent a home" }, { figure: "30%", caption: "higher early check-in uptake" }, { figure: "43 of 43", caption: "guests left five stars" }],
    steps: [
      { title: "Answer", text: "Took booking enquiries and guest calls for 5 UK Airbnb properties." },
      { title: "Offer", text: "Upsold early check-in and raised uptake by 30%." },
      { title: "Care", text: "Supported all 43 guests until after their stay. Every one left 5 stars." },
    ],
    post: "after-they-pay",
  },
  {
    slug: "shuttle", industry: "Transport", about: "Employee transport, Dhaka", company: "Shuttle", logo: shuttle, photo: desk, scene: <BusRoute />,
    problem: "HR needs you.", answer: "They just haven’t met you.", need: "I need more leads", who: "with an organisation",
    plan: [{ title: "Find", text: "who decides at each company." }, { title: "Call", text: "until I reach them." }, { title: "Win", text: "the account, not just a meeting." }],
    figure: "8 new routes", caption: "at $1,000+ each, opened by winning DHL and Commure.",
    text: "Found the decision-makers on LinkedIn, then made more than 110 calls a day until the right people said yes.", type: "B2B, outbound",
    headline: "2 key accounts that opened 8 new routes.", role: "B2B Sales & Key Accounts Manager", dates: "March to November 2025", place: "Dhaka",
    numbers: [{ figure: "110+", caption: "outbound calls a day" }, { figure: "2", caption: "key accounts: DHL and Commure" }, { figure: "8", caption: "new routes at $1,000+ each" }],
    steps: [
      { title: "Find", text: "Used Sales Navigator to find who decides at each company." },
      { title: "Call", text: "Made 110+ outbound calls a day and booked the interested ones." },
      { title: "Win", text: "Signed DHL and Commure (Augmedix), which opened 8 new routes at $1,000+ each." },
    ],
    post: "pick-20-companies",
  },
];
