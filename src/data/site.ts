export const site = {
  name: "Abdullah Sayed",
  email: "abdullah.abusayedruddro@gmail.com",
  linkedin: "https://linkedin.com/in/sayedabdullah",
  url: "https://ruddroox.github.io/abdullahsayed.portfolio/",
  description:
    "B2B and B2C sales from Dhaka. $115,000+ closed since 2023 for companies in the US, the UK and Bangladesh.",
};

export const needs = ["a full-time sales rep", "an outbound sales rep", "someone for inbound leads", "an account manager"];
export const markets = ["the US", "the UK", "Bangladesh", "several countries"];
export const starts = ["as soon as possible", "next month", "in a few months"];

export type Role = { article: "a" | "an"; label: string; problem: string; answer: string; proof: string };

export const roles: Role[] = [
  { article: "a", label: "B2B sales rep", problem: "Your buyers ignore cold emails.", answer: "I get them on the phone.", proof: "$115,000+ closed since 2023, from Dhaka." },
  { article: "a", label: "B2C closer", problem: "Your leads say “maybe later”.", answer: "I help them say yes today.", proof: "$37,000 from 24 coaching sales in one quarter." },
  { article: "an", label: "account manager", problem: "Your customers buy once.", answer: "I give them a reason to stay.", proof: "43 of 43 guests left five stars at Elevate Living Estates." },
  { article: "a", label: "future GTM engineer", problem: "Your tools don’t talk.", answer: "I make the follow-up run itself.", proof: "Automated email follow-up lifted booked calls by 34% at Obby." },
];
