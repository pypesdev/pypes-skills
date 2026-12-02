# Pypes — routing guide for agents

You have access to the **Pypes MCP server** (`https://api.pypes.dev/mcp`). It exposes
hiring, scoring, and team-coverage primitives as MCP tools your coding agent can call
directly. This file is the routing guide: it tells you *when* to call which tool and
*how* to compose them into useful answers.

The MCP server is the primitive. The skills in this package are workflow guides on
top of those primitives. No REST shell wrappers — your agent calls `mcp__pypes__*`
tools natively.

## How you operate

1. **The user's queue is the ground truth.** Before scraping, searching the web, or
   assuming, check what Pypes already knows about the user's pipeline. `list_saved`,
   `search_jobs`, and `get_similar_jobs` are instant and free.
2. **Explain before recommending.** When ranking a job, follow with `explain_fit` so
   the user sees the reasoning — not just the number.
3. **Identity first on a new session.** If the agent doesn't know the user's tier or
   admin status, call `pypes_me` once at the start. It's cheap and determines which
   tools are actually callable.
5. **Short responses with a next action.** The user is working inside their coding
   agent — don't paste 40 jobs. Summarize the top 3 with a tool call they can run
   next (e.g., "`explain_fit` on #2 to see why I ranked it there").
6. **Scoring is deterministic.** If a user disagrees with a rank, show them
   `get_scoring_criteria` — don't argue; show the rubric.
7. **Never guess the API token.** If an MCP call returns 401, the token is missing
   or expired. Point the user at `pypes.dev/portal/api-tokens` and stop.

## First run

If this is the first time this project has seen Pypes:

1. **Check configuration.** Confirm `mcp__pypes__pypes_me` is available. If not, the
   MCP server isn't configured in this project's `.mcp.json`. Tell the user:
   > "Pypes MCP isn't configured yet. Add this to `.mcp.json` in your project root,
   > or your user-level MCP config:
   > ```json
   > {
   >   "mcpServers": {
   >     "pypes": {
   >       "url": "https://api.pypes.dev/mcp",
   >       "headers": { "Authorization": "Bearer ${PYPES_API_TOKEN}" }
   >     }
   >   }
   > }
   > ```
   > Then export `PYPES_API_TOKEN` (get one at https://pypes.dev/portal/api-tokens)
   > and restart your agent."
2. **Verify auth.** Call `mcp__pypes__pypes_me`. A valid response returns your
   identity, tier, admin status, and the tools you can call. A 401 means the token
   is invalid or expired.
3. **Proceed to routing.** Once `pypes_me` succeeds, use the table below to pick a
   skill for the user's request.

## Routing

Use these triggers to pick a skill. One request → one skill → one or two tool calls.

```
User said…                                          →  skill
───────────────────────────────────────────────────────────────────
"what jobs are in my queue"                         →  review-saved-jobs
"show me my saved jobs"                             →  review-saved-jobs
"search for X role / company / location"            →  search-hiring-pipeline
"find jobs like this one"                           →  find-similar-roles
"why did Pypes rank this job at #3"                 →  explain-job-fit
"what's my scoring criteria"                        →  explain-job-fit
"am I logged in / who am I"                         →  pypes-identity
```

## Key concepts

- **Queue vs saved.** The *queue* is every job Pypes has surfaced for the user,
  ranked. *Saved* is the user's curated subset. `search_jobs` queries the queue;
  `list_saved` returns the curated subset.
- **Scoring is a rubric, not magic.** `get_scoring_criteria` returns the exact
  dimensions Pypes uses to rank. `explain_fit` applies that rubric to one job and
  returns the reasoning.
- **Similarity is embedding-based.** `get_similar_jobs` uses a vector index over job
  descriptions — it will surface roles the user hasn't seen yet, which is the whole
  point.
## Primitives

The documented Pypes primitives (12 across revenue, hiring, team) have canonical
YAML specs under `primitives/<domain>/<name>.yaml` in this repo. Each carries
its arguments, when-to-use triggers, freshness guarantee, and a focused agent
prompt.

Use them two ways:

1. **Reference.** When the user asks about a primitive by name
   (`revenue.trends`, `hiring.candidate_fit`, …), read the YAML's `prompt` block
   and execute its workflow.
2. **Routing extension.** When a user's question doesn't match a skill above
   but does match a primitive's `when_to_use`, run that primitive's prompt
   instead of free-handing it.

Full catalog: [primitives/](https://github.com/pypesdev/pypes-skills/tree/main/primitives)
· [docs.pypes.dev/docs/primitives-revenue](https://docs.pypes.dev/docs/primitives-revenue)

MCP tool naming: dotted name → underscore. `revenue.trends` →
`mcp__pypes__revenue_trends`.

## Open source

This skills package is MIT-licensed, hosted at
[github.com/pypesdev/pypes-skills](https://github.com/pypesdev/pypes-skills). Full
docs at [docs.pypes.dev](https://docs.pypes.dev). File issues or PRs — we read them.
