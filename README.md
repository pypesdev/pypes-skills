[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![npm version](https://img.shields.io/npm/v/pypes.svg)](https://www.npmjs.com/package/pypes)

> **Status (December 2026):** Active. Part of the [Pypes](https://pypes.dev) open-source stack. See also [agents](https://github.com/pypesdev/agents), [coldflow](https://github.com/pypesdev/coldflow), and [foxyapply](https://github.com/pypesdev/foxyapply).

<br>

### ![pypes-skills banner](documentation/readme-assets/banner.png)

<br>

<br>

<img src="documentation/readme-assets/ProductivityTools.png" alt="You now have a second brain." />

<br>

**pypes-skills** teaches your coding agent how to call live SaaS tools through the [Pypes MCP server](https://api.pypes.dev/mcp) — no REST stubs, no shell wrappers, no copy-pasted API docs. One `npm install`, a token, and your agent can query your hiring pipeline, your candidates, and your org chart the same way it reads the filesystem.

It ships as a single npm package and a GitHub-installable skill pack — a `postinstall.js` that injects an idempotent routing block into your project's `CLAUDE.md`, a set of `SKILL.md` workflow guides, and a catalog of primitive specs you can PR against.

<br>

<img src="documentation/readme-assets/Features.png" alt="Just let the features speak for themselves." height=35px>

- **Skills over MCP**, the native Anthropic shape as of the Nov 24 2026 launch — each skill ships with its tools, not next to them.
- **Zero wrappers.** Agents call `mcp__pypes__*` directly; the skill is a short workflow guide, not a shell command.
- **Idempotent install.** `npm install pypes` injects a wrapped routing block into `CLAUDE.md`; reinstalling replaces, uninstalling is a two-line delete, no orphans.
- **Portable.** Built against the MCP spec, not Claude Code internals — runs in Cursor, Codex, Copilot CLI, and Gemini CLI from the same repo.
- **Vertical-first.** Hiring and org primitives lead; revenue + team retained from the earlier scope. Concrete, deterministic, no horizontal grab-bag.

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
| [`view-org-chart`](./skills/view-org-chart) | Walk the user's org structure | `org_chart` |
| [`find-org-capacity-gaps`](./skills/find-org-capacity-gaps) | Flag open requisitions | `org_capacity_gaps` |
| [`recommend-next-hire`](./skills/recommend-next-hire) | Pick a single next hire + reason + confidence | `org_next_hire_reco` |

Each skill is a `SKILL.md` file with YAML frontmatter + a 1–2 page workflow guide. See [`CLAUDE.md`](./CLAUDE.md) for the routing block the postinstall injects.

<br>

## Primitives

Fourteen canonical primitive specs in [`primitives/`](./primitives/) — hiring and org lead (5 hiring + 3 org), revenue and team retained from the earlier scope (2 revenue + 4 team). One YAML per primitive with arguments, when-to-use triggers, freshness guarantee, and a focused agent prompt. Agents can read these directly; contributors can PR the prompts.

See [`primitives/README.md`](./primitives/README.md) for the schema.

<br>

## Integrations

Honest status as of **December 2026**. Anything marked spec is documented and committed-to but not yet wired into the MCP server. The sequencing for the spec rows lives in the [Integration priorities](#integration-priorities) matrix below — no fixed release labels.

| Integration | Status | Notes |
|---|---|---|
| Pypes MCP server (`api.pypes.dev/mcp`) | :heavy_check_mark: Shipped | HTTP + Streamable-HTTP transports, Bearer auth, 7 tools live. |
| Hiring pipeline primitives | :heavy_check_mark: Shipped | `search_jobs`, `list_saved`, `get_similar_jobs`, `explain_fit`, `get_scoring_criteria`, `get_job`, `pypes_me`. |
| Idempotent `CLAUDE.md` routing block | :heavy_check_mark: Shipped | `postinstall.js` injects between `<!-- pypes:start -->` / `<!-- pypes:end -->` markers. |
| Skills over MCP packaging | :heavy_check_mark: Shipped | Each skill ships its own `SKILL.md` + tool manifest alongside the MCP tools it composes. |
| Cursor / Codex / Copilot CLI install parity | :hammer_and_wrench: Experimental | Same repo, different entry scripts; smoke-tested against Cursor and Copilot CLI. See [`scripts/`](./scripts/). |
| Revenue primitives (`revenue.trends`, `revenue.pipeline_hygiene`) | :memo: Spec | YAMLs in [`primitives/revenue/`](./primitives/revenue/); MCP wiring prioritized via the matrix below. |
| Team primitives (`team.revenue_per_head`, `ramp_curve`, `peer_outliers`, `capacity_alert`) | :memo: Spec | YAMLs in [`primitives/team/`](./primitives/team/). All advisory. |
| Org primitives (`org.chart`, `org.capacity_gaps`, `org.next_hire_reco`) | :memo: Spec | YAMLs in [`primitives/org/`](./primitives/org/). Reads `org_roles` once wired. |
| MCP Elicitation for destructive actions | :memo: Spec | Confirm before `dismiss_queued_job`, invite revoke, member removal, any write to shared pipeline state. Tracks the Nov 2026 MCP spec update. |
| MCP Tasks for long-running work | :memo: Spec | Background `explain_fit` deep-scoring + batch `get_similar_jobs` across a candidate list. |
| Signed + attested skill bundles | :memo: Spec | `pypes-skills audit` verdict surface; sigstore-signed releases. |

Legend: :heavy_check_mark: shipped • :hammer_and_wrench: experimental • :memo: spec (sequencing in the priority matrix).

<br>

## Integration priorities

**The thesis.** The MCP ecosystem has two distributions and one lesson. **Stars** form a power law with no middle class — the top 1% hold 47.5% of attention ([dev.to/superplayer606](https://dev.to/superplayer606/12534-mcp-and-agent-skill-repositories-one-conclusion-this-ecosystem-has-no-middle-class-adk)). **Installs** form a longer, deadlier tail — the median MCP server on npm sees **452 monthly installs**, and **52% die within 90 days** ([johal.in Census, 2026-10-20](https://johal.in/mcp-server-census-5250-npm-packages-ranked-by-installs), [fetchlens.ai, 2026](https://fetchlens.ai/research/mcp-server-lifecycle-2026)). 59,603 servers sit in the official registry; October 2026 alone added 16,282 ([dev.to/fast_data_asap](https://dev.to/fast_data_asap/i-counted-every-server-in-the-official-mcp-registry-59603-entries-and-october-alone-added-16282-1jlj)).

The winners inside that distribution aren't API wrappers — they're **workflow packs**: Vibe Prospecting, Explorium, and Catchr all break out by bundling enrich → score → route, not by exposing one more REST surface ([vibeprospecting](https://www.vibeprospecting.ai/blog/best-mcp-for-account-enrichment-with-intent-2026-top-3-ranked-for-revops), [explorium](https://www.explorium.ai/blog/data-for-gtm/best-mcp-server-for-recruiting-2026-top-3-ranked-for-talent-acquisition/)). So the priority matrix is scored not by "does this tool have an API" but by `Pull × API × Gap × Fit`, where **Gap = no credible MCP server exists for this surface yet**. A tool with an official first-party MCP (HubSpot, Salesforce, Stripe, Apollo, PostHog) is a thin skill target, not a new server. A tool with no server and a usable API is a P0.

### Matrix

Each row scored 1–5 on four axes. **Pull** = named demand (forum threads, Zapier installs, hiring-category incumbency). **API** = write access, auth simplicity (API-key beats OAuth beats SAML), rate-limit sanity. **Gap** = no credible MCP server exists for this surface. **Fit** = alignment with Pypes' hiring + org vertical. **Tier**: P0 (next build cycle), P1 (after P0 ships), P2 (opportunistic / await pull signal), P3 (explicit no).

| Integration | Category | Pull | API | Gap | Fit | **Tier** | Notes |
|---|---|:-:|:-:|:-:|:-:|:-:|---|
| **Lever** | ATS | 4 | 4 | 5 | 5 | **P0** | 15.6% ATS share, no OSS MCP (only paid StackOne proxy), clean API-key auth — highest gap × lowest risk pick. [Pin 2026](https://www.pin.com/blog/ats-market-share-report/) |
| **Ashby** | ATS | 4 | 5 | 4 | 5 | **P0** | Best API in the ATS category (module-scoped reads + writes, public OpenAPI). Startup-land incumbent. [Ashby docs](https://developers.ashbyhq.com/reference/authentication) |
| **DocuSeal** | Contract / sig | 3 | 5 | 5 | 4 | **P0** | OSS, Pypes already self-hosts it, no incumbent MCP. Owns the signed-coaching-contract moment for CJS + HiringFunnel. |
| **BambooHR** | HRIS | 4 | 5 | 4 | 4 | **P0** | SMB HRIS leader, API-key Basic auth (simplest in the category), no mature MCP yet. [bindbee](https://bindbee.dev/blog/bamboohr-api) |
| **Pipedrive** | CRM (SMB) | 4 | 4 | 4 | 5 | **P1** | SMB CRM gap; closest cultural fit to iclosed + GHL. No first-party MCP yet. |
| **Chargebee** | Billing | 3 | 4 | 4 | 4 | **P1** | Subscription lifecycle layer Stripe alone can't answer. No official MCP. Complements the existing `revenue.*` primitives. |
| **Smartlead** | Outbound (SMB) | 4 | 4 | 4 | 4 | **P1** | SMB cold-outbound winner; feeds `pipeline_hygiene` top-of-funnel. No MCP today. |
| **Metaview** | Interview ops | 3 | 4 | 5 | 4 | **P1** | Category leader with native scorecard write-back into Greenhouse/Ashby/Gem. Nothing comparable in MCP. [review](https://interviewersignal.com/blog/metaview-review) |
| **Greenhouse** | ATS | 5 | 4 | 2 | 5 | **P2** | 19% ATS share (biggest). Greenhouse is shipping its own MCP (open beta) — ship *skills* against theirs, don't rebuild the server. [herohunt](https://www.herohunt.ai/blog/best-mcps-for-recruiting-in-2026/) |
| **Attio** | CRM | 4 | 4 | 3 | 4 | **P2** | Fastest-growing CRM, native Claude/ChatGPT connectors live but no neutral MCP. First-mover window is narrow. |
| **Apollo** | Enrichment | 4 | 4 | 2 | 4 | **P2** | Official MCP exists but single-maintainer community build ([pulsemcp/inferensys](https://www.pulsemcp.com/servers/inferensys-apollo)). Ship a thin skill; don't rebuild the server. Fills the LinkedIn-is-gated gap. |
| **Deel** | HRIS (global EOR) | 3 | 4 | 3 | 3 | **P2** | Global EOR leader, clean Bearer auth. Lower hiring overlap than Rippling/Bamboo for our ICP. |
| **Workable** | ATS | 3 | 3 | 4 | 3 | **P2** | Mid-market long tail; stand up on inbound pull. |
| **PandaDoc** | Contract / sig | 3 | 4 | 4 | 3 | **P2** | Proposal + sig combo. P2 unless DocuSeal usage pulls us upmarket. |
| **HubSpot / Salesforce / Zoho** | CRM | 5 | 5 | 1 | 3 | **P3** | Official MCPs live at `mcp.hubspot.com`, Salesforce hosted GA 2026-04-29. Ship skills, not servers. [carly/salesforce](https://www.usecarly.com/blog/salesforce-mcp/) |
| **Stripe** | Billing | 5 | 5 | 1 | 5 | **P3** | Official MCP (`mcp.stripe.com`, 23 tools). Pypes already consumes it via `revenue.*`. |
| **PostHog / Mixpanel / Amplitude** | Analytics | 4 | 4 | 1 | 2 | **P3** | All ship official OAuth 2.0 MCP servers. Not our lane. [rybbit](https://rybbit.com/blog/best-analytics-mcp-servers) |
| **Calendly / Google Calendar / Zoom** | Scheduling / conf. | 5 | 4 | 1 | 4 | **P3** | Calendly official MCP (2026-03), Google Calendar MCP GA (2026-04), Zoom at `mcp.zoom.us`. [Calendly](https://developer.calendly.com/calendly-mcp-server) |
| **Workday / LinkedIn Recruiter / Beamery** | Enterprise ATS / sourcing | 5 | 1 | 4 | 3 | **P3** | Gated behind partnership programs or ISU licensing. Months-long onboarding for each tenant — wrong ICP for an OSS solo-dev pack. |
| **Clearbit** | Enrichment | — | — | — | — | **P3** | Dead as a standalone — now HubSpot Breeze Intelligence, gated behind a HubSpot subscription ([datamagnet, 2026](https://www.datamagnet.co/post/clearbit-api-2026/)). |
| **GitHub / Slack / Notion / Linear / Jira / Google Drive / filesystem / memory / web-fetch** | Horizontal | 5 | 5 | 1 | 1 | **P3** | 5+ competing MCP servers each, and Claude's harness covers the long tail. Don't build another. |

### What P0 looks like next cycle

Four skills + three thin MCP adapters, in this order:

1. **Lever** — `lever-sync-candidates`, `lever-advance-stage`, `lever-post-feedback`. Thin adapter at `infra/server/mcp/lever/`.
2. **Ashby** — `ashby-sync-candidates`, `ashby-score-interview`, `ashby-post-offer`. Thin adapter.
3. **DocuSeal** — `send-coaching-contract`, `check-contract-status`. Reuses the existing internal Pypes DocuSeal client.
4. **BambooHR** — `who-reports-to-whom-hris` (joins against `org_roles`), `on-leave-this-week`.

Explicitly not committing to a date. The matrix rescores every quarter — new MCPs ship, APIs change, and the official Greenhouse MCP going GA would flip Greenhouse from P2 to P3 overnight.

### What we will not build

- **Yet-another-web-fetch / memory / filesystem server.** Covered by the harness.
- **Horizontal MCP marketplaces.** Smithery shut its hosting Oct 31 2026, Composio is breach-scarred (May 2026 — 5,001 GitHub conns leaked), Arcade is enterprise-priced. The lane open to us is **vertical and bottom-up**.
- **CRM wrappers where an official MCP already exists.** HubSpot, Salesforce, Zoho, Stripe — all shipping. We write skills *against* their MCPs, we don't rebuild the servers.
- **Gated enterprise APIs on a solo-dev schedule.** Workday ISU, LinkedIn Recruiter partnership, Beamery sales-only — months of onboarding per tenant, wrong-shape for a free MIT pack.

<br>

## Why pypes-skills

Versus the shape of today's market (Dec 2026):

| | Composio | Arcade.dev | Pipedream Connect | Smithery | **pypes-skills** |
|---|---|---|---|---|---|
| Positioning | Broadest toolkit | Enterprise per-user auth | Biggest API catalog | Directory only | Vertical + bottom-up |
| Integrations | 1,500–1,700 toolkits | 7,500–8,000 tools | 3,000+ APIs | 20,756 listed | 7 live, 14 spec |
| Entry price | $18/seat | $25 + $0.01/call | $99/mo Startup | Free (shut down) | **Free + MIT** |
| Breach / outage history | May 2026 (5,001 GitHub conns leaked) | — | Acquired by Workday Jan 2027 (roadmap TBD) | Hosting shut Oct 31, 2026 | — |
| Fit for a solo dev | Low | Low | Low | N/A | **High** |

**What pypes-skills is for:** a solo founder or in-house eng team that wants their coding agent to have *domain context* — hiring pipeline, candidate scoring, org chart, next-hire planning — without standing up their own MCP server, learning a new auth model, or paying per call. If you're a Fortune 500 provisioning agents for 5,000 employees, Arcade is better. If you want three skills your coding agent can call for free from a GitHub repo it already trusts, this is it.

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

- [Pypes — the MCP for your hiring](https://pypes.dev/platform)
- [Pypes MCP server reference](https://docs.pypes.dev)
- [Model Context Protocol spec](https://modelcontextprotocol.io)
- [Claude Code skills docs](https://docs.anthropic.com/en/docs/claude-code/skills)
- [pypesdev/agents](https://github.com/pypesdev/agents) — the Rust agent runtime
- [pypesdev/coldflow](https://github.com/pypesdev/coldflow) — outbound outreach engine
- [pypesdev/foxyapply](https://github.com/pypesdev/foxyapply) — candidate-side apply assistant

<br>

---
Maintained by [Pypes LLC](https://pypes.dev) under the Pypes brand.
