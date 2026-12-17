# Changelog

All notable changes to `awesome-mcp-skills` are documented in this file.

## [1.1.0] - 2026-12-17

### New Flagship Modules: AI-for-AI / Neolabs & 3D / Game Engines
- Added dedicated **`ai-labs-neolabs`** MCP category (*Frontier AI Labs, Neolabs & AI-for-AI Infrastructure*) and **`ai-lab-skills`** Agent Skills category (*Frontier Labs, Neolabs & AI-for-AI Skills*), spotlighting frontier labs (**Hugging Face, Mistral Vibe, xAI Grok Build, Perplexity, ElevenLabs, Cartesia, Deepgram, AssemblyAI, Kling AI**), 2024–2026 research neolabs (**Thinking Machines Lab, World Labs Atlas, Harmonic Aristotle, Parallel Web Systems, Poolside, Nous Research Hermes, Reflection AI, Prime Intellect**), and AI-for-AI infrastructure (**Modal, W&B/Weave, Replicate, Fal.ai, Baseten, Groq, LangChain/LangSmith, LlamaIndex, Pydantic AI/Logfire, Mastra, Letta, E2B, Daytona, Langfuse, Braintrust, RAGFlow, PaddleOCR, Preferred Networks Optuna, Factory Droid, Augment Code**).
- Added dedicated **`creative-3d`** MCP category (*3D, Game Engines & Creative Production*) covering first-party official MCP/Skills from **Unreal Engine & UEFN (Epic Games), Unity, Blender Lab (Blender Foundation), Adobe, Autodesk, and Runway**.

### High-Bar Ecosystem & APAC Expansion
- **AI Web Search (`browser-search`):** Added **Firecrawl, Exa, Tavily, Apify, Bright Data, and Browser Use** (all with companion `SKILL.md` libraries).
- **Elite Dev, Auth, Cloud & Data Stack:** Added **GitLab** (`core`), **Replit, Lovable, Buildkite, Semgrep, LaunchDarkly, Clerk, WorkOS, Auth0, Resend, Fly.io, Railway, Pulumi, Temporal, Trigger.dev, Inngest, n8n, Raycast, ClickHouse, Convex, PlanetScale, Turso, Pinecone, Qdrant, Milvus/Zilliz, TiDB, OceanBase, Apache Doris, MotherDuck, Confluent, dbt Labs, Fivetran, Amplitude, Mixpanel, Hex, Honeycomb, Axiom, PagerDuty, Airtable, Miro, Framer, Retool, Granola, Attio, Clay, Plaid, Ramp, Coinbase CDP/x402, Adyen, Mercury**.
- **China & APAC Gateways / Regional Platforms:** Added **Higress AI Gateway, Nacos 3.0 MCP Registry, Apache APISIX, Ant Design/AntV, Gitee, StepFun**, plus Japan & Korea first-party platforms (**freee, Cybozu/kintone, LINE Bot MCP, Money Forward Cloud, Kakao PlayMCP, Toss Payments**).
- **Watchlist & Anti-Spoof Updates:** Added frontier neolabs & platform watchlist entries (**SSI, Periodic Labs, Physical Intelligence, Magic, Sakana AI, Cohere API MCP, Godot Engine**) and noted JD's scoped B2B `jd-opensource/jd-aipay-skill` in `data/china-vertical-apps.yml`.
- **Governance:** Documented the frontier talent-density & AI-for-AI reference bar in `docs/criteria.md`.
- **Scale & Verification:** **351 verified entries** (197 MCP, 118 Skills, 25 China verticals, 11 Watchlist); all live official URLs audited with `npm run check:links -- --strict` (**0 broken links**).

## [1.0.1] - 2026-12-17

### Curation Tightening
- Removed `agent-qa-mcp` (`vostride/agent-qa`, PR #4) after a deeper post-release quality and adoption audit to keep the `ecosystem` tier strictly aligned with established, broadly adopted first-party infrastructure in `docs/criteria.md` (172 total entries: 88 MCP, 55 Skills, 25 China verticals, 4 Watchlist; 324 live URLs verified with 0 broken links).

## [1.0.0] - 2026-12-17

### Architecture & Tooling
- Replaced the fragile regex-whitelist parser (`scripts/lib/simple-yaml.mjs`) with a zero-dependency, indentation-aware YAML parser ([`scripts/lib/yaml-parser.mjs`](scripts/lib/yaml-parser.mjs)) supporting nested objects (`editions`), comments, block scalars, flow sequences, duplicate-key detection, and exact line numbers.
- Introduced **Schema v1** ([`scripts/lib/schema.mjs`](scripts/lib/schema.mjs)) with strict controlled vocabularies for `tier`, `category`, `capabilities`, `transports`, `auth`, `skill_format`, `distribution`, `risk_tags`, and `china_verticals`.
- Upgraded [`scripts/validate-data.mjs`](scripts/validate-data.mjs) to enforce HTTPS-only URLs, deduplication, non-duplicated `repo`/`endpoint` links, mandatory `editions` on dual-edition entries, cross-file `mcp_ref`/`skill_ref` referential integrity, and `--max-stale-days` checks.
- Added machine-readable agent outputs generated deterministically by [`scripts/generate-artifacts.mjs`](scripts/generate-artifacts.mjs): [`dist/index.json`](dist/index.json) and [`llms.txt`](llms.txt).
- Added a concurrency-limited official link health checker ([`scripts/check-links.mjs`](scripts/check-links.mjs)) distinguishing hard 404/network failures from WAF/timeout warnings.
- Added native `node --test` unit test suites under `tests/`.

### Documentation, Presentation & CI
- Redesigned bilingual [`README.md`](README.md) and [`README.zh-CN.md`](README.zh-CN.md) with categorized tables, live counts, transport/auth/risk columns, first-class **China Vertical Apps: Official-or-Not Matrix**, **Dual-Edition Domains Reference**, and **Watchlist**.
- Tightened [`docs/criteria.md`](docs/criteria.md) with explicit **Core vs. Ecosystem** notability tiers, mandatory vendor affiliation disclosure, and guidance redirecting newly launched niche servers to the Official MCP Registry.
- Switched PR workflow ([`CONTRIBUTING.md`](CONTRIBUTING.md)) to edit `data/*.yml` only, backed by `.github/workflows/sync-generated.yml` (auto-syncing generated files on `main`) and `.github/workflows/health-check.yml` (weekly link & staleness audit).

### Ecosystem Data Refresh (2026-05 → 2026-12)
- **Official MCP Servers, Platforms & Registries:** Expanded from 32 to **89** verified entries, adding the Official MCP Registry, MCP Spec & MCP Apps (AAIF), GitHub MCP Registry, Anthropic Connectors Directory, Google Cloud/Workspace/Firebase/Chrome DevTools MCP, Microsoft Learn/Azure/M365 MCP, Slack, JetBrains IDE, Datadog, Grafana, PostHog, Snowflake, Databricks, Canva, PayPal, Square, HubSpot, Intercom, Asana, Box, Dropbox, Webflow, HashiCorp Terraform, Elastic, Prisma, Render, Netlify, Context7, Agent QA (reverted in 1.0.1), Dify, Volcengine, TRAE, Qwen Code, Qoder, CodeBuddy/WorkBuddy, iFlytek Astron, Coze, Kimi Code, DeepSeek Harness, and promoted verified official China vertical app MCPs (Feishu/Lark, DingTalk, WPS 365, Tencent Docs, Tencent Meeting, Tencent RTC, Tencent Lexiang, WeChat Pay, Alipay/Alipay+, DiDi, AMap, Baidu Maps, Baidu Netdisk, Kuaidi100).
- **Official Agent Skills & Customization:** Expanded from 22 to **55** verified entries across open standards (`SKILL.md` / `AGENTS.md` / `skills.sh` / SkillHub), agent hosts & IDEs (including Google Antigravity, AWS Kiro, Goose, OpenCode, Roo Code, Amp, TRAE, Qwen Code, Qoder, CodeBuddy, Kimi Code, DeepSeek Harness, and `SKILL.md` upgrades across Cursor, GitHub Copilot, Gemini CLI, OpenHands, Junie, Warp, Zed), and first-party vendor skill libraries.
- **China Vertical Apps Matrix:** Audited **25** super-apps (13 verified official, 4 partial-official, 8 community-only/not-confirmed including 12306).
- **Watchlist:** Promoted Slack, JetBrains, WPS 365, and iFlytek Spark to official tables; kept DeepSeek Official API MCP Server alongside Discord, X, and Apple Developer / Xcode.
- Audited all **327** official URLs live with `npm run check:links -- --strict` (**0 broken links**).

## [0.3.1] - 2026-05-20
- Expanded Agent Skills coverage and stabilized Huawei AgentArts links.

## [0.3.0] - 2026-05-20
- Introduced initial YAML validation, README generation scripts, GitHub Actions validation, and PR/Issue templates.

## [0.2.0] - 2026-05-20
- Added Simplified Chinese `README.zh-CN.md` and simplified `service_scope` regional labels.

## [0.1.0] - 2026-05-20
- Initial official-first MCP servers, Agent Skills, China vertical apps, and watchlist index.
