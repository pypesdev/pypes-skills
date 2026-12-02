---
name: find-org-capacity-gaps
description: List every role in the user's org with an unfilled requisition (open_count > 0). Use when the user asks what's missing, who they still need to hire, or where capacity is thin.
---

# find-org-capacity-gaps

## When to use this skill

- "What's missing from my org?"
- "Which roles are unfilled?"
- "Where am I thin?"
- "What are my open reqs?"
- The user is mid-planning next-quarter headcount and needs a grounded list of the gaps they've already flagged

## Steps

1. Call `mcp__pypes__org_capacity_gaps`. No arguments; scoped to the member's org.

2. If `gaps` is empty, tell the user plainly: no roles are currently flagged open on their org chart. Offer to refine the chart at `pypes.dev/` or call `view-org-chart` to see the full shape.

3. If gaps exist, list each with:
   - Title
   - Person (if any)
   - Headcount already filled (`headcount - open_count`)
   - Open count (`open_count`)
   - Contractor flag if true

4. Close with the `total_open` count and offer `recommend-next-hire` for which of the gaps to prioritize.

## Return shape (`org.capacity_gaps`)

```json
{
  "org_id": "uuid",
  "gaps": [
    {
      "id": "uuid",
      "extractor_id": "head-of-ops",
      "title": "Head of Ops",
      "person": "",
      "parent_role_id": "<ceo-uuid>",
      "headcount": 1,
      "open_count": 1,
      "is_contractor": false
    }
  ],
  "total_open": 1,
  "resolved_at": "2026-12-02T15:00:00Z"
}
```

## Do not

- Do not infer gaps from the shape of the chart yourself — this tool only returns roles the user (or the extractor) explicitly flagged open. For a shape-based hire recommendation use `recommend-next-hire`.
- Do not sort gaps by urgency; the shape doesn't tell you that. The user knows which gap matters most.
