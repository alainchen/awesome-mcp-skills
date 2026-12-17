import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { validateDataset } from "./validate-data.mjs";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const CONCURRENCY = 8;
const TIMEOUT_MS = 12_000;
const USER_AGENT = "awesome-mcp-skills-link-checker/1.0 (+https://github.com/alainchen/awesome-mcp-skills)";

export function collectCheckableUrls(datasets) {
  const map = new Map();

  const register = (url, source) => {
    if (!url) return;
    if (!map.has(url)) map.set(url, []);
    map.get(url).push(source);
  };

  for (const entry of datasets.mcp) {
    for (const url of entry.official_links ?? []) register(url, `mcp:${entry.id}`);
    if (entry.repo) register(entry.repo, `mcp:${entry.id}:repo`);
  }
  for (const entry of datasets.skills) {
    for (const url of entry.official_links ?? []) register(url, `skill:${entry.id}`);
    if (entry.repo) register(entry.repo, `skill:${entry.id}:repo`);
  }
  for (const entry of datasets.chinaVerticals) {
    for (const url of entry.official_links ?? []) register(url, `china:${entry.id}`);
    for (const url of entry.supporting_links ?? []) register(url, `china:${entry.id}:supporting`);
  }
  for (const entry of datasets.watchlist) {
    for (const url of entry.reference_links ?? []) register(url, `watchlist:${entry.id}`);
  }

  return map;
}

async function probeUrl(url) {
  const attempt = async (method) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(url, {
        method,
        redirect: "follow",
        signal: controller.signal,
        headers: {
          "user-agent": USER_AGENT,
          accept: "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8",
        },
      });
      return { ok: res.ok, status: res.status, finalUrl: res.url };
    } finally {
      clearTimeout(timer);
    }
  };

  try {
    let result = await attempt("HEAD");
    if ([403, 405, 406, 500, 501].includes(result.status)) {
      result = await attempt("GET");
    }
    if (result.status >= 200 && result.status < 400) {
      return { url, classification: "ok", status: result.status, finalUrl: result.finalUrl };
    }
    if (result.status === 403 || result.status === 429) {
      return { url, classification: "warn-blocked", status: result.status, finalUrl: result.finalUrl };
    }
    return { url, classification: "broken", status: result.status, finalUrl: result.finalUrl };
  } catch (error) {
    const code = error.cause?.code ?? error.code ?? error.message;
    const isTimeout =
      error.name === "AbortError" ||
      String(code).includes("TIMEOUT") ||
      String(code).includes("ETIMEDOUT");
    return {
      url,
      classification: isTimeout ? "warn-timeout" : "broken",
      status: null,
      error: isTimeout ? "timeout" : code,
    };
  }
}

async function runPool(items, worker, limit) {
  const results = new Array(items.length);
  let cursor = 0;

  async function next() {
    while (cursor < items.length) {
      const idx = cursor;
      cursor += 1;
      results[idx] = await worker(items[idx]);
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => next()));
  return results;
}

export function formatMarkdownSummary(report) {
  const lines = [
    "## Link Health Audit Report",
    "",
    `- **Checked:** ${report.checked}`,
    `- **OK:** ${report.ok}`,
    `- **Warnings (WAF/Timeout):** ${report.warned}`,
    `- **Broken:** ${report.broken}`,
    "",
  ];
  if (report.broken_links.length) {
    lines.push("### Broken Links", "");
    for (const b of report.broken_links) {
      lines.push(`- \`${b.status ?? b.error}\` ${b.url} (${b.sources.join(", ")})`);
    }
    lines.push("");
  }
  if (report.warned_links.length) {
    lines.push("### Warnings (Bot-Protected / Timeout)", "");
    for (const w of report.warned_links) {
      lines.push(`- \`${w.status ?? w.error}\` ${w.url} (${w.sources.join(", ")})`);
    }
    lines.push("");
  }
  return `${lines.join("\n")}\n`;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const strict = process.argv.includes("--strict");
  const jsonOutput = process.argv.includes("--json");
  const summaryArg = process.argv.find((arg) => arg.startsWith("--summary-file="));
  const summaryFile = summaryArg ? summaryArg.slice("--summary-file=".length) : "";
  const explicitUrls = process.argv.slice(2).filter((arg) => arg.startsWith("https://") || arg.startsWith("http://"));

  let urlMap;
  if (explicitUrls.length) {
    urlMap = new Map(explicitUrls.map((u) => [u, ["cli"]]));
  } else {
    const { errors, datasets } = validateDataset(REPO_ROOT);
    if (errors.length) {
      console.error("Data validation failed before link check.");
      process.exit(1);
    }
    urlMap = collectCheckableUrls(datasets);
  }
  const urls = [...urlMap.keys()];
  const results = await runPool(urls, probeUrl, CONCURRENCY);

  const broken = results.filter((r) => r.classification === "broken");
  const warned = results.filter((r) => r.classification.startsWith("warn-"));
  const ok = results.filter((r) => r.classification === "ok");

  const report = {
    checked: results.length,
    ok: ok.length,
    warned: warned.length,
    broken: broken.length,
    broken_links: broken.map((r) => ({ ...r, sources: urlMap.get(r.url) })),
    warned_links: warned.map((r) => ({ ...r, sources: urlMap.get(r.url) })),
  };

  if (summaryFile) {
    fs.appendFileSync(summaryFile, formatMarkdownSummary(report), "utf8");
  }

  if (jsonOutput) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(
      `Link audit complete: ${report.checked} URLs checked — ${report.ok} OK, ${report.warned} warnings (WAF/timeout), ${report.broken} broken.`
    );
    if (report.broken_links.length) {
      console.error("\nBroken links:");
      for (const item of report.broken_links) {
        console.error(`- [${item.status ?? item.error}] ${item.url} (${item.sources.join(", ")})`);
      }
    }
    if (report.warned_links.length) {
      console.warn("\nWarnings (bot-protected or timed out):");
      for (const item of report.warned_links) {
        console.warn(`- [${item.status ?? item.error}] ${item.url} (${item.sources.join(", ")})`);
      }
    }
  }

  if (broken.length > 0 && strict) {
    process.exit(1);
  }
}
