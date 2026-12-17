import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { readText, writeText } from "./lib/yaml-parser.mjs";
import { validateDataset } from "./validate-data.mjs";
import { computeSummary } from "./generate-readme.mjs";
import {
  AUTH_METHODS,
  CHINA_VERTICALS,
  MCP_CATEGORIES,
  RISK_TAGS,
  SCHEMA_VERSION,
  SKILL_CATEGORIES,
  TRANSPORTS,
} from "./lib/schema.mjs";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function buildJsonIndex(datasets) {
  const summary = computeSummary(datasets);

  const countBy = (items, key) => {
    const out = {};
    for (const item of items) {
      const val = item[key];
      out[val] = (out[val] ?? 0) + 1;
    }
    return out;
  };

  return {
    schema_version: SCHEMA_VERSION,
    repository: "https://github.com/alainchen/awesome-mcp-skills",
    last_verified: summary.lastVerified,
    stats: {
      total_entries:
        summary.mcpCount + summary.skillsCount + summary.verticalCount + summary.watchlistCount,
      official_mcp_servers: summary.mcpCount,
      agent_skills: summary.skillsCount,
      china_vertical_apps: summary.verticalCount,
      china_vertical_official_or_partial: summary.officialVerticalCount,
      china_vertical_non_official: summary.nonOfficialVerticalCount,
      watchlist: summary.watchlistCount,
      mcp_by_category: countBy(datasets.mcp, "category"),
      mcp_by_scope: countBy(datasets.mcp, "service_scope"),
      skills_by_category: countBy(datasets.skills, "category"),
      skills_by_scope: countBy(datasets.skills, "service_scope"),
    },
    taxonomy: {
      mcp_categories: MCP_CATEGORIES,
      skill_categories: SKILL_CATEGORIES,
      transports: Object.keys(TRANSPORTS),
      auth_methods: Object.keys(AUTH_METHODS),
      risk_tags: Object.keys(RISK_TAGS),
      china_verticals: Object.keys(CHINA_VERTICALS),
    },
    official_mcp_servers: datasets.mcp,
    agent_skills: datasets.skills,
    china_vertical_apps: datasets.chinaVerticals,
    watchlist: datasets.watchlist,
  };
}

export function buildLlmsTxt(datasets) {
  const summary = computeSummary(datasets);
  const lines = [
    "# Awesome Official MCP Servers & Agent Skills",
    "",
    "> Official-first, evidence-graded index of first-party MCP servers, MCP platforms, registries, Agent Skills (SKILL.md / AGENTS.md), and China vertical app official-or-not verification status.",
    "",
    `- Last verified: ${summary.lastVerified}`,
    `- Counts: ${summary.mcpCount} official MCP entries, ${summary.skillsCount} official Agent Skills & hosts, ${summary.verticalCount} China vertical app audits (${summary.officialVerticalCount} official/partial, ${summary.nonOfficialVerticalCount} community-only/not-confirmed), ${summary.watchlistCount} watchlist candidates`,
    "- Full machine-readable JSON index: dist/index.json",
    "- Inclusion criteria & evidence rubric: docs/criteria.md",
    "- Evidence levels: A (2+ official sources), B (single official source), C (verifiable official registry listing), D (media/community only), X (third-party/unconfirmed — do NOT treat as official)",
    "",
  ];

  lines.push("## Official MCP Servers, Platforms & Registries", "");
  for (const cat of MCP_CATEGORIES) {
    const items = datasets.mcp.filter((e) => e.category === cat.id);
    if (!items.length) continue;
    lines.push(`### ${cat.en}`, "");
    for (const e of items) {
      const links = [e.official_links[0], e.repo ? `repo:${e.repo}` : null, e.endpoint ? `endpoint:${e.endpoint}` : null]
        .filter(Boolean)
        .join(" | ");
      lines.push(
        `- ${e.name} (${e.organization}) [${e.service_scope} | ${e.tier} | Ev:${e.evidence_level} | ${e.transports.join(",")}; ${e.auth.join(",")}] — ${e.notes} (${links})`
      );
    }
    lines.push("");
  }

  lines.push("## Official Agent Skills & Customization", "");
  for (const cat of SKILL_CATEGORIES) {
    const items = datasets.skills.filter((e) => e.category === cat.id);
    if (!items.length) continue;
    lines.push(`### ${cat.en}`, "");
    for (const e of items) {
      const links = [e.official_links[0], e.repo ? `repo:${e.repo}` : null].filter(Boolean).join(" | ");
      lines.push(
        `- ${e.name} (${e.organization}) [${e.service_scope} | ${e.tier} | Ev:${e.evidence_level} | ${e.skill_format.join(",")}] — ${e.notes} (${links})`
      );
    }
    lines.push("");
  }

  lines.push("## China Vertical Apps: Official-or-Not Status (Anti-Spoof Guide)", "");
  for (const v of datasets.chinaVerticals) {
    const refs = [v.mcp_ref ? `mcp_ref:${v.mcp_ref}` : null, v.skill_ref ? `skill_ref:${v.skill_ref}` : null]
      .filter(Boolean)
      .join(", ");
    const refText = refs ? ` (${refs})` : "";
    lines.push(
      `- ${v.name} [${v.vertical} | status:${v.official_status} | mcp:${v.mcp_status} | skill:${v.skill_status} | Ev:${v.evidence_level}]${refText} — ${v.notes}`
    );
  }
  lines.push("");

  lines.push("## Watchlist (Unverified / Partial)", "");
  for (const w of datasets.watchlist) {
    lines.push(
      `- ${w.name} (${w.organization}) [${w.service_scope} | ${w.watch_type} | ${w.status}] — ${w.reason}`
    );
  }

  return `${lines.join("\n")}\n`;
}

export function generateArtifacts(rootDir = REPO_ROOT, { check = false } = {}) {
  const { errors, datasets } = validateDataset(rootDir);
  if (errors.length) {
    throw new Error(`Cannot generate artifacts with invalid data:\n${errors.join("\n")}`);
  }

  const jsonContent = `${JSON.stringify(buildJsonIndex(datasets), null, 2)}\n`;
  const llmsContent = buildLlmsTxt(datasets);

  const outputs = [
    ["dist/index.json", jsonContent],
    ["llms.txt", llmsContent],
  ];

  const changedFiles = [];
  for (const [relPath, content] of outputs) {
    const absPath = path.resolve(rootDir, relPath);
    let existing = "";
    try {
      existing = readText(absPath);
    } catch {
      existing = "";
    }
    if (existing !== content) {
      changedFiles.push(relPath);
      if (!check) {
        fs.mkdirSync(path.dirname(absPath), { recursive: true });
        writeText(absPath, content);
      }
    }
  }

  return { changedFiles };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const check = process.argv.includes("--check");
  const { changedFiles } = generateArtifacts(REPO_ROOT, { check });

  if (check) {
    if (changedFiles.length) {
      for (const file of changedFiles) {
        console.error(`${file} is out of date. Run npm run build.`);
      }
      process.exit(1);
    }
    console.log("Generated artifacts (dist/index.json, llms.txt) are up to date.");
  } else if (changedFiles.length) {
    for (const file of changedFiles) {
      console.log(`Wrote ${file}`);
    }
  } else {
    console.log("Generated artifacts already up to date.");
  }
}
