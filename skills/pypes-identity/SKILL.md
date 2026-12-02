---
name: pypes-identity
description: Check who the authenticated user is, their tier, admin status, and which Pypes tools are callable in this session. Use before any other Pypes workflow if you don't already know the user.
---

# pypes-identity

## When to use this skill

- "Who am I logged in as?"
- "What's my Pypes plan / tier?"
- "Am I an admin?"
- "What Pypes tools can I use?"
- Start of a fresh session where you haven't yet called any `mcp__pypes__*` tool
- Any 401 or `permission_denied` response from another Pypes tool

## Steps

1. Call `mcp__pypes__pypes_me` with no arguments.
2. A successful response includes:
   - `email` — the authenticated user
   - `tier` — `starter`, `pro`, or `coach`
   - `is_admin` — boolean
   - `tools` — the list of MCP tool names this user can actually call

3. Present a one-line summary:
   > "You're `email@domain.com` on the `pro` tier. You can call `search_jobs`,
   > `list_saved`, `get_similar_jobs`, `explain_fit`, and `get_scoring_criteria`."

## Failure modes

- **401 / token missing.** Tell the user to export `PYPES_API_TOKEN` and restart
  their agent. Point at `https://pypes.dev/portal/api-tokens` to generate one.
- **Tool not found (`mcp__pypes__pypes_me` doesn't exist).** The Pypes MCP server
  isn't configured in this project. Walk the user through adding it to `.mcp.json`
  (see the routing CLAUDE.md "First run" section).

## Do not

- Do not cache `pypes_me` output across sessions — tier and admin status can
  change between runs.
- Do not call `pypes_me` repeatedly in a single session; once is enough.
