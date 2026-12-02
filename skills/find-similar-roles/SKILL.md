---
name: find-similar-roles
description: Given one job (by id or by rough description), return the most semantically similar jobs from the user's queue. Uses a vector index over job descriptions — surfaces matches keyword search would miss.
---

# find-similar-roles

## When to use this skill

- "Find jobs like [job id / this one]"
- "More like the Stripe role"
- "Anything similar to the fintech startup role I saved yesterday?"
- The user wants expansion from a known-good anchor, not a fresh keyword search

## Steps

1. Identify the anchor job. Either:
   - The user passed a job id — use it directly.
   - The user described a job they've seen before — call `mcp__pypes__search_jobs`
     first with their description, confirm the top hit with them, then use its id.

2. Call `mcp__pypes__get_similar_jobs` with:
   - `job_id` — the anchor
   - `limit` — default 5, raise to 10 only if the user asks for "more"

3. Summarize the returned matches. For each: title · company · the one dimension it
   matches on (tech stack / seniority / domain) — this is what makes similarity
   useful vs. a vague "these look alike".

4. Suggest `explain_fit` on the top match if the user hasn't seen it ranked yet.

## Return shape

```json
{
  "anchor_job_id": "job_...",
  "similar": [
    {
      "id": "job_...",
      "title": "...",
      "company": "...",
      "similarity_score": 0.87,
      "shared_signals": ["python", "fintech", "staff-level"]
    }
  ]
}
```

## Do not

- Do not use similarity for "is this a good job" — that's `explain-job-fit`.
  Similarity doesn't know the user's preferences, only the embedding geometry.
- Do not recommend jobs the user has already dismissed. Filter the response client-side
  if the `status` field on the returned rows is `dismissed`.
- Do not fetch more than 10 similar jobs by default — the long tail is noise.
