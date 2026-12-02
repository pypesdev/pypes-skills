---
name: recommend-next-hire
description: Recommend a single next hire for the user's org based on open requisitions and the shape of the chart. Returns the role, its parent chain, a one-line reason, and a confidence score.
---

# recommend-next-hire

## When to use this skill

- "Who should I hire next?"
- "What's my next hire?"
- "Where should I put the next FTE?"
- "If I had budget for one more person, who?"
- The user is making a hiring decision and wants a grounded recommendation rather than a guess

## Steps

1. Call `mcp__pypes__org_next_hire_reco`. No arguments; scoped to the member's org.

2. If `role` is null:
   - If `reason` mentions "no org chart", point at `pypes.dev/` to build one
   - If `reason` mentions "too thin for a shape-based reco", suggest refining the chart or marking a role open
   - Either way, do not make up a recommendation

3. If `role` is non-null, present:
   - The recommended title + person (if filled)
   - The parent chain so the user sees where it sits in the org (e.g. "CEO → Head of Sales → Account Executive")
   - The `reason` string, verbatim or lightly rephrased
   - The `confidence` score as a qualitative tag: 0.8+ = "high", 0.5-0.8 = "medium", < 0.5 = "exploratory"

4. If confidence is medium or lower, offer `view-org-chart` so the user can inspect the full shape before trusting the pick.

## Return shape (`org.next_hire_reco`)

```json
{
  "org_id": "uuid",
  "role": {
    "id": "uuid",
    "extractor_id": "head-of-ops",
    "title": "Head of Ops",
    "person": "",
    "parent_role_id": "<ceo-uuid>",
    "headcount": 1,
    "open_count": 1,
    "is_contractor": false
  },
  "parent_chain": ["CEO"],
  "reason": "role is already flagged open and sits under the function with the most downstream headcount",
  "confidence": 0.9,
  "resolved_at": "2026-12-02T15:00:00Z"
}
```

## Reasoning signals

The handler uses two signals in order:

1. **Open requisitions (confidence 0.9):** any role already marked open takes priority. Among multiple opens, picks the one whose function has the most downstream headcount — that function is the most strained.

2. **Thinnest peer group (confidence 0.5):** if nothing is explicitly open, compares groups of siblings sharing a parent and picks the group with the smallest median headcount. The smallest child in that group is the pick.

## Do not

- Do not treat this as a rubber stamp. The reco is shape-based; the user has context (customer concentration, upcoming contracts, person-level churn risk) that the chart doesn't carry. Present it as a starting point.
- Do not invent reasons the tool did not return. The `reason` string is the whole justification.
- Do not combine this with revenue or pipeline tools — those live on separate paths. If the user wants a revenue-aware reco, point at the roadmap on `pypes.dev/docs`.
