export type Stage = {
  name: string;
  title: string;
  text: string;
  /** How I know this stage is finished */
  done: string;
  figure: string;
  caption: string;
  tools: { name: string; job: string }[];
};

export const stages: Stage[] = [
  {
    name: "Find", title: "Build the target list",
    text: "I work out who is a good fit, watch for buying signals such as new hiring, and find the person who decides. One list covers garment companies across Bangladesh.",
    done: "every name has a reason to call this week.",
    figure: "800", caption: "companies on one target list",
    tools: [{ name: "Sales Navigator", job: "Decision-makers" }, { name: "Wellfound", job: "Buying signals" }, { name: "Apollo.io", job: "Contact data" }],
  },
  {
    name: "Reach", title: "Call first, then follow up",
    text: "I start with the phone and back it up with email and LinkedIn, so a prospect hears from me in more than one place.",
    done: "they’ve had a call, an email and a LinkedIn message.",
    figure: "110+", caption: "cold calls a day at Shuttle",
    tools: [{ name: "ViciDial", job: "High-volume calls" }, { name: "Google Dialer", job: "Direct calls" }, { name: "LinkedIn", job: "Social touch" }],
  },
  {
    name: "Qualify", title: "Book only real meetings",
    text: "I ask what the business needs before I pitch. At Obby, automated email follow-up lifted booked calls by 34%.",
    done: "I know the problem, who decides and by when.",
    figure: "47", caption: "qualified leads a month at Obito Digital",
    tools: [{ name: "GoHighLevel", job: "Automated follow-up" }, { name: "Respond.io", job: "Inbound messages" }],
  },
  {
    name: "Close", title: "Get the signature",
    text: "I handle the objections, agree the terms and close, from one-off sales to 12-month retainers.",
    done: "the terms are agreed and signed.",
    figure: "$115,000+", caption: "closed since 2023",
    tools: [{ name: "Monday Sales CRM", job: "Deal pipeline" }, { name: "Keap", job: "Contact records" }],
  },
  {
    name: "Grow", title: "Keep the customer",
    text: "After the sale I stay in touch and offer the next useful thing. At Elevate that was early check-in.",
    done: "they’ve had a result and know what comes next.",
    figure: "30%", caption: "higher upsell uptake at Elevate",
    tools: [{ name: "Notion", job: "Account notes" }, { name: "Excel", job: "Reporting" }],
  },
];
