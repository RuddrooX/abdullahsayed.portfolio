import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { BusRoute, Houses, Skyline, VideoCall } from "@/components/Scenes";
import desk from "@/images/desk.jpg";
import elevate from "@/images/logo-elevate.png";
import obito from "@/images/logo-obito.png";
import shuttle from "@/images/logo-shuttle.png";
import wellness from "@/images/logo-wellness.png";

export type Case = {
  slug: string; company: string; logo: StaticImageData; photo?: StaticImageData; scene: ReactNode;
  figure: string; caption: string; result: string; text: string; type: string;
  headline: string; role: string; dates: string; place: string;
  numbers: { figure: string; caption: string }[];
  steps: { title: string; text: string }[];
  post: string;
};

export const cases: Case[] = [
  {
    slug: "shuttle", company: "Shuttle", logo: shuttle, photo: desk, scene: <BusRoute />, figure: "8", caption: "new routes opened",
    result: "Brought in DHL and Commure.", text: "Found the decision-makers on LinkedIn, then made more than 110 calls a day until the right people said yes.", type: "B2B, outbound",
    headline: "2 key accounts that opened 8 new routes.", role: "B2B Sales & Key Accounts Manager", dates: "March to November 2025", place: "Dhaka",
    numbers: [{ figure: "110+", caption: "outbound calls a day" }, { figure: "2", caption: "key accounts: DHL and Commure" }, { figure: "8", caption: "new routes opened" }],
    steps: [
      { title: "Found who decides", text: "Used LinkedIn Sales Navigator to find the person in each company who could say yes." },
      { title: "Called every day", text: "Made more than 110 outbound calls a day and turned the interested ones into booked calls." },
      { title: "Won the accounts", text: "Converted booked calls into accounts with DHL and Commure (Augmedix), which opened eight new routes." },
    ],
    post: "pick-20-companies",
  },
  {
    slug: "obito-digital", company: "Obito Digital", logo: obito, scene: <Skyline />, figure: "47", caption: "qualified leads a month",
    result: "Closed $56,000 in US retainers.", text: "Cold called US businesses, booked the discovery meetings, and signed Fetch Wireless and Peckman Law.", type: "B2B, outbound",
    headline: "$56,000 in retainers that began as cold calls.", role: "Sales & Account Specialist", dates: "February 2024 to January 2025", place: "Remote, Buffalo, New York",
    numbers: [{ figure: "47", caption: "qualified leads a month" }, { figure: "$3,500", caption: "a month from each client" }, { figure: "$56,000", caption: "total contract value" }],
    steps: [
      { title: "Built the pipeline", text: "Sourced 47 qualified leads a month through outbound calls with Apollo.io." },
      { title: "Booked the meetings", text: "Turned those calls into discovery meetings with US business owners." },
      { title: "Signed two clients", text: "Closed Fetch Wireless for 12 months and Peckman Law for four, each at $3,500 a month." },
    ],
    post: "first-20-seconds",
  },
  {
    slug: "wellness-pro-academy", company: "Wellness Pro Academy", logo: wellness, scene: <VideoCall />, figure: "24", caption: "sales in one quarter",
    result: "Closed $37,000 in coaching sales.", text: "Sold to individual buyers while supervising eight people on a 161,000-lead list.", type: "B2C, inbound",
    headline: "24 sales in one quarter, while leading a team of 8.", role: "Sales & GTM Executive", dates: "January to June 2025", place: "Remote, Wyoming",
    numbers: [{ figure: "$37,000", caption: "closed in Q2 2025" }, { figure: "24", caption: "program sales, about $1,540 each" }, { figure: "161,000", caption: "leads on the team’s list" }],
    steps: [
      { title: "Worked warm leads", text: "Turned leads from the company’s Skool community into buyers." },
      { title: "Led the team", text: "Supervised eight people working through a list of 161,000 leads." },
      { title: "Kept selling", text: "Closed 24 program sales myself in Q2 2025, worth $37,000 in total." },
    ],
    post: "think-about-it",
  },
  {
    slug: "elevate-living-estates", company: "Elevate Living Estates", logo: elevate, scene: <Houses />, figure: "43 of 43", caption: "guests left five stars",
    result: "Raised early check-in uptake by 30%.", text: "Handled bookings, guest calls and upsells for five UK Airbnb properties.", type: "B2C, inbound",
    headline: "43 guests. 43 five-star ratings.", role: "Inbound Sales & Guest Relations Specialist", dates: "May to August 2026", place: "Remote, London",
    numbers: [{ figure: "5", caption: "properties looked after" }, { figure: "30%", caption: "higher early check-in uptake" }, { figure: "43 of 43", caption: "guests left five stars" }],
    steps: [
      { title: "Answered enquiries", text: "Handled inbound booking and guest calls for five Airbnb properties." },
      { title: "Offered the next useful thing", text: "Offered guests early check-in and raised uptake by 30%." },
      { title: "Stayed until the end", text: "Looked after each guest from first enquiry to after their stay. All 43 left five stars." },
    ],
    post: "after-they-pay",
  },
];
