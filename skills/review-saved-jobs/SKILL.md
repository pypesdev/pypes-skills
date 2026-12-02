---
name: review-saved-jobs
description: List the user's saved jobs (newest first) and inspect any one of them in full. Use when the user wants to review their curated pipeline — not to search.
---

# review-saved-jobs

## When to use this skill

- "Show me my saved jobs"
- "What did I save this week?"
- "Pull up the Stripe role I saved"
- "What's the full description of job [id]?"
- The user wants to work with jobs *they already picked*, not discover new ones

## Steps

1. If the user asked for a list, call `mcp__pypes__list_saved` with no arguments.
2. Return a numbered list: `[1] Title · Company · saved <date>`.
3. If the user asked for one specific job (by title, company, or id), call
   `mcp__pypes__get_job` with the job id. Present:
   - Title, company, location, salary band
   - Posted date, saved date
   - Full description (truncate to 500 chars with "…" and offer to show more)
   - Any `rank_reason` or scoring metadata already attached

4. Offer `explain_fit` as a follow-up if the user is deciding whether to apply.

## Return shape (`list_saved`)

```json
{
  "jobs": [
    {
      "id": "job_...",
      "title": "...",
      "company": "...",
      "location": "...",
      "saved_at": "2026-11-30T..."
    }
  ],
  "total": 12
}
```

## Return shape (`get_job`)

Same fields as above, plus `description` (full markdown) and `rank_reason`.

## Do not

- Do not confuse *saved* with *queued*. `search_jobs` queries everything surfaced
  to the user; `list_saved` returns only jobs they've explicitly saved.
- Do not list more than 10 rows at once. If `total > 10`, show the first 10 and
  offer to paginate.
