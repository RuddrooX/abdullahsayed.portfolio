"""Scores new leads from the website so the best ones get called first.

Reads leads without a score from Supabase over its REST API, gives each one
0 to 100 points, and saves the score and a priority back to the table.

Needs two environment variables: SUPABASE_URL and SUPABASE_SECRET_KEY.
"""
import json
import os
import urllib.request

NEED = {"I want to hire a sales rep": 55, "I don’t have enough leads": 50, "I do all the selling myself": 50,
        "My calls don’t turn into sales": 45, "My leads go quiet": 45, "I reply too slowly": 40}
MARKET = {"the US": 20, "the UK": 20}
FREE_MAIL = {"gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "icloud.com"}


def score(lead):
    """More points for a clear problem, a market and a work address."""
    points = NEED.get(lead["need"], 10)
    if lead.get("market"):
        points += MARKET.get(lead["market"], 15)
    if lead["email"].rsplit("@", 1)[-1].lower() not in FREE_MAIL:
        points += 25  # a work address
    return min(points, 100)


def priority(points):
    if points >= 85:
        return "call first"
    return "this week" if points >= 60 else "later"


def api(method, path, body=None):
    request = urllib.request.Request(
        os.environ["SUPABASE_URL"].rstrip("/") + "/rest/v1/" + path,
        data=json.dumps(body).encode() if body else None,
        method=method,
        headers={"apikey": os.environ["SUPABASE_SECRET_KEY"],
                 "Content-Type": "application/json",
                 "Prefer": "return=minimal",
                 "User-Agent": "score-leads"})
    with urllib.request.urlopen(request, timeout=30) as response:
        text = response.read()
    return json.loads(text) if text else None


def main():
    leads = api("GET", "leads?score=is.null&select=id,need,market,email")
    for lead in leads:
        points = score(lead)
        api("PATCH", f"leads?id=eq.{lead['id']}",
            {"score": points, "priority": priority(points)})
    # The log of a public repository is public, so print a count and no details.
    print(f"Scored {len(leads)} new leads")


if __name__ == "__main__":
    main()
