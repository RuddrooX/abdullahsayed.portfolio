"""Scores new leads from the website so the best ones get called first.

Reads leads without a score from Supabase over its REST API, gives each one
0 to 100 points, and saves the score and a priority back to the table.

Needs two environment variables: SUPABASE_URL and SUPABASE_SECRET_KEY.
"""
import json
import os
import urllib.request

NEED = {"I’m hiring for sales": 40, "I need more leads": 35, "I do all the selling": 35,
        "my calls don’t close": 30, "my leads go quiet": 30, "I reply too slowly": 30}
START = {"as soon as possible": 25, "next month": 15, "in a few months": 5}
MARKET = {"the US": 15, "the UK": 15}
FREE_MAIL = {"gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "icloud.com"}


def score(lead):
    """More points for a clear problem, a near start date, a market and a work address."""
    points = NEED.get(lead["need"], 10)
    points += START.get(lead.get("start_when"), 5)
    if lead.get("market"):
        points += MARKET.get(lead["market"], 10)
    if lead["email"].rsplit("@", 1)[-1].lower() not in FREE_MAIL:
        points += 15  # a work address
    return min(points, 100)


def priority(points):
    if points >= 80:
        return "call first"
    return "this week" if points >= 55 else "later"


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
    leads = api("GET", "leads?score=is.null&select=id,need,market,start_when,email")
    for lead in leads:
        points = score(lead)
        api("PATCH", f"leads?id=eq.{lead['id']}",
            {"score": points, "priority": priority(points)})
    # The log of a public repository is public, so print a count and no details.
    print(f"Scored {len(leads)} new leads")


if __name__ == "__main__":
    main()
