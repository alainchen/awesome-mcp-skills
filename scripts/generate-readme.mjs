import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { readText, writeText } from "./lib/yaml-parser.mjs";
import { validateDataset } from "./validate-data.mjs";
import {
  AUTH_METHODS,
  CHINA_VERTICALS,
  MCP_CATEGORIES,
  MCP_TRACKER_STATUSES,
  OFFICIAL_STATUSES,
  RISK_TAGS,
  SKILL_CATEGORIES,
  SKILL_FORMATS,
  SKILL_TRACKER_STATUSES,
  TRANSPORTS,
} from "./lib/schema.mjs";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function computeSummary(datasets) {
  const allDates = [
    ...datasets.mcp,
    ...datasets.skills,
    ...datasets.chinaVerticals,
    ...datasets.watchlist,
  ]
    .map((e) => e.last_checked)
    .filter(Boolean)
    .sort();

  const officialVerticals = datasets.chinaVerticals.filter(
    (v) => v.official_status === "official" || v.official_status === "partial-official"
  );
  const nonOfficialVerticals = datasets.chinaVerticals.filter(
    (v) => v.official_status !== "official" && v.official_status !== "partial-official"
  );

  return {
    mcpCount: datasets.mcp.length,
    skillsCount: datasets.skills.length,
    verticalCount: datasets.chinaVerticals.length,
    officialVerticalCount: officialVerticals.length,
    nonOfficialVerticalCount: nonOfficialVerticals.length,
    watchlistCount: datasets.watchlist.length,
    lastVerified: allDates[allDates.length - 1] ?? "unknown",
  };
}

export function renderEnglish(datasets) {
  const stats = computeSummary(datasets);
  const mcpSections = MCP_CATEGORIES.map((cat) => {
    const items = sortOfficial(datasets.mcp.filter((e) => e.category === cat.id));
    if (!items.length) return "";
    return `### ${cat.en} (${items.length})\n\n${renderMcpTable(items, "en")}`;
  })
    .filter(Boolean)
    .join("\n\n");

  const skillSections = SKILL_CATEGORIES.map((cat) => {
    const items = sortOfficial(datasets.skills.filter((e) => e.category === cat.id));
    if (!items.length) return "";
    return `### ${cat.en} (${items.length})\n\n${renderSkillsTable(items, "en")}`;
  })
    .filter(Boolean)
    .join("\n\n");

  const officialVerticals = datasets.chinaVerticals.filter(
    (v) => v.official_status === "official" || v.official_status === "partial-official"
  );
  const nonOfficialVerticals = datasets.chinaVerticals.filter(
    (v) => v.official_status !== "official" && v.official_status !== "partial-official"
  );

  const editionsRows = collectRegionalEditions(datasets);

  return `<!-- GENERATED FILE: Do not edit README.md directly. Update data/*.yml and run \`npm run build\`. -->

# Awesome Official MCP Servers & Agent Skills

[English](README.md) | [简体中文](README.zh-CN.md) | [Inclusion Criteria](docs/criteria.md) | [JSON Index](dist/index.json) | [llms.txt](llms.txt) | [Changelog](CHANGELOG.md)

> **${stats.mcpCount}** Official MCP Servers & Platforms · **${stats.skillsCount}** Official Agent Skills & Hosts · **${stats.verticalCount}** China Vertical Apps Audited · Last Verified: **${stats.lastVerified}**

An **official-first**, evidence-graded index of Model Context Protocol (MCP) servers, platforms, registries, and Agent Skills (\`SKILL.md\` / \`AGENTS.md\`) ecosystems across **global**, **mainland China**, and **dual-edition** services.

## Why This Index

- **Official-First Discipline:** Every main-table entry is backed by first-party vendor documentation, repositories, or hosted endpoints with an explicit evidence grade (\`A\`/\`B\`/\`C\`).
- **Frontier AI Labs, Neolabs & AI-for-AI Spotlight:** Dedicated coverage of frontier AI labs, 2024–2026 research neolabs, AI-for-AI infrastructure (sandboxes, evals, tracing, inference, AI search), and official 3D/game engines.
- **Dual-Edition & Regional Clarity:** Separates service/API editions (\`global\`, \`mainland-china\`, \`international\`, \`mainland-china / international\`) with verified domains, plus dedicated China/Japan/Korea coverage.
- **Anti-Spoof Verification Matrix:** Tracks major Chinese super-apps and explicitly flags community-only/scraping wrappers (\`X\`) so developers and agents do not mistake unofficial cookie-based tools for official MCP servers.
- **Machine-Readable By Design:** Structured YAML source data compiles deterministically into bilingual READMEs, [\`dist/index.json\`](dist/index.json), and [\`llms.txt\`](llms.txt) for AI agents.

## Contents

- [Evidence Levels & Service Scope](#evidence-levels--service-scope)
- [Official MCP Servers, Platforms & Registries](#official-mcp-servers-platforms--registries)
${MCP_CATEGORIES.map((c) => `  - [${c.en}](#${slugifyHeading(`${c.en} (${datasets.mcp.filter((e) => e.category === c.id).length})`)})`).join("\n")}
- [Official Agent Skills & Customization](#official-agent-skills--customization)
${SKILL_CATEGORIES.map((c) => `  - [${c.en}](#${slugifyHeading(`${c.en} (${datasets.skills.filter((e) => e.category === c.id).length})`)})`).join("\n")}
- [China Vertical Apps: Official-or-Not Matrix](#china-vertical-apps-official-or-not-matrix)
- [Dual-Edition Domains Reference](#dual-edition-domains-reference)
- [Watchlist](#watchlist)
- [Data, Agent Consumption & Contributing](#data-agent-consumption--contributing)

## Evidence Levels & Service Scope

| Level | Meaning | Main Table? |
| --- | --- | --- |
| **A** | Official docs plus official repo, hosted endpoint, marketplace, or second primary surface | Yes |
| **B** | Single official doc page, official repo, or official endpoint only | Yes (scoped) |
| **C** | Official marketplace/registry listing with verifiable first-party publisher | Case by case |
| **D** | Media or community evidence only | Watchlist / Tracker |
| **X** | Third-party or unconfirmed only; do not treat as official | Anti-Spoof Tracker |

| Service Scope | Meaning |
| --- | --- |
| \`global\` | Single worldwide service/API surface |
| \`mainland-china\` | Mainland China service edition or China-only endpoints/docs |
| \`international\` | Non-mainland / overseas service edition |
| \`mainland-china / international\` | Distinct domestic and overseas editions; see [Dual-Edition Domains Reference](#dual-edition-domains-reference) |

See [docs/criteria.md](docs/criteria.md) for the full **Core vs. Ecosystem** notability bar, self-submission rules, and controlled risk-tag taxonomy.

## Official MCP Servers, Platforms & Registries

${mcpSections}

## Official Agent Skills & Customization

${skillSections}

## China Vertical Apps: Official-or-Not Matrix

### Verified Official & Partial-Official (${officialVerticals.length})

${renderVerticalTable(officialVerticals, "en")}

### Community-Only / Not Confirmed — Anti-Spoof Watch (${nonOfficialVerticals.length})

> **Warning:** Entries below have **no confirmed official MCP server or official Agent Skill** as of ${stats.lastVerified}. Third-party wrappers often rely on browser cookies or unofficial endpoints and carry account/security risks.

${renderVerticalTable(nonOfficialVerticals, "en")}

## Dual-Edition Domains Reference

<details>
<summary>Show verified Mainland China vs. International domains (${editionsRows.length} platforms)</summary>

| Platform / Entry | Mainland China Edition | International Edition |
| --- | --- | --- |
${editionsRows
  .map((row) => `| ${row.name} | ${row.cn} | ${row.intl} |`)
  .join("\n")}

</details>

## Watchlist

<details>
<summary>Show unverified & partial monitoring candidates (${stats.watchlistCount} entries)</summary>

| Name | Organization | Scope | Target | Status | Reason | Checked |
| --- | --- | --- | --- | --- | --- | --- |
${datasets.watchlist
  .map(
    (w) =>
      `| ${escapeCell(w.name)} | ${escapeCell(w.organization)} | \`${w.service_scope}\` | \`${w.watch_type}\` | \`${w.status}\` | ${escapeCell(w.reason)} | ${w.last_checked} |`
  )
  .join("\n")}

</details>

## Data, Agent Consumption & Contributing

- **Structured Source Data:**
  - [data/official-mcp-servers.yml](data/official-mcp-servers.yml)
  - [data/agent-skills.yml](data/agent-skills.yml)
  - [data/china-vertical-apps.yml](data/china-vertical-apps.yml)
  - [data/watchlist.yml](data/watchlist.yml)
- **Generated Agent Artifacts:**
  - [dist/index.json](dist/index.json) — complete schema v1 JSON index including endpoints, transports, auth, risk tags, and regional editions
  - [llms.txt](llms.txt) — concise LLM-ready index for coding agents and context loaders
- **Contributing:** Read [docs/criteria.md](docs/criteria.md) and [CONTRIBUTING.md](CONTRIBUTING.md) before opening a PR. Contributors should edit \`data/*.yml\` only and run \`npm run validate:data\`; generated README and index artifacts are refreshed automatically via CI on merge (or locally with \`npm run build\`). Newly launched niche vendor servers should publish to the [Official MCP Registry](https://registry.modelcontextprotocol.io/) rather than opening promotional PRs here.
`;
}

export function renderChinese(datasets) {
  const stats = computeSummary(datasets);
  const mcpSections = MCP_CATEGORIES.map((cat) => {
    const items = sortOfficial(datasets.mcp.filter((e) => e.category === cat.id));
    if (!items.length) return "";
    return `### ${cat.zh} (${items.length})\n\n${renderMcpTable(items, "zh")}`;
  })
    .filter(Boolean)
    .join("\n\n");

  const skillSections = SKILL_CATEGORIES.map((cat) => {
    const items = sortOfficial(datasets.skills.filter((e) => e.category === cat.id));
    if (!items.length) return "";
    return `### ${cat.zh} (${items.length})\n\n${renderSkillsTable(items, "zh")}`;
  })
    .filter(Boolean)
    .join("\n\n");

  const officialVerticals = datasets.chinaVerticals.filter(
    (v) => v.official_status === "official" || v.official_status === "partial-official"
  );
  const nonOfficialVerticals = datasets.chinaVerticals.filter(
    (v) => v.official_status !== "official" && v.official_status !== "partial-official"
  );

  const editionsRows = collectRegionalEditions(datasets);

  return `<!-- 自动生成文件：请勿直接手工编辑 README.zh-CN.md。请修改 data/*.yml 后运行 \`npm run build\`。 -->

# Awesome 官方 MCP Servers 与 Agent Skills

[English](README.md) | [简体中文](README.zh-CN.md) | [收录标准](docs/criteria.md) | [JSON 索引](dist/index.json) | [llms.txt](llms.txt) | [更新日志](CHANGELOG.md)

> **${stats.mcpCount}** 个官方 MCP 服务与平台 · **${stats.skillsCount}** 个官方 Agent Skills 生态与技能库 · **${stats.verticalCount}** 个中国区垂直应用真假官方核查 · 最近核验：**${stats.lastVerified}**

一个坚持 **Official-First（官方优先）** 与证据分级的 MCP Server、MCP 平台、官方注册表及 Agent Skills（\`SKILL.md\` / \`AGENTS.md\`）生态索引，系统覆盖**全球服务**、**中国大陆版**与**国内/海外双版本**能力。

## 项目特点

- **官方优先与证据分级**：主表所有条目均有第一方官方文档、官方仓库或官方托管端点背书，并标注证据等级（\`A\`/\`B\`/\`C\`）。
- **前沿实验室、Neolabs 与 AI-for-AI 专区**：独立呈现前沿大模型实验室、2024–2026 新锐研究实验室（Neolabs）、AI-for-AI 基础设施（沙箱、评测、追踪、推理、AI 搜索）及官方 3D/游戏引擎生态。
- **国内/海外双版本与亚太覆盖**：按服务/API 实际归属标注 \`service_scope\`，在 \`editions\` 中明确区分中国大陆与海外域名，并覆盖中日韩一线官方平台。
- **中国区垂直应用真假官方核查表**：明确区分“已官方支持”“仅官方 Skill/部分官方”与“仅第三方封装（含 Cookie/风控风险）”，防止开发者与 Agent 误信假官方实现。
- **面向 Agent 的机器可读产物**：结构化 YAML 源数据自动编译为中英双语 README、[\`dist/index.json\`](dist/index.json) 与 [\`llms.txt\`](llms.txt)。

## 目录

- [证据等级与服务范围](#证据等级与服务范围)
- [官方 MCP Servers、平台与注册表](#官方-mcp-servers平台与注册表)
${MCP_CATEGORIES.map((c) => `  - [${c.zh}](#${slugifyHeading(`${c.zh} (${datasets.mcp.filter((e) => e.category === c.id).length})`)})`).join("\n")}
- [官方 Agent Skills 与自定义生态](#官方-agent-skills-与自定义生态)
${SKILL_CATEGORIES.map((c) => `  - [${c.zh}](#${slugifyHeading(`${c.zh} (${datasets.skills.filter((e) => e.category === c.id).length})`)})`).join("\n")}
- [中国区垂直应用：官方状态核查表](#中国区垂直应用官方状态核查表)
- [国内版 / 海外版域名对照表](#国内版--海外版域名对照表)
- [观察名单（Watchlist）](#观察名单watchlist)
- [结构化数据、Agent 消费与贡献指南](#结构化数据agent-消费与贡献指南)

## 证据等级与服务范围

| 等级 | 含义 | 是否进主表 |
| --- | --- | --- |
| **A** | 官方文档 + 官方仓库 / 官方托管端点 / 官方市场等至少两类一手依据 | 是 |
| **B** | 仅有单一官方文档、单一官方仓库或单一官方端点 | 是（标注范围） |
| **C** | 官方市场或注册表中可验证发布方的条目 | 按情况评估 |
| **D** | 仅有媒体或社区消息 | 观察名单 / 核查表 |
| **X** | 仅第三方实现或未见官方，不视为官方 | 防假官方核查表 |

| 服务范围 | 含义 |
| --- | --- |
| \`global\` | 单一全球统一服务/API 面 |
| \`mainland-china\` | 中国大陆版，或仅提供大陆文档/端点 |
| \`international\` | 非大陆版或海外版 |
| \`mainland-china / international\` | 同时存在国内版与海外版，详见 [国内版 / 海外版域名对照表](#国内版--海外版域名对照表) |

完整的 **Core / Ecosystem 分层准入门槛**、厂商自荐规范与受控风险标签词表，请参阅 [docs/criteria.md](docs/criteria.md)。

## 官方 MCP Servers、平台与注册表

${mcpSections}

## 官方 Agent Skills 与自定义生态

${skillSections}

## 中国区垂直应用：官方状态核查表

### 已确认官方 / 部分官方 (${officialVerticals.length})

${renderVerticalTable(officialVerticals, "zh")}

### 仅第三方 / 未见官方 — 防假官方提醒 (${nonOfficialVerticals.length})

> **风险提示**：截至 ${stats.lastVerified}，以下应用**均未确认发布公开的第一方官方 MCP Server 或官方 Agent Skill**。社区常见实现多依赖浏览器自动化或个人 Cookie，存在账号封禁与数据安全风险，请勿当作官方能力接入。

${renderVerticalTable(nonOfficialVerticals, "zh")}

## 国内版 / 海外版域名对照表

<details>
<summary>展开查看国内版与海外版已核验域名对照（共 ${editionsRows.length} 个平台）</summary>

| 平台 / 条目 | 中国大陆版 | 海外版 |
| --- | --- | --- |
${editionsRows
  .map((row) => `| ${row.name} | ${row.cn} | ${row.intl} |`)
  .join("\n")}

</details>

## 观察名单（Watchlist）

<details>
<summary>展开查看待核实与持续观察目标（共 ${stats.watchlistCount} 条）</summary>

| 名称 | 组织 | 服务范围 | 观察目标 | 状态 | 说明 | 核验日期 |
| --- | --- | --- | --- | --- | --- | --- |
${datasets.watchlist
  .map(
    (w) =>
      `| ${escapeCell(w.name)} | ${escapeCell(w.organization)} | \`${w.service_scope}\` | \`${w.watch_type}\` | \`${w.status}\` | ${escapeCell(w.reason)} | ${w.last_checked} |`
  )
  .join("\n")}

</details>

## 结构化数据、Agent 消费与贡献指南

- **结构化源数据**：
  - [data/official-mcp-servers.yml](data/official-mcp-servers.yml)
  - [data/agent-skills.yml](data/agent-skills.yml)
  - [data/china-vertical-apps.yml](data/china-vertical-apps.yml)
  - [data/watchlist.yml](data/watchlist.yml)
- **面向 Agent 的自动生成产物**：
  - [dist/index.json](dist/index.json) — Schema v1 完整 JSON 索引（含托管 Endpoint、传输协议、鉴权方式、风险标签与多区域版本）
  - [llms.txt](llms.txt) — 面向大模型与编码 Agent 的精简上下文索引
- **参与贡献**：提交 PR 前请先阅读 [docs/criteria.md](docs/criteria.md) 与 [CONTRIBUTING.md](CONTRIBUTING.md)。贡献者只需修改 \`data/*.yml\` 并确保 \`npm run validate:data\` 通过；README 与索引产物会在合入后由 CI 自动同步（本地亦可运行 \`npm run build\` 预览）。新上线的小众 SaaS MCP 服务建议优先发布到 [Official MCP Registry](https://registry.modelcontextprotocol.io/)，而非向本精选仓库提交推广 PR。
`;
}

function renderMcpTable(entries, locale) {
  const header =
    locale === "zh"
      ? "| 名称 | 组织 | 服务范围 | 传输与鉴权 | 风险标签 | 证据 | 链接 |\n| --- | --- | --- | --- | --- | --- | --- |"
      : "| Name | Organization | Scope | Transport & Auth | Risk Tags | Ev. | Links |\n| --- | --- | --- | --- | --- | --- | --- |";

  const rows = entries.map((entry) => {
    const transportAuth = formatTransportAuth(entry.transports, entry.auth, locale);
    const risks = entry.risk_tags.map((tag) => RISK_TAGS[tag][locale]).join(", ");
    const nameCell = entry.tier === "core" ? `**${escapeCell(entry.name)}**` : escapeCell(entry.name);
    return `| ${[
      nameCell,
      escapeCell(entry.organization),
      `\`${entry.service_scope}\``,
      transportAuth,
      risks,
      entry.evidence_level,
      formatLinks(entry),
    ].join(" | ")} |`;
  });

  return [header, ...rows].join("\n");
}

function renderSkillsTable(entries, locale) {
  const header =
    locale === "zh"
      ? "| 名称 | 组织 | 服务范围 | 技能形态 | 证据 | 链接 |\n| --- | --- | --- | --- | --- | --- |"
      : "| Name | Organization | Scope | Skill Formats | Ev. | Links |\n| --- | --- | --- | --- | --- | --- |";

  const rows = entries.map((entry) => {
    const formats = entry.skill_format.map((f) => SKILL_FORMATS[f][locale]).join(", ");
    const nameCell = entry.tier === "core" ? `**${escapeCell(entry.name)}**` : escapeCell(entry.name);
    return `| ${[
      nameCell,
      escapeCell(entry.organization),
      `\`${entry.service_scope}\``,
      formats,
      entry.evidence_level,
      formatLinks(entry),
    ].join(" | ")} |`;
  });

  return [header, ...rows].join("\n");
}

function renderVerticalTable(entries, locale) {
  const header =
    locale === "zh"
      ? "| 应用 | 领域 | 官方状态 | MCP 状态 | Skill 状态 | 风险提示 | 证据 | 链接 |\n| --- | --- | --- | --- | --- | --- | --- | --- |"
      : "| App | Vertical | Official Status | MCP Status | Skill Status | Risk Tags | Ev. | Links |\n| --- | --- | --- | --- | --- | --- | --- | --- |";

  const rows = entries.map((entry) => {
    const vertical = CHINA_VERTICALS[entry.vertical][locale];
    const officialStatus = OFFICIAL_STATUSES[entry.official_status][locale];
    const mcpStatus = MCP_TRACKER_STATUSES[entry.mcp_status][locale];
    const skillStatus = SKILL_TRACKER_STATUSES[entry.skill_status][locale];
    const risks = entry.risk_tags.map((tag) => RISK_TAGS[tag][locale]).join(", ");
    const links = formatVerticalLinks(entry, locale);
    return `| ${[
      `**${escapeCell(entry.name)}**`,
      vertical,
      officialStatus,
      mcpStatus,
      skillStatus,
      risks,
      entry.evidence_level,
      links,
    ].join(" | ")} |`;
  });

  return [header, ...rows].join("\n");
}

function collectRegionalEditions(datasets) {
  const seen = new Map();
  const sources = [...datasets.mcp, ...datasets.skills, ...datasets.chinaVerticals];

  for (const entry of sources) {
    if (!Array.isArray(entry.editions)) continue;
    const cn = entry.editions.find((e) => e.service_scope === "mainland-china");
    const intl = entry.editions.find((e) => e.service_scope === "international");
    if (!cn || !intl) continue;

    const dedupeKey = `${cn.name}|${intl.name}`;
    if (!seen.has(dedupeKey)) {
      seen.set(dedupeKey, {
        name: escapeCell(entry.organization ?? entry.owner ?? entry.name),
        cnName: cn.name,
        intlName: intl.name,
        cnDomains: new Set(),
        intlDomains: new Set(),
      });
    }
    const bucket = seen.get(dedupeKey);
    for (const d of cn.domains) bucket.cnDomains.add(d);
    for (const d of intl.domains) bucket.intlDomains.add(d);
  }

  return [...seen.values()]
    .map((b) => ({
      name: b.name,
      cn: `${escapeCell(b.cnName)} (${[...b.cnDomains].map((d) => `\`${d}\``).join(", ")})`,
      intl: `${escapeCell(b.intlName)} (${[...b.intlDomains].map((d) => `\`${d}\``).join(", ")})`,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

function sortOfficial(entries) {
  return [...entries].sort((a, b) => {
    const tierRank = (t) => (t === "core" ? 0 : 1);
    const td = tierRank(a.tier) - tierRank(b.tier);
    if (td !== 0) return td;
    return a.name.localeCompare(b.name);
  });
}

function formatTransportAuth(transports, auth, locale) {
  const t = transports.map((v) => TRANSPORTS[v][locale]).join(", ");
  const a = auth.map((v) => AUTH_METHODS[v][locale]).join(", ");
  return `${t} · ${a}`;
}

function formatLinks(entry) {
  const parts = [];
  const primary = entry.official_links?.[0];
  if (primary) {
    parts.push(`[${labelForUrl(primary)}](${primary})`);
  }
  if (entry.repo) {
    parts.push(`[Repo](${entry.repo})`);
  }
  return parts.join(" · ");
}

function formatVerticalLinks(entry, locale) {
  if (entry.official_links?.length) {
    return entry.official_links
      .slice(0, 2)
      .map((url) => `[${labelForUrl(url)}](${url})`)
      .join(" · ");
  }
  if (entry.supporting_links?.length) {
    const url = entry.supporting_links[0];
    return `[${locale === "zh" ? "参考" : "Ref"}](${url})`;
  }
  return locale === "zh" ? "无官方链接" : "No official link";
}

function labelForUrl(url) {
  if (url === "https://github.com/mcp" || url === "https://github.com/mcp/") return "Registry";
  if (url.includes("github.com/") && !url.includes("docs.github.com")) {
    if (url.includes("/blob/") && url.includes("/docs/")) return "Docs";
    if (url.endsWith("/skillhub")) return "Registry";
    return "Repo";
  }
  if (url.includes("registry.modelcontextprotocol.io")) return "Registry";
  if (url.includes("modelscope.cn/mcp") || url.includes("mcp-marketplace") || url.includes("mcp.xfyun.cn")) {
    return "Marketplace";
  }
  if (url.includes("postman.com") || url.includes("/directory/")) return "Directory";
  if (url.includes("agentskills.io") || url.includes("agents.md") || url.includes("/specification")) return "Spec";
  if (url.includes("skills.sh")) return "Directory";
  if (url.includes("npmjs.com/package/")) return "npm";
  return "Docs";
}

function escapeCell(value) {
  return String(value ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");
}

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/ /g, "-");
}

export function generateReadmes(rootDir = REPO_ROOT, { check = false } = {}) {
  const { errors, datasets } = validateDataset(rootDir);
  if (errors.length) {
    throw new Error(`Cannot generate READMEs with invalid data:\n${errors.join("\n")}`);
  }

  const outputs = [
    ["README.md", renderEnglish(datasets)],
    ["README.zh-CN.md", renderChinese(datasets)],
  ];

  const changedFiles = [];
  for (const [relPath, content] of outputs) {
    const absPath = path.resolve(rootDir, relPath);
    const normalized = content.endsWith("\n") ? content : `${content}\n`;
    let existing = "";
    try {
      existing = readText(absPath);
    } catch {
      existing = "";
    }
    if (existing !== normalized) {
      changedFiles.push(relPath);
      if (!check) {
        writeText(absPath, normalized);
      }
    }
  }

  return { changedFiles };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const check = process.argv.includes("--check");
  const { changedFiles } = generateReadmes(REPO_ROOT, { check });

  if (check) {
    if (changedFiles.length) {
      for (const file of changedFiles) {
        console.error(`${file} is out of date. Run npm run build.`);
      }
      process.exit(1);
    }
    console.log("README files are up to date.");
  } else if (changedFiles.length) {
    for (const file of changedFiles) {
      console.log(`Wrote ${file}`);
    }
  } else {
    console.log("README files already up to date.");
  }
}
