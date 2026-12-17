import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { validateDataset } from "../scripts/validate-data.mjs";

function withTempDataset(files, fn) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "awesome-mcp-test-"));
  fs.mkdirSync(path.join(dir, "data"), { recursive: true });
  for (const [name, content] of Object.entries(files)) {
    fs.writeFileSync(path.join(dir, "data", name), content, "utf8");
  }
  try {
    return fn(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

const VALID_BASE = {
  "official-mcp-servers.yml": `
- id: example-mcp
  name: Example MCP
  organization: Example Corp
  service_scope: mainland-china / international
  tier: core
  category: dev-cloud
  capabilities: [remote-server, local-server]
  transports: [streamable-http, stdio]
  auth: [oauth]
  official_links:
    - https://example.com/docs/mcp
  repo: https://github.com/example/mcp
  endpoint: https://mcp.example.com/mcp
  editions:
    - name: Example China
      service_scope: mainland-china
      domains: [example.cn]
    - name: Example Global
      service_scope: international
      domains: [example.com]
  evidence_level: A
  risk_tags: [code, write-actions]
  last_checked: 2026-12-17
  notes: Official MCP server for Example Corp.
`,
  "agent-skills.yml": `
- id: example-skills
  name: Example Skills
  organization: Example Corp
  service_scope: global
  tier: core
  category: agent-host
  skill_format: [SKILL.md]
  distribution: [git-repo]
  official_links:
    - https://example.com/docs/skills
  repo: https://github.com/example/skills
  evidence_level: A
  last_checked: 2026-12-17
  notes: Official Agent Skills library.
`,
  "china-vertical-apps.yml": `
- id: example-app
  name: Example App
  owner: Example Corp
  vertical: workplace
  service_scope: mainland-china
  official_status: official
  mcp_status: official-server
  skill_status: official-skill
  evidence_level: A
  mcp_ref: example-mcp
  skill_ref: example-skills
  official_links:
    - https://example.cn/mcp
  risk_tags: [enterprise-data]
  last_checked: 2026-12-17
  notes: Verified official vertical app.
`,
  "watchlist.yml": `
- id: pending-vendor
  name: Pending Vendor
  organization: Pending Org
  service_scope: global
  watch_type: mcp-server
  status: unverified
  reason: Monitoring for official MCP server documentation.
  last_checked: 2026-12-17
`,
};

test("validates a clean v1 dataset with cross-references and editions", () => {
  withTempDataset(VALID_BASE, (dir) => {
    const { errors, warnings } = validateDataset(dir, {
      maxStaleDays: 90,
      today: new Date("2026-12-17T00:00:00Z"),
    });
    assert.deepEqual(errors, []);
    assert.deepEqual(warnings, []);
  });
});

test("catches unknown fields, broken cross-refs, missing editions, and non-https URLs", () => {
  const broken = {
    ...VALID_BASE,
    "official-mcp-servers.yml": `
- id: bad-mcp
  name: Bad MCP
  organization: Bad Corp
  service_scope: mainland-china / international
  tier: core
  category: dev-cloud
  capabilities: [remote-server]
  transports: [streamable-http]
  auth: [oauth]
  official_links:
    - http://insecure.example.com/mcp
  evidence_level: A
  risk_tags: [unknown-tag]
  bogus_field: oops
  last_checked: 2026-02-30
  notes: Broken test fixture.
`,
    "china-vertical-apps.yml": `
- id: bad-app
  name: Bad App
  owner: Bad Corp
  vertical: workplace
  service_scope: mainland-china
  official_status: official
  mcp_status: official-server
  skill_status: none-found
  evidence_level: A
  mcp_ref: missing-id
  official_links:
    - https://example.cn/mcp
  risk_tags: [enterprise-data]
  last_checked: 2026-12-17
  notes: Broken ref test.
`,
  };

  withTempDataset(broken, (dir) => {
    const { errors } = validateDataset(dir);
    assert.ok(errors.some((e) => e.includes('unknown field "bogus_field"')));
    assert.ok(errors.some((e) => e.includes('dual-edition service_scope requires "editions"')));
    assert.ok(errors.some((e) => e.includes("must use https://")));
    assert.ok(errors.some((e) => e.includes('invalid value "unknown-tag" in risk_tags')));
    assert.ok(errors.some((e) => e.includes("not a valid calendar date")));
    assert.ok(errors.some((e) => e.includes('mcp_ref "missing-id" does not match')));
    assert.ok(errors.some((e) => e.includes("evidence_level A requires at least 2 official sources")));
  });
});
