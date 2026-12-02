# pypes-skills

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![npm version](https://img.shields.io/npm/v/pypes.svg)](https://www.npmjs.com/package/pypes)

Agent-ready skills for [Pypes](https://pypes.dev) — query hiring pipelines, revops
primitives, and your team from any coding agent.

**Open source.** Fork, read, PR.

## What this is

A set of [Claude Code skills](https://docs.anthropic.com/en/docs/claude-code/skills)
that teach your coding agent how to use Pypes' MCP server effectively. Each skill is
a short workflow guide for a single intent — search your pipeline, explain a fit
score, review saved jobs, run admin queries.

The primitive is the [Pypes MCP server](https://api.pypes.dev/mcp). These skills are
the routing layer on top.

## Install

**One-command (preferred):**

```bash
npx skills add pypesdev/pypes-skills
```

**npm (injects a routing block into your project's `CLAUDE.md`):**

```bash
npm install pypes
```

After installing:

1. Grab a Pypes API token at [pypes.dev/portal/api-tokens](https://pypes.dev/portal/api-tokens).
2. Export it: `export PYPES_API_TOKEN=pyp_...`
3. Add the MCP server to your `.mcp.json` (project root) or `~/.claude/mcp.json`:

   ```json
   {
     "mcpServers": {
       "pypes": {
         "url": "https://api.pypes.dev/mcp",
         "headers": { "Authorization": "Bearer ${PYPES_API_TOKEN}" }
       }
     }
   }
   ```

4. Restart your agent. Ask it "what's in my hiring queue?" — if it calls
   `mcp__pypes__list_saved`, you're set.

## What's in the box

| Skill | Intent |
|---|---|
| `search-hiring-pipeline` | Keyword search across the user's queue |
| `find-similar-roles` | Embedding-based "more like this" |
| `review-saved-jobs` | List + inspect the user's saved jobs |
| `explain-job-fit` | Explain why a job was ranked at a given position |
| `pypes-identity` | Who am I, what tier, what tools can I call |

Each skill is a `SKILL.md` file with YAML frontmatter + a 1–2 page workflow guide.
No shell wrappers, no REST stubs — Pypes exposes a real MCP server, so the skills
compose native `mcp__pypes__*` tool calls.

## Primitives

Twelve canonical primitive specs in [`primitives/`](./primitives/) — four revenue,
four hiring, four team. One YAML per primitive, with arguments, when-to-use
triggers, freshness guarantee, and a focused agent prompt. Agents can read these
directly; contributors can PR the prompts.

See [`primitives/README.md`](./primitives/README.md) for the schema.

## How it works

`npm install pypes` runs `postinstall.js`, which injects a routing block into your
project's root `CLAUDE.md`, wrapped in idempotent `<!-- pypes:start --> ... <!-- pypes:end -->`
markers. Reinstalls replace (not duplicate) the block. Uninstalling or deleting
those markers removes the routing without touching the rest of your `CLAUDE.md`.

The routing block teaches the agent which skill to invoke for which user request. It
is small (under 200 lines), has no secrets, and is safe to commit.

## Open source

- License: [MIT](./LICENSE)
- Source: [github.com/pypesdev/pypes-skills](https://github.com/pypesdev/pypes-skills)
- Docs: [docs.pypes.dev](https://docs.pypes.dev)
- Issues / PRs welcome.

## Related

- [Pypes — the MCP for revops and hiring](https://pypes.dev/platform)
- [Pypes MCP server reference](https://docs.pypes.dev)
- [Model Context Protocol](https://modelcontextprotocol.io)
