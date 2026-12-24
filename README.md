# Abdullah Sayed, sales portfolio

By Abdullah Sayed, B2B and B2C sales in Dhaka.

Live site: https://ruddroox.github.io/abdullahsayed.portfolio/

A portfolio with a small lead pipeline behind the contact form.

## Built with

| Part | Technology |
| --- | --- |
| Site | Next.js, React and TypeScript, exported as static files |
| Styling | Tailwind CSS |
| Animations | Canvas and SVG, no animation library |
| Leads | PostgreSQL on Supabase, saved through its REST API |
| Lead scoring | Python, run daily by GitHub Actions |
| Hosting | GitHub Pages, deployed on every push to `main` |
| Container | Docker, to run the built site anywhere |

## How a lead moves

1. A visitor finishes the sentence in the contact form and taps **Send**.
2. `src/lib/leads.ts` saves the lead to a PostgreSQL table through the Supabase REST API.
3. `scripts/score_leads.py` scores each new lead from 0 to 100 and marks it `call first`, `this week` or `later`.

Until Supabase is connected, the form opens the visitor's email app instead.

## Where things are

- `src/data`: all text, results and numbers. Edit these to change the content.
- `src/components`: one file for each part of the page.
- `src/lib`: the canvas runner, the dot alphabet and the lead form request.
- `supabase/leads.sql`: the leads table and its security rules.

## Run it

```bash
npm install
npm run dev
```

## Connect the lead form

1. Run `supabase/leads.sql` in the Supabase SQL Editor.
2. In GitHub, open Settings > Secrets and variables > Actions.
3. Add the variables `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` and `LEADS_ON` (`true`).
4. Add the secrets `SUPABASE_URL` and `SUPABASE_SECRET_KEY`.
5. Run the **Deploy site** workflow again.

Visitors can add a lead but can't read, change or delete one. The secret key is stored only in GitHub secrets.
