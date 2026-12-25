import type { StaticImageData } from "next/image";
import obito from "@/images/logo-obito.webp";
import shuttle from "@/images/logo-shuttle.webp";
import wellness from "@/images/logo-wellness.webp";
import type { ShapeName } from "@/lib/shapes";

/** What Abdullah did for people like the visitor. */
export type Fit = {
  name: string; shape: ShapeName;
  before: string; after: string; done: [string, string][];
  company: string; logo?: StaticImageData; figure: string; caption: string; href: string;
  /** What the contact sentence says when they press the button */
  who: string; need: string;
};

export const fits: Fit[] = [
  {
    name: "Founders", shape: "obito-digital", who: "a founder", need: "I do all the selling",
    before: "They ran the business.", after: "I made the calls.",
    done: [["Found", "47 qualified leads a month."], ["Called", "them cold and booked meetings."], ["Closed", "2 clients at $3,500 a month."]],
    company: "Obito Digital", logo: obito, figure: "$56,000", caption: "in retainers that began as cold calls.", href: "/work/obito-digital",
  },
  {
    name: "Coaches", shape: "wellness-pro-academy", who: "a coach", need: "my leads go quiet",
    before: "They loved the content.", after: "I helped them buy.",
    done: [["Led", "8 people on 161,000 leads."], ["Talked", "to buyers from the community."], ["Closed", "24 high-ticket sales."]],
    company: "Wellness Pro Academy", logo: wellness, figure: "$37,000", caption: "in 1 quarter, about $1,540 a sale.", href: "/work/wellness-pro-academy",
  },
  {
    name: "Brands", shape: "campaigns", who: "a brand owner", need: "I need more leads",
    before: "Big brands came in.", after: "I pitched the campaigns.",
    done: [["Won", "Basenote UK with cold calls."], ["Took", "the briefs from big brands."], ["Pitched", "Sunsilk, Dove and Coca-Cola."]],
    company: "AWNN", figure: "$18,000", caption: "from Basenote UK in 3 months.", href: "/proof#awnn",
  },
  {
    name: "Firms", shape: "shuttle", who: "with a firm", need: "I need more leads",
    before: "Big accounts were hard to reach.", after: "I kept calling.",
    done: [["Found", "who decides at each company."], ["Made", "110+ calls a day."], ["Won", "DHL and Commure."]],
    company: "Shuttle", logo: shuttle, figure: "8 new routes", caption: "at $1,000+ each.", href: "/work/shuttle",
  },
];
