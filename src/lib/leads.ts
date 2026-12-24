export type Lead = {
  need: string;
  company: string | null;
  market: string;
  start_when: string;
  email: string;
};

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const key = process.env.NEXT_PUBLIC_SUPABASE_KEY ?? "";

/** The form falls back to email until Supabase is connected. */
export const connected = /^https:\/\/[a-z0-9]+\.supabase\.co$/.test(url) && /^(sb_publishable_|eyJ)/.test(key);

/** Saves a lead through the Supabase REST API. Visitors can add leads but never read them. */
export async function saveLead(lead: Lead): Promise<void> {
  const response = await fetch(`${url}/rest/v1/leads`, {
    method: "POST",
    headers: { apikey: key, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify(lead),
  });
  if (!response.ok) throw new Error(`Supabase answered ${response.status}`);
}
