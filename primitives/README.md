# Pypes primitives

Fourteen headless primitives. Hiring and org lead the catalog; revenue
and team are retained from the earlier scope and still ship on the MCP
server. Each primitive is a single YAML file in
`primitives/<domain>/<name>.yaml`. Think of them as the canonical spec:
docs read from them, agents consume them, the MCP server implements them.

**Docs:** [docs.pypes.dev/docs/primitives-hiring](https://docs.pypes.dev/docs/primitives-hiring) · [org](https://docs.pypes.dev/docs/primitives-org) · [revenue](https://docs.pypes.dev/docs/primitives-revenue) · [team](https://docs.pypes.dev/docs/primitives-team)

## Why YAML, not Markdown

Each primitive has structured fields (arguments, when-to-use, advisory flag,
freshness) plus a free-form `prompt` block. YAML gives you both: machine-readable
metadata and a prose prompt section that agents can execute verbatim.

A prose-only SKILL.md works for workflow routing (see `skills/`). A YAML works
for canonical-spec surfaces because tools, docs, and codegen can consume the
same file.

## Layout

```
primitives/
├── README.md               # this file
├── revenue/
│   ├── trends.yaml
│   └── pipeline_hygiene.yaml
├── hiring/
│   ├── candidate_fit.yaml
│   ├── hire_recommendation.yaml
│   ├── role_scorecard.yaml
│   ├── publish_job.yaml
│   └── auto_apply.yaml
├── team/
│   ├── revenue_per_head.yaml
│   ├── ramp_curve.yaml
│   ├── peer_outliers.yaml
│   └── capacity_alert.yaml
└── org/
    ├── chart.yaml
    ├── capacity_gaps.yaml
    └── next_hire_reco.yaml
```

Primitive name maps to MCP tool name by dot → underscore:
`revenue.trends` → `mcp__pypes__revenue_trends`.

## Schema

Every primitive YAML has this shape:

```yaml
name: revenue.trends                    # dotted name, domain.verb
domain: revenue                         # revenue | hiring | team | org
status: spec                            # spec | live
version: 0.1.0

description: "One sentence."

arguments:
  - name: window
    type: string                        # string | enum | array | boolean | number
    required: true
    example: "90d"
    description: "What the argument means + any format constraints."
  - name: group_by
    type: enum
    values: ["day", "week", "month"]
    required: true

when_to_use:                            # Example trigger phrases. 3-6 ideal.
  - "Show me MRR over the last quarter grouped by week."
  - "Revenue trends for Q3 by source."

data_sources:                           # Only set if the primitive reads external data.
  - stripe
  - iclosed
  - ghl

advisory: false                         # true = never act automatically. Team domain is always advisory.
freshness: "Hourly sync from Stripe/iclosed; GHL via webhook within 60 seconds."

prompt: |                               # LLM-facing. Agents can execute verbatim.
  You are answering a revenue-trends question using the Pypes `revenue.trends`
  primitive.

  Workflow:
  1. Parse the user's window and group_by from their phrasing. Don't widen the window.
  2. If the user names specific sources, pass them; otherwise omit `sources` to include all.
  3. Call `mcp__pypes__revenue_trends` with the parsed args.
  4. Summarize: total, period-over-period delta, one callout (biggest source).

  Do not:
  - Rewrite the user's window to "clean" numbers (e.g. 87d → 90d).
  - Dump raw timeseries — summarize.

contribute: https://github.com/pypesdev/pypes-skills/blob/main/primitives/revenue/trends.yaml
```

### Field notes

- **`status`** — `live` means the MCP server exposes this tool today. `spec`
  means the primitive is documented and committed-to, but the MCP implementation
  is pending. All 14 are `spec` today; we'll flip them to `live` one by one as
  they land in the MCP server.
- **`advisory: true`** — the primitive returns signal only. Agents must not take
  action (send messages, change records, terminate roles, etc.). All four team
  primitives are advisory by product design.
- **`prompt`** — the only part you can edit without coordinating with the MCP
  server. Great for OSS contributions: tune the workflow, add caveats, catch new
  failure modes.

## Contributing

**Easy win: improve a prompt.** If an agent routes a question to the wrong
primitive, or dumps raw data instead of summarizing, or ignores an obvious
caveat — the fix usually belongs in a primitive's `prompt` block.

1. Fork [github.com/pypesdev/pypes-skills](https://github.com/pypesdev/pypes-skills).
2. Edit the YAML in `primitives/<domain>/<name>.yaml`.
3. Open a PR. We review within a week.

**Spec changes** (new arguments, renames, new primitives) require a product
discussion first — open an issue before a PR.

## Consuming primitives from an agent

Three patterns:

1. **Native MCP (preferred).** Point your client at `https://api.pypes.dev/mcp`.
   The server registers each `live` primitive as an `mcp__pypes__*` tool. The
   `pypes-skills` routing CLAUDE.md teaches your agent which one to pick.
2. **Load the YAML directly.** For primitives still in `spec` status, or for
   dev-time experimentation, read the YAML and feed the `prompt` block into
   your agent as a system message when the user's query matches `when_to_use`.
3. **Codegen your own client.** The structured schema makes it straightforward
   to generate typed clients in TS/Py/Go.

## License

MIT — same as the rest of this repo. Fork, remix, ship.
