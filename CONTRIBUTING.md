# Contributing

Thanks for helping keep this official-first MCP & Agent Skills index accurate and high-signal.

Before contributing, please read [docs/criteria.md](docs/criteria.md) — in particular the **Core vs. Ecosystem notability bar** and the **Self-Submission Policy**.

> **Submitting a newly launched or niche vendor MCP server?**
> Please publish it to the [Official MCP Registry](https://registry.modelcontextprotocol.io/) instead of opening a promotional PR here.

## How to Contribute (Conflict-Free Workflow)

1. **Edit structured data in `data/*.yml` only:**
   - `data/official-mcp-servers.yml` — official MCP standards, registries, platforms, and first-party servers
   - `data/agent-skills.yml` — open skill standards, agent hosts, and first-party skill libraries
   - `data/china-vertical-apps.yml` — China super-app official-or-not verification matrix (cross-referenced via `mcp_ref` / `skill_ref`)
   - `data/watchlist.yml` — unverified or partial monitoring targets
2. **Do NOT commit changes to generated files in entry PRs:**
   - `README.md`, `README.zh-CN.md`, `dist/index.json`, and `llms.txt` are auto-generated from `data/*.yml`.
   - Keeping PRs focused strictly on `data/*.yml` avoids merge conflicts across concurrent PRs. Generated artifacts are automatically synced by CI after merge to `main`.
3. **Validate locally before opening a PR:**

```bash
npm run validate:data
npm test
```

*(If you are changing generator scripts under `scripts/`, also run `npm run build` and `npm run check`.)*

## Entry Requirements

- Include canonical HTTPS official links (`official_links`, plus `repo` / `endpoint` where applicable without duplicating URLs).
- Use controlled vocabularies defined in [docs/criteria.md](docs/criteria.md) and [scripts/lib/schema.mjs](scripts/lib/schema.mjs).
- For dual-edition platforms (`service_scope: mainland-china / international`), include a valid `editions` block with verified domains.
- Set `last_checked` to the current `YYYY-MM-DD` verification date.
- Write concise, objective `notes` (≤ 280 characters) — no marketing slogans.
- Disclose any vendor affiliation honestly in the PR description.
