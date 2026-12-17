import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseYaml, getLineNumber, readYamlFile } from "../scripts/lib/yaml-parser.mjs";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("parses nested editions inside sequence of objects", () => {
  const input = `
# Leading comment
- name: Feishu / Lark OpenAPI MCP
  service_scope: mainland-china / international
  official_links:
    - https://open.feishu.cn/document/mcp#section
    - https://open.larksuite.com/document/mcp # trailing comment
  editions:
    - name: Feishu
      service_scope: mainland-china
      domains:
        - open.feishu.cn
        - accounts.feishu.cn
    - name: Lark
      service_scope: international
      domains: [open.larksuite.com, accounts.larksuite.com]
  last_checked: 2026-12-17
  active: true
`;
  const parsed = parseYaml(input, "sample.yml");
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].name, "Feishu / Lark OpenAPI MCP");
  assert.equal(parsed[0].official_links[0], "https://open.feishu.cn/document/mcp#section");
  assert.equal(parsed[0].official_links[1], "https://open.larksuite.com/document/mcp");
  assert.equal(parsed[0].last_checked, "2026-12-17");
  assert.equal(parsed[0].active, true);
  assert.deepEqual(parsed[0].editions, [
    {
      name: "Feishu",
      service_scope: "mainland-china",
      domains: ["open.feishu.cn", "accounts.feishu.cn"],
    },
    {
      name: "Lark",
      service_scope: "international",
      domains: ["open.larksuite.com", "accounts.larksuite.com"],
    },
  ]);
  assert.equal(getLineNumber(parsed[0]), 3);
});

test("supports block scalars, quoted strings, and flow arrays", () => {
  const input = `
- name: "Example: Quoted"
  notes: >-
    First line of notes
    continues smoothly.
  tags: [a, "b, c", 'd''e']
  empty_list: []
`;
  const parsed = parseYaml(input, "block.yml");
  assert.equal(parsed[0].name, "Example: Quoted");
  assert.equal(parsed[0].notes, "First line of notes continues smoothly.");
  assert.deepEqual(parsed[0].tags, ["a", "b, c", "d'e"]);
  assert.deepEqual(parsed[0].empty_list, []);
});

test("rejects duplicate keys and tab indentation", () => {
  assert.throws(
    () => parseYaml("- name: A\n  name: B\n", "dup.yml"),
    /dup\.yml:2: Duplicate key "name"/
  );
  assert.throws(
    () => parseYaml("- name: A\n\tscope: global\n", "tab.yml"),
    /tab\.yml:2: Tab indentation/
  );
});

test("parses repository data YAML file cleanly including nested editions", () => {
  const mcp = readYamlFile(path.join(REPO_ROOT, "data/official-mcp-servers.yml"));
  assert.ok(Array.isArray(mcp) && mcp.length >= 30);
  const minimax = mcp.find((item) => item.name === "MiniMax MCP");
  assert.ok(minimax);
  assert.equal(minimax.editions.length, 2);
  assert.ok(minimax.editions.some((e) => e.service_scope === "mainland-china"));
  assert.ok(minimax.editions.some((e) => e.service_scope === "international"));
});
