import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { BusRoute, Houses, Skyline, VideoCall } from "@/components/Scenes";
import desk from "@/images/desk.jpg";
import elevate from "@/images/logo-elevate.png";
import obito from "@/images/logo-obito.png";
import shuttle from "@/images/logo-shuttle.png";
import wellness from "@/images/logo-wellness.png";

export type Case = {
  slug: string; industry: string; about: string; company: string; logo: StaticImageData; photo?: StaticImageData; scene: ReactNode;
  /** The number that stops the scroll, then three smaller ones */
  figure: string; caption: string; stats: { figure: string; caption: string }[];
  buyer: string; asks: string; did: string;
  text: string; type: string;
  headline: string; role: string; dates: string; place: string;
  numbers: { figure: string; caption: string }[];
  steps: { title: string; text: string }[];
  post: string;
};

export const cases: Case[] = [
  {
    slug: "shuttle", industry: "Transport", about: "Employee transport, Dhaka", company: "Shuttle", logo: shuttle, photo: desk, scene: <BusRoute />, figure: "8 routes", caption: "opened by winning DHL and Commure",
    stats: [{ figure: "110+", caption: "calls a day" }, { figure: "2", caption: "key accounts" }, { figure: "9", caption: "months" }],
    buyer: "HR and admin teams.", asks: "“Will staff get to work on time, every day?”", did: "Found who decides on Sales Navigator, called, met them and signed the account.",
    text: "Found the decision-makers on LinkedIn, then made more than 110 calls a day until the right people said yes.", type: "B2B, outbound",
    headline: "2 key accounts that opened 8 new routes.", role: "B2B Sales & Key Accounts Manager", dates: "March to November 2025", place: "Dhaka",
    numbers: [{ figure: "110+", caption: "outbound calls a day" }, { figure: "2", caption: "key accounts: DHL and Commure" }, { figure: "8", caption: "new routes opened" }],
    steps: [
      { title: "Find", text: "Used Sales Navigator to find who decides at each company." },
      { title: "Call", text: "Made 110+ outbound calls a day and booked the interested ones." },
      { title: "Win", text: "Signed DHL and Commure (Augmedix), which opened 8 new routes." },
    ],
    post: "pick-20-companies",
  },
  {
    slug: "obito-digital", industry: "Marketing", about: "Marketing retainers, Buffalo, NY", company: "Obito Digital", logo: obito, scene: <Skyline />, figure: "$56,000", caption: "in retainers from cold calls",
    stats: [{ figure: "47", caption: "leads a month" }, { figure: "$3,500", caption: "a month, each" }, { figure: "$78,500", caption: "across 3 agencies" }],
    buyer: "The owner.", asks: "“Will this bring customers, or just reports?”", did: "Sourced in Apollo.io, cold called, ran discovery and closed 12 and 4 month terms.",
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
    slug: "wellness-pro-academy", industry: "Coaching", about: "Online coaching programs, Wyoming", company: "Wellness Pro Academy", logo: wellness, scene: <VideoCall />, figure: "$37,000", caption: "in coaching sales in 1 quarter",
    stats: [{ figure: "24", caption: "sales" }, { figure: "$1,540", caption: "a sale" }, { figure: "8", caption: "people led" }],
    buyer: "The person who will use it.", asks: "“Will it work for someone like me?”", did: "Sold to Skool community leads and moved the CRM from Keap to GoHighLevel.",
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
    slug: "elevate-living-estates", industry: "Property", about: "Short-stay rentals, UK", company: "Elevate Living Estates", logo: elevate, scene: <Houses />, figure: "43 of 43", caption: "guests left 5 stars",
    stats: [{ figure: "+30%", caption: "early check-ins" }, { figure: "5", caption: "properties" }, { figure: "4", caption: "months" }],
    buyer: "The guest, comparing listings.", asks: "“Will someone answer if something goes wrong?”", did: "Answered every enquiry, upsold early check-in and stayed on until after the stay.",
    text: "Handled bookings, guest calls and upsells for five UK Airbnb properties.", type: "B2C, inbound",
    headline: "43 guests. 43 five-star ratings.", role: "Inbound Sales & Guest Relations Specialist", dates: "May to August 2026", place: "Remote, London",
    numbers: [{ figure: "5", caption: "properties looked after" }, { figure: "30%", caption: "higher early check-in uptake" }, { figure: "43 of 43", caption: "guests left five stars" }],
    steps: [
      { title: "Answer", text: "Took booking enquiries and guest calls for 5 UK Airbnb properties." },
      { title: "Offer", text: "Upsold early check-in and raised uptake by 30%." },
      { title: "Care", text: "Supported all 43 guests until after their stay. Every one left 5 stars." },
    ],
    post: "after-they-pay",
  },
];
