import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import call from "@/images/call.jpg";
import office from "@/images/office.jpg";

export type Post = { slug: string; title: string; summary: string; image: StaticImageData; alt: string; body: ReactNode };

const callOrEmail = (
  <>
    <p>Which one works? That is the wrong question. A call and an email do different jobs, and most outreach fails because it uses one to do the other’s work.</p>
    <h2>What a call is good at</h2>
    <p>A call gets you an honest answer quickly. Within a minute you can learn whether you have the right person, whether the problem is real, and what would stop them from buying. You also hear the hesitation that nobody writes in a reply.</p>
    <p>A call is bad at detail. Nobody remembers your pricing after a two-minute conversation they didn’t plan to have.</p>
    <h2>What an email is good at</h2>
    <p>An email holds the detail: the offer, the proof, the link to book. It can be forwarded to the person who signs. But on its own it is easy to ignore, because ignoring it costs nothing.</p>
    <h2>The order I like</h2>
    <ol>
    <li><b className="font-semibold">Look first.</b> Find one real reason to contact this company now, such as a new hire, a new location or an ad they are running.</li>
    <li><b className="font-semibold">Call.</b> Open with that reason, then ask one question. Don’t pitch yet.</li>
    <li><b className="font-semibold">Email the same day.</b> Use their words from the call. If they didn’t pick up, say you tried and give the reason in one line.</li>
    <li><b className="font-semibold">Follow up with something new.</b> “Just checking in” gives them nothing to answer. A useful example does.</li>
    <li><b className="font-semibold">Ask for a clear no.</b> It is kinder to both of you than six more emails.</li>
    </ol>
    <h2>If you can only do one thing</h2>
    <p>Pick 20 companies that truly fit and call all of them before you write a sequence for 2,000. What those 20 people tell you is the copy for your emails.</p>
  </>
);

const firstSalesHire = (
  <>
    <p>Hiring a salesperson feels like the way to get more sales. It is, but only if a few things exist before they start. Without them, a good rep spends the first two months guessing.</p>
    <h2>1. One clear buyer</h2>
    <p>“Any small business” is not a list anyone can call. Write down the kind of company, its size, and the job title of the person who feels the problem. If you have three types of buyer, pick the one that already pays you on time.</p>
    <h2>2. Proof from a real customer</h2>
    <p>One customer with a clear before and after is worth more than a brochure. Your rep will repeat that story on every call, so make sure it is true and you have permission to tell it.</p>
    <h2>3. A price they can say out loud</h2>
    <p>If every quote needs a meeting with you, your rep can’t close. Give them a starting price, and a limit for what they may offer without asking.</p>
    <h2>4. Somewhere to write things down</h2>
    <p>A simple CRM is enough. What matters is that every conversation has a next step and a date. If it lives in someone’s head, it leaves when they do.</p>
    <h2>5. A fair first target</h2>
    <p>In the first month, measure conversations and booked meetings, not revenue. Those show you whether the list and the message work. Revenue comes later, and by then you will know why.</p>
    <h2>A quick test</h2>
    <p>Try to explain who you sell to, what it costs and why they buy in under a minute. If you can, you are ready to hire. If you can’t, fix that first.</p>
  </>
);

export const posts: Post[] = [
  { slug: "call-or-email", title: "Cold call or cold email? Use both, in this order", summary: "The two do different jobs. Here is how I put them together.", image: call, alt: "Laptop screen showing Abdullah joining a video call", body: callOrEmail },
  { slug: "first-sales-hire", title: "What to have ready before you hire a salesperson", summary: "Five things that decide whether a new rep sells or guesses.", image: office, alt: "Abdullah at his desk, reflected in an office window", body: firstSalesHire },
];
