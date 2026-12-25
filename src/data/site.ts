export const site = {
  name: "Abdullah Sayed",
  title: "GTM Sales Consultant",
  email: "abdullah.abusayedruddro@gmail.com",
  linkedin: "https://linkedin.com/in/sayedabdullah",
  url: "https://ruddroox.github.io/abdullahsayed.portfolio/",
  description:
    "GTM Sales Consultant in Dhaka. I find your buyers, book the calls and get the signature. $115,000+ closed since 2023.",
};

/** The choices in the contact sentence: "I’m [who] and [need]." */
export const people = ["a founder", "a coach", "a brand owner", "an agency owner", "with a firm"];
/** Each problem, what Abdullah does first, and where it worked before */
export const needs: { need: string; first: string; proof: string }[] = [
  { need: "I need more leads", first: "I’ll find who’s ready to buy, then call them.", proof: "47 qualified leads a month at Obito Digital" },
  { need: "my leads go quiet", first: "I’ll set up follow-up that runs itself.", proof: "34% more booked calls at Obby" },
  { need: "my calls don’t close", first: "I’ll find where buyers say no, then fix it.", proof: "24 high-ticket sales at Wellness Pro Academy" },
  { need: "I reply too slowly", first: "I’ll answer your enquiries while they still want to buy.", proof: "43 of 43 guests left 5 stars at Elevate" },
  { need: "I do all the selling", first: "I’ll take over the calls, so you can run the business.", proof: "110+ calls a day at Shuttle" },
  { need: "I’m hiring for sales", first: "Good timing. I’m open to full-time roles, remote or in Dhaka.", proof: "$115,500 closed since 2023" },
];
export const markets = ["the US", "the UK", "Bangladesh"];
export const starts = ["as soon as possible", "next month", "in a few months"];

export type Role = { lead: string; label: string; problem: string; answer: string; figure: string; caption: string };

export const roles: Role[] = [
  { lead: "is a", label: "B2B sales specialist", problem: "Your buyers ignore cold emails.", answer: "I get them on the phone.", figure: "$78,500", caption: "closed in B2B deals" },
  { lead: "is a", label: "B2C sales rep", problem: "Your leads say “maybe later”.", answer: "I help them say yes today.", figure: "$37,000", caption: "from 24 high-ticket sales in 1 quarter" },
  { lead: "is into", label: "GTM Engineering", problem: "Your tools don’t talk.", answer: "I make the follow-up run itself.", figure: "+34%", caption: "booked calls from automated follow-up" },
  { lead: "does", label: "GTM Sales Consultancy", problem: "Sales stop when you get busy.", answer: "I build the funnel that keeps going.", figure: "$115,000+", caption: "closed since 2023" },
];
