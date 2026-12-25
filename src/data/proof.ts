import type { ShapeName } from "@/lib/shapes";

export type Proof = {
  id: string; company: string; place: string; type: "B2B" | "B2C"; dates: string; shape: ShapeName; scene: string;
  title: string; figure: string; caption: string;
  /** What was closed, in dollars, if it was a sale with a price */
  amount: number;
  clients: string[]; facts: [string, string][]; tools: string[]; slug?: string;
  campaigns?: [string, string][];
};

/** B2B first. The amounts add up to the total. */
export const proof: Proof[] = [
  {
    id: "awnn", company: "AWNN", place: "Marketing agency, Dhaka", type: "B2B", dates: "Aug to Nov 2026", shape: "campaigns", scene: "6 small pictures, one for each campaign",
    title: "Brands you grew up with. I pitched them.", figure: "$18,000", caption: "Basenote UK, 3 months at $6,000", amount: 18000,
    clients: [], facts: [["Cold", "Won Basenote UK with outbound calls and email."], ["Warm", "Took inbound briefs from big brands and pitched the content for them."]],
    campaigns: [["Sunsilk", "Bestination"], ["Coca-Cola", "Durga Puja campaign"], ["Dove", "Winter campaign"], ["Lifebuoy", "Rebranding"], ["Airtel to Cirkle", "Rebranding, with influencers"], ["Pepsodent", "Winter static posts"]],
    tools: ["Outbound calls", "Email outreach", "Pitch decks"],
  },
  {
    id: "shuttle", company: "Shuttle", place: "Employee transport, Dhaka", type: "B2B", dates: "Mar to Nov 2025", shape: "shuttle", scene: "A bus on a road with 8 stops, one for each route",
    title: "2 companies said yes. 8 routes opened.", figure: "$1,000+", caption: "for each route", amount: 0,
    clients: ["DHL", "Commure (Augmedix)"], facts: [["110+", "outbound calls a day"], ["2", "corporate accounts signed"], ["8", "new routes opened"]],
    tools: ["Sales Navigator", "Cold calling", "LinkedIn"], slug: "shuttle",
  },
  {
    id: "obito", company: "Obito Digital", place: "Marketing agency, Buffalo, NY", type: "B2B", dates: "Feb 2024 to Jan 2025", shape: "obito-digital", scene: "Offices at night with 47 lit windows, one for each lead in a month",
    title: "A cold call became a 12-month client.", figure: "$56,000", caption: "16 months of retainers at $3,500", amount: 56000,
    clients: ["Fetch Wireless, 12 months", "Peckman Law, 4 months"], facts: [["47", "qualified leads a month"], ["$3,500", "a month from each client"]],
    tools: ["Apollo.io", "Cold calling", "Discovery calls"], slug: "obito-digital",
  },
  {
    id: "obby", company: "Obby", place: "Marketing services, Los Angeles", type: "B2B", dates: "Feb to Apr 2026", shape: "pools", scene: "3 swimming pools, one for each pool builder",
    title: "3 pool builders in. 34% more calls booked.", figure: "$4,500", caption: "3 deals at $1,500", amount: 4500,
    clients: ["3 US pool builders"], facts: [["+34%", "booked calls, from automated follow-up"], ["Ads", "Called the leads that paid ads brought in."]],
    tools: ["Email automation", "Review requests", "Paid-ad leads"],
  },
  {
    id: "synergy", company: "Synergy Sail Technology", place: "Technology company, Dhaka", type: "B2B", dates: "Feb 2023 to May 2024", shape: "pages", scene: "7 signed pages, one for each client",
    title: "My first sales job. 7 clients signed.", figure: "7 clients", caption: "6 retainers and myWellabee", amount: 0,
    clients: ["myWellabee, online store"], facts: [["Signal", "Spotted myWellabee’s buying signals on Wellfound."], ["Award", "Quarterly Performance Award."]],
    tools: ["Wellfound", "Apollo.io", "Cold email"],
  },
  {
    id: "elevate", company: "Elevate Living Estates", place: "Short-stay homes, London", type: "B2C", dates: "May to Aug 2026", shape: "elevate-living-estates", scene: "5 houses under 43 stars, one star for each guest",
    title: "At £1,300 a day, guests expect perfect.", figure: "43 of 43", caption: "guests left 5 stars", amount: 0,
    clients: ["5 UK Airbnb homes"], facts: [["£1,300", "a day to rent a home"], ["+30%", "early check-in uptake"], ["Calls", "handled from enquiry to after checkout"]],
    tools: ["Airbnb", "Inbound calls", "Upselling"], slug: "elevate-living-estates",
  },
  {
    id: "wellness", company: "Wellness Pro Academy", place: "Online coaching, Wyoming", type: "B2C", dates: "Jan to Jun 2025", shape: "wellness-pro-academy", scene: "24 people, one for each sale",
    title: "161,000 leads. 8 people. 24 high-ticket sales.", figure: "$37,000", caption: "in 1 quarter, about $1,540 a sale", amount: 37000,
    clients: ["24 high-ticket coaching clients"], facts: [["161,000", "leads on the team’s list"], ["8", "people I led"], ["CRM", "Moved it from Keap to GoHighLevel."]],
    tools: ["Skool", "Keap", "GoHighLevel"], slug: "wellness-pro-academy",
  },
];
export const total = "$" + proof.reduce((sum, row) => sum + row.amount, 0).toLocaleString("en-US");
