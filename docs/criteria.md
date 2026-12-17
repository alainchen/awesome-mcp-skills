# Inclusion Criteria & Governance (Schema v1)

This project is an **official-first, high-signal curated index** of MCP servers, MCP platforms, official registries, and Agent Skills (`SKILL.md` / `AGENTS.md`) ecosystems.

Being first-party ("we built an MCP server for our own product") is **necessary, not sufficient** for inclusion in this curated repository.

---

## 1. Two-Tier Notability Bar (`core` vs. `ecosystem`)

Every entry in `data/official-mcp-servers.yml` and `data/agent-skills.yml` must declare a `tier`:

| Tier | Bar | Examples |
| --- | --- | --- |
| `core` | Open protocol/skill standards, official registries/gateways, frontier AI labs & notable 2024–2026 neolabs, major cloud/model/IDE/3D platforms, or foundational developer, workplace, payment, and vertical infrastructure with broad industry adoption. | Official MCP Registry, Hugging Face, Mistral, xAI, Perplexity, World Labs, Harmonic, Parallel Web Systems, GitHub, GitLab, Cloudflare, AWS, Google Cloud, Azure, Anthropic, OpenAI, Slack, Figma, Stripe, Plaid, Supabase, ClickHouse, Unreal Engine, Unity, Blender Lab, Feishu/Lark, DingTalk, Alipay, AMap, Agent Skills (`SKILL.md`), `AGENTS.md` |
| `ecosystem` | Official first-party MCP servers or skill libraries from established, category-recognized AI-for-AI infrastructure, developer tools, high-adoption SaaS/fintech platforms, or major regional vertical platforms (e.g., China, Japan, Korea). | Modal, W&B, LangChain, Pydantic, E2B, Daytona, Firecrawl, Exa, Tavily, Apify, Bright Data, Convex, PlanetScale, Turso, Langfuse, Braintrust, Resend, Clerk, WorkOS, Fly.io, Railway, Temporal, n8n, Ramp, Mercury, Airtable, Miro, freee, kintone, Kakao PlayMCP |

### Reference Bar: Frontier Talent & AI-for-AI Signal

When evaluating whether a newer company belongs in this curated index, maintainers use an **engineering talent density & AI-for-AI infrastructure bar** (analogous to frontier lab talent-flow benchmarks and established AI research neolabs):
- **High-signal inclusion:** Frontier AI labs, research-backed 2024–2026 neolabs shipping real developer surfaces, AI-for-AI infrastructure (sandboxes, evals, tracing, search, voice/multimodal inference, durable execution), category-defining dev/data/3D tools, and major regional platforms.
- **Not a match:** Newly launched generic micro-SaaS wrappers, automated bot submissions, or unestablished single-purpose commercial tools without independent developer adoption.

### Out of Scope (Even When First-Party)

To keep the index useful and prevent promotional bloat, the following are **not included** in the main official tables:

- **Newly launched or niche indie SaaS self-submissions** without broad ecosystem adoption (even if they publish official docs and a hosted MCP endpoint). Please publish these to the **[Official MCP Registry](https://registry.modelcontextprotocol.io/)** instead.
- **Third-party or community-only wrappers** for another company's service (unless the platform officially publishes or endorses them). Notable high-risk consumer apps with community-only wrappers belong in `data/china-vertical-apps.yml` (`evidence_level: X`) or `data/watchlist.yml`, never in main official tables.
- **Media-only rumors or announcements** lacking primary official documentation or repositories (`evidence_level: D` -> watchlist).
- **Generic tutorials, boilerplate templates, or unmaintained demos.**

---

## 2. Self-Submission & AI-Assisted Contribution Policy

- **Mandatory affiliation disclosure:** Founders, employees, agencies, or contractors nominating their own product must disclose their affiliation in the PR or issue.
- **Demonstrate adoption, not just existence:** Self-submissions must explain why the service meets the `core` or `ecosystem` notability bar (independent adoption, developer ecosystem footprint, established platform status).
- **Open an Issue first when unsure:** If your product is not an established platform, use the *Add official entry* issue template before opening a PR.
- **No automated spray-and-pray PRs:** Unreviewed bot-generated promotional PRs or mass submissions across awesome lists may be closed without review.

---

## 3. Evidence Levels

| Level | Meaning | Main Table? |
| --- | --- | --- |
| `A` | At least two distinct primary official sources (e.g., official docs + official repo, hosted endpoint, official marketplace listing, or second canonical docs surface) | Yes |
| `B` | Single official documentation page, official repository, or official endpoint only | Yes (scoped) |
| `C` | Official marketplace or registry listing with a verifiable first-party publisher | Case by case |
| `D` | Media or community evidence only | Watchlist / Tracker only |
| `X` | Third-party wrapper only or no official support confirmed | Anti-Spoof Tracker only (`data/china-vertical-apps.yml`) |

---

## 4. Service Scope & Dual-Edition Rules

`service_scope` describes the **service/API surface**, not company headquarters:

| Value | Meaning |
| --- | --- |
| `global` | One unified worldwide service/API surface |
| `mainland-china` | Mainland China edition or mainland-only docs/endpoints |
| `international` | Non-mainland / overseas edition only |
| `mainland-china / international` | Separate domestic and overseas editions with distinct domains, accounts, or API hosts |
| `unknown` | Unconfirmed scope (allowed only in `data/watchlist.yml` and unconfirmed tracker entries) |

Whenever `service_scope: mainland-china / international` is used, the entry **must** include an `editions` block covering both `mainland-china` and `international` with verified domains:

```yaml
service_scope: mainland-china / international
editions:
  - name: Feishu
    service_scope: mainland-china
    domains: [open.feishu.cn, accounts.feishu.cn]
  - name: Lark
    service_scope: international
    domains: [open.larksuite.com, accounts.larksuite.com]
```

---

## 5. Schema v1 Controlled Vocabularies

All fields are strictly validated by `scripts/validate-data.mjs` against `scripts/lib/schema.mjs`. Unknown keys, duplicate IDs, non-HTTPS URLs, and invalid enum values fail CI.

### Common Required Fields

- `id`: unique kebab-case slug (`^[a-z0-9]+(?:-[a-z0-9]+)*$`)
- `name`: official product or specification name
- `organization` (`owner` in `data/china-vertical-apps.yml`)
- `service_scope`
- `evidence_level` (main tables accept `A`, `B`, `C` only)
- `last_checked`: valid calendar date in `YYYY-MM-DD` format
- `notes`: concise factual summary (≤ 280 characters, no marketing copy)

### MCP Server / Platform Fields (`data/official-mcp-servers.yml`)

- `tier`: `core` | `ecosystem`
- `category`: `standard-registry` | `ai-labs-neolabs` | `platform-gateway` | `dev-cloud` | `data-observability` | `browser-search` | `workplace-saas` | `creative-3d` | `commerce-vertical`
- `capabilities`: `protocol-spec`, `remote-server`, `local-server`, `registry`, `marketplace`, `gateway`, `runtime`, `hosting`, `governance`, `client-integration`, `docs-server`, `sdk-toolkit`, `monitoring`, `benchmark`
- `transports`: `streamable-http`, `stdio`, `sse`, `rest-api`, `unknown`
- `auth`: `oauth`, `api-key`, `token`, `local-session`, `none`, `unknown`
- `official_links`: non-empty list of HTTPS URLs (do not duplicate `repo` or `endpoint`)
- `repo` *(optional)*: canonical official repository HTTPS URL
- `endpoint` *(optional)*: canonical hosted MCP endpoint HTTPS URL
- `risk_tags`: controlled vocabulary below

### Agent Skills Fields (`data/agent-skills.yml`)

- `tier`: `core` | `ecosystem`
- `category`: `open-standard` | `ai-lab-skills` | `agent-host` | `vendor-skills`
- `skill_format`: `SKILL.md`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `copilot-instructions`, `cursor-rules`, `ide-rules`, `cli-skills`, `platform-skills`, `plugins-extensions`, `mcp-backed-skills`, `downloadable-package`, `prompt-workflows`, `checks-hooks`
- `distribution` *(optional)*: `open-spec`, `git-repo`, `npx-skills`, `marketplace`, `built-in`, `cli-package`, `zip-download`
- `official_links` and optional `repo`

### Controlled Risk Tags

- `read-only` — public docs, registries, or read-only lookup surfaces
- `write-actions` — creates, mutates, publishes, or deletes user/workspace resources
- `code` — reads or modifies source code repositories
- `local-files` — accesses local filesystem or workspace state
- `cloud-write` — provisions or mutates cloud infrastructure
- `deployment` — triggers production builds or deployments
- `database` — executes queries or schema operations against databases
- `enterprise-data` — accesses organizational docs, issues, tickets, or CRM records
- `personal-data` — accesses user messages, contacts, location, or personal files
- `payment` — initiates or modifies payments, orders, or refunds
- `financial-data` — accesses billing, transactions, or financial records
- `credentials` — handles API keys, tokens, or account secrets
- `browser-automation` — drives live browser sessions
- `third-party-apps` — bridges or invokes third-party integrations/connectors
- `real-world-actions` — triggers physical-world services (e.g., ride-hailing, errands)
- `telemetry` — accesses production logs, traces, metrics, or incident records
- `cookies-scraping` — unofficial wrappers relying on user cookies or scraping (anti-spoof tracker)
