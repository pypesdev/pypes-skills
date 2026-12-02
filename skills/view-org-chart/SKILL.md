---
name: view-org-chart
description: Return the founder's org chart as a tree of roles plus reports-to edges. Use when the user asks who reports to whom, what the org looks like, or wants to visualize the team shape.
---

# view-org-chart

## When to use this skill

- "What does my org look like?"
- "Who reports to whom?"
- "Show me the org chart"
- "Walk through the team"
- The user is reasoning about team shape, hiring, or capacity and you need the current structure as ground truth

## Steps

1. Call `mcp__pypes__org_chart`. No arguments needed; the tool resolves the user's org from their token.

2. If the result's `roles` array is empty, tell the user their chart isn't on file yet and point them at `pypes.dev/` to build one in the 60-second chat. Do not invent roles.

3. If roles exist, present them as a tree. Start from any role with no `parent_role_id` (the root(s)) and walk down. For each role show title + person (if any) + headcount if > 1 + any flags (open, contractor). Keep it tight — a short tree beats a long table.

4. Offer one follow-up based on what you see:
   - If any role has `open_count > 0`, offer `find-org-capacity-gaps` or `recommend-next-hire`
   - If the chart looks sparse, offer to help refine it at `pypes.dev/`
   - Otherwise, offer to answer a specific question about the shape

## Return shape (`org.chart`)

```json
{
  "org_id": "uuid",
  "roles": [
    {
      "id": "uuid",
      "extractor_id": "ceo",
      "title": "CEO",
      "person": "Jared",
      "parent_role_id": "",
      "headcount": 1,
      "open_count": 0,
      "is_contractor": false
    },
    {
      "id": "uuid",
      "extractor_id": "cto",
      "title": "CTO",
      "person": "Sarah",
      "parent_role_id": "<ceo-uuid>",
      "headcount": 1,
      "open_count": 0,
      "is_contractor": false
    }
  ],
  "resolved_at": "2026-12-02T15:00:00Z"
}
```

## Do not

- Do not invent roles that are not in the response. Missing roles come from the user refining their chart at pypes.dev/, not from your inference.
- Do not treat `person` as optional on roles that are clearly filled; if it's missing, the extractor didn't catch a name — surface the title alone.
- Do not retry with `org_id` as a non-admin. Admin tokens pass an explicit org_id to inspect another org; a non-admin trying this gets a clean "admin token required" error.
