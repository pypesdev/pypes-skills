[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![npm version](https://img.shields.io/npm/v/pypes.svg)](https://www.npmjs.com/package/pypes)

> **Status (December 2026):** Active. Part of the [Pypes](https://pypes.dev) open-source stack. See also [agents](https://github.com/pypesdev/agents), [coldflow](https://github.com/pypesdev/coldflow), and [foxyapply](https://github.com/pypesdev/foxyapply).

<br>

### ![pypes-skills banner](documentation/readme-assets/banner.png)

<br>

<br>

<img src="documentation/readme-assets/ProductivityTools.png" alt="You now have a second brain." />

<br>

**pypes-skills** teaches your coding agent how to call live SaaS tools through the [Pypes MCP server](https://api.pypes.dev/mcp) — no REST stubs, no shell wrappers, no copy-pasted API docs. One `npm install`, a token, and your agent can query your hiring pipeline, your revops surface, and your team the same way it reads the filesystem.

It ships as a single npm package and a GitHub-installable skill pack — a `postinstall.js` that injects an idempotent routing block into your project's `CLAUDE.md`, a set of `SKILL.md` workflow guides, and a catalog of primitive specs you can PR against.

<br>

<img src="documentation/readme-assets/Features.png" alt="Just let the features speak for themselves." height=35px>

- **Skills over MCP**, the native Anthropic shape as of the Nov 24 2026 launch — each skill ships with its tools, not next to them.
- **Zero wrappers.** Agents call `mcp__pypes__*` directly; the skill is a short workflow guide, not a shell command.
- **Idempotent install.** `npm install pypes` injects a wrapped routing block into `CLAUDE.md`; reinstalling replaces, uninstalling is a two-line delete, no orphans.
- **Portable.** Built against the MCP spec, not Claude Code internals — runs in Cursor, Codex, Copilot CLI, and Gemini CLI from the same repo.
- **Vertical-first.** Hiring, revops, and team primitives are concrete and deterministic. No horizontal grab-bag.

<br>

<p align="center">
    <img src="documentation/readme-assets/GetStartedBelow.png" alt="Ready to turbocharge your productivity? Scroll down to get started." height="100px" />
</p>

<br>


## Quickstart

```bash
# 1. Install the skill pack (preferred — no npm registry roundtrip)
npx skills add pypesdev/pypes-skills

# or, via npm (also injects a routing block into your CLAUDE.md)
npm install pypes
```

Then wire the Pypes MCP server into your agent:

```bash
# 2. Grab an API token
open https://pypes.dev/portal/api-tokens
export PYPES_API_TOKEN=pyp_...
```

```jsonc
// 3. Add to .mcp.json in your project root (or ~/.claude/mcp.json)
{
  "mcpServers": {
    "pypes": {
      "url": "https://api.pypes.dev/mcp",
      "headers": { "Authorization": "Bearer ${PYPES_API_TOKEN}" }
    }
  }
}
```

```bash
# 4. Restart your agent and ask: "what's in my hiring queue?"
# If it calls mcp__pypes__list_saved, you're set.
```

<br>

## What's in the box

| Skill | Intent | MCP tools it composes |
|---|---|---|
| [`search-hiring-pipeline`](./skills/search-hiring-pipeline) | Keyword search across the user's queue | `search_jobs`, `list_saved` |
| [`find-similar-roles`](./skills/find-similar-roles) | Embedding-based "more like this" | `get_similar_jobs` |
| [`review-saved-jobs`](./skills/review-saved-jobs) | List + inspect the user's saved jobs | `list_saved`, `get_job` |
| [`explain-job-fit`](./skills/explain-job-fit) | Explain why a job was ranked at a given position | `explain_fit`, `get_scoring_criteria` |
| [`pypes-identity`](./skills/pypes-identity) | Who am I, what tier, what tools can I call | `pypes_me` |

Each skill is a `SKILL.md` file with YAML frontmatter + a 1–2 page workflow guide. See [`CLAUDE.md`](./CLAUDE.md) for the routing block the postinstall injects.

<br>

## Primitives

Twelve canonical primitive specs in [`primitives/`](./primitives/) — four revenue, four hiring, four team. One YAML per primitive with arguments, when-to-use triggers, freshness guarantee, and a focused agent prompt. Agents can read these directly; contributors can PR the prompts.

See [`primitives/README.md`](./primitives/README.md) for the schema.

<br>

## Integrations

Honest status as of **December 2026**. Anything marked planned has a target release; anything else is fiction we are not shipping yet.

| Integration | Status | Notes |
|---|---|---|
| Pypes MCP server (`api.pypes.dev/mcp`) | :heavy_check_mark: Shipped | HTTP + Streamable-HTTP transports, Bearer auth, 7 tools live. |
| Hiring pipeline primitives | :heavy_check_mark: Shipped | `search_jobs`, `list_saved`, `get_similar_jobs`, `explain_fit`, `get_scoring_criteria`, `get_job`, `pypes_me`. |
| Idempotent `CLAUDE.md` routing block | :heavy_check_mark: Shipped | `postinstall.js` injects between `<!-- pypes:start -->` / `<!-- pypes:end -->` markers. |
| Skills over MCP packaging | :heavy_check_mark: Shipped | Each skill ships its own `SKILL.md` + tool manifest alongside the MCP tools it composes. |
| Cursor / Codex / Copilot CLI install parity | :hammer_and_wrench: Experimental | Same repo, different entry scripts; smoke-tested against Cursor and Copilot CLI. See [`scripts/`](./scripts/). |
| Revenue primitives (`list_deals`, `revenue_summary`, …) | :calendar: Planned for v0.2 | Specs in [`primitives/revenue/`](./primitives/revenue/); MCP wiring lands with v0.2. |
| Team primitives (`who_is_oncall`, `team_coverage`, …) | :calendar: Planned for v0.2 | Specs in [`primitives/team/`](./primitives/team/). |
| MCP Elicitation for destructive actions | :calendar: Planned for v0.3 | Confirm before `dismiss_queued_job`, `send_outreach`, etc. Tracks the Nov 2026 MCP spec update. |
| MCP Tasks for long-running work | :calendar: Planned for v0.3 | Background `explain_fit` deep-scoring + batch `get_similar_jobs` across a candidate list. |
| ATS write-back (Greenhouse, Lever, Ashby) | :calendar: Planned for v0.4 | Enterprise ATS sync — stage moves, scorecards, feedback posting. |
| Signed + attested skill bundles | :calendar: Planned for v0.4 | `pypes-skills audit` verdict surface; sigstore-signed releases. |

Legend: :heavy_check_mark: shipped • :hammer_and_wrench: experimental • :calendar: planned.

<br>

## Roadmap

Four releases, one per quarter through 2027. Each release is scoped to a theme and ships one or two concrete integrations against it.

The thesis the roadmap is built on: **the MCP ecosystem has no middle class** ([source](https://dev.to/superplayer606/12534-mcp-and-agent-skill-repositories-one-conclusion-this-ecosystem-has-no-middle-class-adk)). The top 1% of servers hold 47.5% of attention; horizontal clones get a median ~58 npm downloads/month. Vertical specialization and portability are the moat. Pypes picks hiring and the revops/team surface around it, and ships for agents that already have a job to do.

### v0.2 — Breadth over the current surface (Q1 2027)

Finish the primitives catalog. Revenue and team skills alongside the hiring ones. All twelve `primitives/` specs become live MCP tools.

- `revenue_summary`, `list_deals`, `pipeline_health`, `explain_deal_fit`
- `who_is_oncall`, `team_coverage`, `interview_load`, `last_touch`
- Portability smoke tests promoted from experimental to shipped — Cursor, Codex, Copilot CLI, Gemini CLI
- Target: **500 weekly npm installs**, 20 external PRs against `primitives/`

### v0.3 — Agent-shape upgrades (Q2 2027)

Adopt the Nov 24 2026 MCP spec additions — Elicitation and Tasks — across every destructive and long-running flow.

- **Elicitation** before: `dismiss_queued_job`, `admin_delete_vas`, any write to shared pipeline state
- **Tasks** for: batch `explain_fit` across a saved list, deep `get_similar_jobs` crawls, scheduled daily digests
- Interactive-connector support (MCP Apps) for the pipeline review surface — opens a saved-list grid next to the conversation ([precedent](https://claude.com/resources/articles/interactive-connectors-full-tool))
- Target: **2,000 weekly npm installs**, first paid-tier conversion

### v0.4 — Baseline integrations (Q3 2027)

Ship the integrations developers actually ask for. Prioritized against the 928-issue wishlist study and the Raycast / Zapier install rankings — every top category gets a skill.

- **GitHub** — candidate sourcing from open-source contribution graphs, PR-based "show, don't tell" screening
- **Linear + Jira** — hiring-pipeline sync; a role is a project
- **Slack** — pipeline notifications, interview-slot confirmations, `/pypes` slash command
- **Notion / Confluence** — scorecard templates, interview rubrics, candidate dossiers
- Each ships as a skill in `skills/`, not a new repo
- Target: **10,000 weekly npm installs**, first OSS contributor reaching write-access

### v0.5 — Under-served high-pull categories (Q4 2027)

Lean into the three categories the research flagged as highest demand / lowest MCP supply. Pay, people, and proof.

- **Stripe** — billing for the candidate placement itself; named by 11% of all SaaS products ([saastracker](https://saastracker.org/articles/who-owns-the-integration-map)), no dominant MCP
- **Gmail + Google Calendar** — candidate outreach, interview scheduling, two-way thread sync (currently blocked on the `workspace_managed` adapter work in the main Pypes repo — this slot is the public skill for it)
- **HubSpot / Salesforce CRM** — candidate ↔ sales lead bridging for consulting placements
- **Enterprise ATS** — Greenhouse, Lever, Ashby write-back; stage moves, scorecard upload, feedback posting
- `pypes-skills audit` — a Snyk/Socket-style verdict on any installed skill (SBOM, signature, telemetry declaration). Addresses the "how do I vet an MCP server" gap ([r/ClaudeAI](https://www.reddit.com/r/ClaudeAI/comments/1tnidlo/how_do_you_discover_and_vet_mcp_servers_is_there/))
- Target: **30,000 weekly npm installs**, first enterprise pilot

### What we will not build

The research surfaced three categories where new entrants earn ~58 median npm downloads/month because the market is saturated or the problem is better solved in the harness. We are not shipping these:

- **Yet-another-web-fetch.** Covered by Claude's built-in WebFetch and every harness.
- **Yet-another-memory server.** `server-memory` and Claude's native memory ship by default.
- **Horizontal MCP marketplaces.** Smithery is a dead runtime, Composio is breach-scarred, Arcade is enterprise-priced. The lane open to us is **vertical and bottom-up**, not a 10,000-tool directory.

<br>

## Why pypes-skills

Versus the shape of today's market (Dec 2026):

| | Composio | Arcade.dev | Pipedream Connect | Smithery | **pypes-skills** |
|---|---|---|---|---|---|
| Positioning | Broadest toolkit | Enterprise per-user auth | Biggest API catalog | Directory only | Vertical + bottom-up |
| Integrations | 1,500–1,700 toolkits | 7,500–8,000 tools | 3,000+ APIs | 20,756 listed | 7 live, 12 planned |
| Entry price | $18/seat | $25 + $0.01/call | $99/mo Startup | Free (shut down) | **Free + MIT** |
| Breach / outage history | May 2026 (5,001 GitHub conns leaked) | — | Acquired by Workday Jan 2027 (roadmap TBD) | Hosting shut Oct 31, 2026 | — |
| Fit for a solo dev | Low | Low | Low | N/A | **High** |

**What pypes-skills is for:** a solo founder or in-house eng team that wants their coding agent to have *domain context* — hiring queue, revops pipeline, team coverage — without standing up their own MCP server, learning a new auth model, or paying per call. If you're a Fortune 500 provisioning agents for 5,000 employees, Arcade is better. If you want three skills your coding agent can call for free from a GitHub repo it already trusts, this is it.

Timing: the Nov 24 2026 "Skills over MCP" launch ([Anthropic post](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more)) made SKILL.md + MCP tools a single native shape. 700M monthly MCP SDK downloads, 10,000+ connectors for Claude. pypes-skills is on the right side of that shape.

<br>

## How it works

`npm install pypes` runs `postinstall.js`, which injects a routing block into your project's root `CLAUDE.md`, wrapped in idempotent `<!-- pypes:start --> ... <!-- pypes:end -->` markers. Reinstalls replace (not duplicate) the block. Uninstalling or deleting those markers removes the routing without touching the rest of your `CLAUDE.md`.

The routing block teaches the agent which skill to invoke for which user request. It is small (under 200 lines), has no secrets, and is safe to commit.

Each skill in `skills/<name>/SKILL.md` is a standalone workflow guide — short, scoped, and composes native `mcp__pypes__*` tool calls. The YAML frontmatter declares the intent, the tools it uses, and the trigger phrases that should route to it.

<br>

## Development

```bash
npm install          # fetch dependencies
npm test             # run the smoke test (scripts/smoke-test.js)
```

PRs run the smoke test via GitHub Actions. Releases are cut by publishing a new version to npm; the GitHub tag + GitHub Release are produced from the same workflow.

Contributions welcome — new primitives, new skills, or portability fixes for other agent clients. See [`primitives/README.md`](./primitives/README.md) for the primitive schema.

<br>

## Related

- [Pypes — the MCP for revops and hiring](https://pypes.dev/platform)
- [Pypes MCP server reference](https://docs.pypes.dev)
- [Model Context Protocol spec](https://modelcontextprotocol.io)
- [Claude Code skills docs](https://docs.anthropic.com/en/docs/claude-code/skills)
- [pypesdev/agents](https://github.com/pypesdev/agents) — the Rust agent runtime
- [pypesdev/coldflow](https://github.com/pypesdev/coldflow) — outbound outreach engine
- [pypesdev/foxyapply](https://github.com/pypesdev/foxyapply) — candidate-side apply assistant

<br>

---
Maintained by [Pypes LLC](https://pypes.dev) under the Pypes brand.
