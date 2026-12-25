# Abdullah Sayed, sales portfolio

By Abdullah Sayed, GTM Sales Consultant in Dhaka.

Live site: https://ruddroox.github.io/abdullahsayed.portfolio/

A portfolio with a small lead pipeline behind the contact form.

## Built with

| Part | Technology |
| --- | --- |
| Site | Next.js, React and TypeScript, exported as static files |
| Styling | Tailwind CSS |
| Blog | Markdown files, turned into React components when the site is built |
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
- `content/blog`: one Markdown file for each post.
- `src/components`: one file for each part of the page.
- `public/portrait.bin`: the 24,000 particles of the portrait, drawn with WebGL in `Portrait`.
- `src/lib/shapes.ts`: the pictures the dots turn into. `DotStage` moves the dots between them.
- `src/lib`: the canvas runner, the dot alphabet and the lead form request.
- `supabase/leads.sql`: the leads table and its security rules.

## Add a blog post

Add a file to `content/blog` with the next number, like `13-my-post.md`. The highest number shows first.

```
---
title: The title of the post
summary: One sentence that makes people want to read it.
stage: Reach
cover: phone
ask: The question above the contact button.
---

First paragraph.

## First heading

> A line readers can copy.
```

`stage` is Find, Reach, Qualify, Close, Grow or Hire. `cover` is one of the names in `src/data/covers.json`.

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
