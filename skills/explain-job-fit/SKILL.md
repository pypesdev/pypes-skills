---
name: explain-job-fit
description: Explain why Pypes ranked a specific job at its position. Pulls the scoring rubric and applies it to the job in question — returns reasoning, not just a number.
---

# explain-job-fit

## When to use this skill

- "Why did Pypes rank this job at #3?"
- "What's wrong with the [company] role that I'm not seeing?"
- "What does Pypes think of job [id]?"
- "Show me the scoring criteria"
- The user is deciding whether to apply and wants transparent reasoning, not a bare
  score

## Steps

1. If the user hasn't asked about a specific job yet, call
   `mcp__pypes__get_scoring_criteria` and present the rubric (dimensions, weights,
   anything explicit). Offer to apply it to a specific job next.

2. For a specific job, call `mcp__pypes__explain_fit` with:
   - `job_id` — required

3. Parse the response into a short structured answer:
   - Overall rank (e.g., #3 of 47 in queue)
   - Top two reasons it ranked where it did (one positive, one negative is ideal)
   - One actionable note (e.g., "If your resume listed Rust experience, this would
     move to top 5")

4. If the user disagrees, do not argue. Offer `get_scoring_criteria` so they can see
   the rubric, and point at `pypes.dev/portal/scoring` where they can tune their
   own preferences.

## Return shape (`explain_fit`)

```json
{
  "job_id": "job_...",
  "rank": 3,
  "total_in_queue": 47,
  "dimensions": [
    { "name": "role_match",   "score": 0.9, "reason": "..." },
    { "name": "seniority",    "score": 0.7, "reason": "..." },
    { "name": "comp_signal",  "score": 0.4, "reason": "listed band is 20% below your floor" }
  ],
  "actionable": "..."
}
```

## Do not

- Do not explain fit for jobs the user hasn't seen — this is a *retrospective*
  tool. If they're searching, use `search-hiring-pipeline` first.
- Do not invent dimensions. Only summarize what `explain_fit` actually returned.
- Do not treat the rank as gospel if the user has new context. The rubric reflects
  the user's *stated* preferences from their profile — a shift in preference means
  the rank will update on the next scan.
