import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateDataset } from "../scripts/validate-data.mjs";
import { collectCheckableUrls, formatMarkdownSummary } from "../scripts/check-links.mjs";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("collects unique checkable official and repository URLs across all datasets", () => {
  const { errors, datasets } = validateDataset(REPO_ROOT);
  assert.deepEqual(errors, []);

  const urlMap = collectCheckableUrls(datasets);
  assert.ok(urlMap.size > 250);
  assert.ok(urlMap.has("https://registry.modelcontextprotocol.io/"));
  assert.ok(urlMap.has("https://github.com/github/github-mcp-server"));
  // Raw POST-only MCP endpoints are intentionally excluded from GET/HEAD checks
  assert.equal(urlMap.has("https://mcp.slack.com/mcp"), false);
});

test("formats markdown link health summary cleanly", () => {
  const md = formatMarkdownSummary({
    checked: 10,
    ok: 8,
    warned: 1,
    broken: 1,
    broken_links: [{ status: 404, url: "https://example.com/404", sources: ["mcp:example"] }],
    warned_links: [{ status: 403, url: "https://example.com/waf", sources: ["mcp:waf"] }],
  });
  assert.ok(md.includes("## Link Health Audit Report"));
  assert.ok(md.includes("- **Broken:** 1"));
  assert.ok(md.includes("https://example.com/404"));
  assert.ok(md.includes("https://example.com/waf"));
});
