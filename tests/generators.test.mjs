import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateDataset } from "../scripts/validate-data.mjs";
import { renderChinese, renderEnglish } from "../scripts/generate-readme.mjs";
import { buildJsonIndex, buildLlmsTxt } from "../scripts/generate-artifacts.mjs";
import {
  AUTH_METHODS,
  CAPABILITIES,
  CHINA_VERTICALS,
  MCP_CATEGORIES,
  MCP_TRACKER_STATUSES,
  OFFICIAL_STATUSES,
  RISK_TAGS,
  SCHEMA_VERSION,
  SKILL_CATEGORIES,
  SKILL_FORMATS,
  SKILL_TRACKER_STATUSES,
  TRANSPORTS,
} from "../scripts/lib/schema.mjs";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("all schema controlled vocabularies have both English and Chinese labels", () => {
  const dictionaries = [
    TRANSPORTS,
    AUTH_METHODS,
    CAPABILITIES,
    SKILL_FORMATS,
    RISK_TAGS,
    CHINA_VERTICALS,
    OFFICIAL_STATUSES,
    MCP_TRACKER_STATUSES,
    SKILL_TRACKER_STATUSES,
  ];
  for (const dict of dictionaries) {
    for (const [key, labels] of Object.entries(dict)) {
      assert.equal(typeof labels.en, "string", `missing en label for ${key}`);
      assert.equal(typeof labels.zh, "string", `missing zh label for ${key}`);
      assert.ok(labels.en.length > 0);
      assert.ok(labels.zh.length > 0);
    }
  }
  for (const cat of [...MCP_CATEGORIES, ...SKILL_CATEGORIES]) {
    assert.ok(cat.id && cat.en && cat.zh);
  }
});

test("renders bilingual READMEs with all categories, China matrix, and dual editions", () => {
  const { errors, datasets } = validateDataset(REPO_ROOT);
  assert.deepEqual(errors, []);

  const en = renderEnglish(datasets);
  const zh = renderChinese(datasets);

  for (const cat of MCP_CATEGORIES) {
    assert.ok(en.includes(`### ${cat.en}`), `EN README missing MCP category ${cat.en}`);
    assert.ok(zh.includes(`### ${cat.zh}`), `ZH README missing MCP category ${cat.zh}`);
  }
  for (const cat of SKILL_CATEGORIES) {
    assert.ok(en.includes(`### ${cat.en}`), `EN README missing Skill category ${cat.en}`);
    assert.ok(zh.includes(`### ${cat.zh}`), `ZH README missing Skill category ${cat.zh}`);
  }

  assert.ok(en.includes("## China Vertical Apps: Official-or-Not Matrix"));
  assert.ok(zh.includes("## 中国区垂直应用：官方状态核查表"));
  assert.ok(en.includes("## Dual-Edition Domains Reference"));
  assert.ok(zh.includes("## 国内版 / 海外版域名对照表"));
  assert.ok(en.includes("open.feishu.cn"));
  assert.ok(en.includes("open.larksuite.com"));
  assert.ok(en.includes("Xiaohongshu (RED)"));
});

test("builds deterministic JSON index and llms.txt", () => {
  const { datasets } = validateDataset(REPO_ROOT);
  const index = buildJsonIndex(datasets);

  assert.equal(index.schema_version, SCHEMA_VERSION);
  assert.equal(index.official_mcp_servers.length, datasets.mcp.length);
  assert.equal(index.agent_skills.length, datasets.skills.length);
  assert.equal(index.china_vertical_apps.length, datasets.chinaVerticals.length);
  assert.equal(index.watchlist.length, datasets.watchlist.length);
  assert.equal(index.stats.total_entries, datasets.mcp.length + datasets.skills.length + datasets.chinaVerticals.length + datasets.watchlist.length);

  const llms = buildLlmsTxt(datasets);
  assert.ok(llms.includes("# Awesome Official MCP Servers & Agent Skills"));
  assert.ok(llms.includes("endpoint:https://mcp.slack.com/mcp"));
  assert.ok(llms.includes("China Railway 12306"));
});
