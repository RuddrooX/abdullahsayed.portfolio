type Job = { company: string; role: string; text: string; link?: { label: string; href: string } };

export const journey: { year: string; title: string; jobs: Job[] }[] = [
  { year: "2023", title: "Learned to open doors", jobs: [
    { company: "Synergy Sail Technology", role: "Sales Development Representative", text: "Won six retainer clients and signed myWellabee by following buying signals on Wellfound. Earned a Quarterly Performance Award." },
  ] },
  { year: "2024", title: "Learned to close", jobs: [
    { company: "Obito Digital", role: "Sales & Account Specialist", text: "Turned cold calls into two US retainers, one for 12 months and one for four, worth $56,000." },
  ] },
  { year: "2025", title: "Led a team and key accounts", jobs: [
    { company: "Wellness Pro Academy", role: "Sales & GTM Executive", text: "Supervised eight people while closing 24 coaching sales myself." },
    { company: "Shuttle", role: "B2B Sales & Key Accounts Manager", text: "Won DHL and Commure as key accounts, which opened eight new routes." },
  ] },
  { year: "2026", title: "Ran the whole funnel", jobs: [
    { company: "Obby", role: "Sales Development Specialist", text: "Closed three US pool builders. Automated email follow-up lifted booked calls by 34%." },
    { company: "Elevate Living Estates", role: "Inbound Sales & Guest Relations Specialist", text: "Took every guest from first enquiry to five-star review." },
    { company: "AWNN", role: "Sales & GTM Strategy Lead", text: "Signed Basenote UK for $18,000 and pitched six Unilever brands and Coca-Cola Bangladesh." },
  ] },
  { year: "Now", title: "Building my own", jobs: [
    { company: "Storiél", role: "Clothing brand", text: "I help with positioning, the offer and go-to-market.", link: { label: "Facebook", href: "https://www.facebook.com/storiel.global" } },
    { company: "Co.Lab Studio", role: "Influencer agency", text: "I run brand outreach and automate the follow-up.", link: { label: "Instagram", href: "https://www.instagram.com/colab_.studio/" } },
    { company: "Next", role: "GTM engineering", text: "I’m learning Clay, n8n and Make.com to connect lead data, buying signals and the CRM into one system." },
  ] },
];

export const climb = [
  { year: "2021", title: "Started entering", text: "National and international rounds, long before the results showed." },
  { year: "2022", title: "Global top 10", text: "Indian Case Challenge, IIT Kharagpur." },
  { year: "2025", title: "Runner-up, twice", text: "BizMaster with Anwar Cement Sheet. Vitalizer with Syngenta and Berger." },
  { year: "2026", title: "Champion", text: "MindSparks with Bank Asia, plus runner-up at Mechnoverse and Revel in the same year." },
];

export const awards = [
  { place: "Champion", name: "MindSparks’26", host: "Business case competition by Bank Asia" },
  { place: "Champion", name: "Hult Prize", host: "Social enterprise competition, East West University" },
  { place: "1st runner-up", name: "BizMaster’25", host: "Business case competition by Anwar Cement Sheet" },
  { place: "1st runner-up", name: "Mechnoverse’26 Bizverse", host: "Business case competition by BYD, Dubo Tech and Sustain Labs" },
  { place: "1st runner-up", name: "NITER IPE Revel’26", host: "Business case competition by PRAN-RFL Group" },
  { place: "2nd runner-up", name: "CaseSprint Season 2", host: "Business case competition by Dabur and Ghari Detergent" },
  { place: "2nd runner-up", name: "Vitalizer’25", host: "Business case competition by Syngenta, Berger and X Ceramics" },
  { place: "Global top 10", name: "Indian Case Challenge 2022", host: "Case competition by IIT Kharagpur" },
];
