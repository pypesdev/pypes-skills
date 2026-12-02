---
name: search-hiring-pipeline
description: Search the user's Pypes queue by keyword, role, company, location, remote, salary, or posting date. Returns ranked matches from jobs Pypes has already surfaced — not a fresh web scrape.
---

# search-hiring-pipeline

## When to use this skill

- "Find [role] jobs in my queue"
- "Any jobs at [company]?"
- "Show me remote [X] roles over $[Y]"
- "What came in this week?"
- "Senior backend roles in NYC"
- The user is looking for existing matches in their own pipeline, not discovering
  new jobs on the open web

## Steps

1. Parse the user's query into `mcp__pypes__search_jobs` parameters. Available
   filters (all optional, combine freely):
   - `query` — free-text keyword
   - `company` — company name filter
   - `location` — city / region / "remote"
   - `remote` — boolean
   - `min_salary`, `max_salary` — numeric
   - `posted_after`, `posted_before` — ISO date
   - `status` — `queued`, `saved`, `dismissed`, `applied`

2. **Do not rewrite the user's intent.** If they say "senior backend over 180k",
   pass `query: "senior backend"` + `min_salary: 180000`. Don't substitute
   "software engineer" or widen the salary band.

3. Call `mcp__pypes__search_jobs` with the parsed parameters.

4. Summarize the top 3 results. For each: title · company · location · one-line
   fit reasoning (from the returned `rank_reason` field if present).

5. End with a next action the user can take:
   > "Want me to `explain_fit` on #1, or pull more like this with
   > `get_similar_jobs`?"

## Return shape

```json
{
  "results": [
    {
      "id": "job_...",
      "title": "...",
      "company": "...",
      "location": "...",
      "salary_min": 180000,
      "salary_max": 220000,
      "posted_at": "2026-11-28T...",
      "rank": 1,
      "rank_reason": "..."
    }
  ],
  "total": 42,
  "cursor": "..."
}
```

Paginate with `cursor` if the user asks for "more" or "next 10".

## Do not

- Do not call this to discover jobs that aren't in the user's pipeline yet. Pypes
  only searches what it has surfaced for *this* user. Fresh discovery happens on
  the Pypes side via scheduled scans; the user can't force a scan from here.
- Do not call `search_jobs` with no filters as a "show everything" — use
  `list_saved` or paginate with explicit `status: queued`.
- Do not stringify the whole result list. Three rows + a next action is the
  format.
