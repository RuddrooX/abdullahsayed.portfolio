export const site = {
  name: "Abdullah Sayed",
  title: "GTM Sales Consultant",
  email: "abdullah.abusayedruddro@gmail.com",
  linkedin: "https://linkedin.com/in/sayedabdullah",
  url: "https://ruddroox.github.io/abdullahsayed.portfolio/",
  description:
    "GTM Sales Consultant in Dhaka. I find your buyers, book the calls and get the signature. $115,000+ closed since 2023.",
};

export const needs = ["more booked meetings", "an outbound campaign", "my leads followed up", "my enquiries answered", "my sales funnel set up", "a full-time sales rep"];
export const markets = ["the US", "the UK", "Bangladesh", "several countries"];
export const starts = ["as soon as possible", "next month", "in a few months"];

export type Role = { lead: string; label: string; problem: string; answer: string; figure: string; caption: string };

export const roles: Role[] = [
  { lead: "is a", label: "B2B sales specialist", problem: "Your buyers ignore cold emails.", answer: "I get them on the phone.", figure: "$78,500", caption: "closed in B2B deals" },
  { lead: "is a", label: "B2C sales rep", problem: "Your leads say “maybe later”.", answer: "I help them say yes today.", figure: "$37,000", caption: "from 24 sales in 1 quarter" },
  { lead: "is into", label: "GTM Engineering", problem: "Your tools don’t talk.", answer: "I make the follow-up run itself.", figure: "+34%", caption: "booked calls from automated follow-up" },
  { lead: "does", label: "GTM Sales Consultancy", problem: "Sales stop when you get busy.", answer: "I build the funnel that keeps going.", figure: "$115,000+", caption: "closed since 2023" },
];
