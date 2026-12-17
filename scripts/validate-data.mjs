import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { getLineNumber, readYamlFile } from "./lib/yaml-parser.mjs";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
import {
  ALLOWED_EDITION_KEYS,
  ALLOWED_KEYS,
  AUTH_METHOD_IDS,
  CAPABILITY_IDS,
  CHINA_VERTICAL_IDS,
  DATA_FILES,
  DATE_PATTERN,
  DISTRIBUTIONS,
  DOMAIN_PATTERN,
  EDITION_SCOPES,
  EVIDENCE_LEVELS,
  MAIN_TABLE_EVIDENCE,
  MAX_NOTES_LENGTH,
  MCP_CATEGORY_IDS,
  MCP_TRACKER_STATUS_IDS,
  OFFICIAL_SERVICE_SCOPES,
  OFFICIAL_STATUS_IDS,
  RISK_TAG_IDS,
  SERVICE_SCOPES,
  SKILL_CATEGORY_IDS,
  SKILL_FORMAT_IDS,
  SKILL_TRACKER_STATUS_IDS,
  SLUG_PATTERN,
  TIERS,
  TRANSPORT_IDS,
  WATCHLIST_STATUSES,
  WATCHLIST_TYPES,
} from "./lib/schema.mjs";

export function validateDataset(rootDir = REPO_ROOT, options = {}) {
  const { maxStaleDays = null, today = new Date() } = options;
  const errors = [];
  const warnings = [];

  const datasets = {};
  for (const [key, relPath] of Object.entries(DATA_FILES)) {
    const absPath = path.resolve(rootDir, relPath);
    try {
      const parsed = readYamlFile(absPath);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        errors.push(`${relPath}: expected a non-empty YAML sequence`);
        datasets[key] = [];
      } else {
        datasets[key] = parsed;
      }
    } catch (error) {
      errors.push(`${relPath}: ${error.message}`);
      datasets[key] = [];
    }
  }

  const mcpIds = collectAndValidate(datasets.mcp, "mcp", DATA_FILES.mcp, errors, warnings, {
    maxStaleDays,
    today,
  });
  const skillIds = collectAndValidate(datasets.skills, "skills", DATA_FILES.skills, errors, warnings, {
    maxStaleDays,
    today,
  });
  const verticalIds = collectAndValidate(
    datasets.chinaVerticals,
    "chinaVerticals",
    DATA_FILES.chinaVerticals,
    errors,
    warnings,
    { maxStaleDays, today, mcpIds, skillIds }
  );
  collectAndValidate(datasets.watchlist, "watchlist", DATA_FILES.watchlist, errors, warnings, {
    maxStaleDays,
    today,
    verticalIds,
  });

  return { errors, warnings, datasets };
}

function collectAndValidate(entries, kind, relPath, errors, warnings, ctx) {
  const seenIds = new Set();
  const seenNames = new Set();

  entries.forEach((entry, idx) => {
    const line = getLineNumber(entry);
    const loc = line ? `${relPath}:${line}` : `${relPath} entry ${idx + 1}`;
    const label = entry?.name ? `${loc} (${entry.name})` : loc;

    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      errors.push(`${loc}: entry must be a YAML mapping`);
      return;
    }

    // Check unknown keys
    const allowed = ALLOWED_KEYS[kind];
    for (const key of Object.keys(entry)) {
      if (!allowed.has(key)) {
        errors.push(`${label}: unknown field "${key}"`);
      }
    }

    // Core identity fields
    requireString(label, entry, "id", errors);
    requireString(label, entry, "name", errors);
    requireString(label, entry, "service_scope", errors);
    requireString(label, entry, "last_checked", errors);

    if (typeof entry.id === "string") {
      if (!SLUG_PATTERN.test(entry.id)) {
        errors.push(`${label}: id "${entry.id}" must be kebab-case`);
      }
      if (seenIds.has(entry.id)) {
        errors.push(`${label}: duplicate id "${entry.id}"`);
      }
      seenIds.add(entry.id);
    }

    if (typeof entry.name === "string") {
      const normName = entry.name.trim().toLowerCase();
      if (seenNames.has(normName)) {
        errors.push(`${label}: duplicate name "${entry.name}"`);
      }
      seenNames.add(normName);
    }

    if (typeof entry.last_checked === "string") {
      validateDate(label, entry.last_checked, errors, warnings, ctx);
    }

    if (entry.editions !== undefined) {
      validateEditions(label, entry.editions, entry.service_scope, errors);
    } else if (entry.service_scope === "mainland-china / international") {
      errors.push(`${label}: dual-edition service_scope requires "editions" metadata`);
    }

    if (kind === "mcp") {
      validateMcpEntry(label, entry, errors);
    } else if (kind === "skills") {
      validateSkillEntry(label, entry, errors);
    } else if (kind === "chinaVerticals") {
      validateChinaVerticalEntry(label, entry, errors, ctx);
    } else if (kind === "watchlist") {
      validateWatchlistEntry(label, entry, errors, ctx);
    }
  });

  return seenIds;
}

function validateMcpEntry(label, entry, errors) {
  requireEnum(label, entry, "service_scope", OFFICIAL_SERVICE_SCOPES, errors);
  requireString(label, entry, "organization", errors);
  requireEnum(label, entry, "tier", TIERS, errors);
  requireEnum(label, entry, "category", MCP_CATEGORY_IDS, errors);
  requireEnum(label, entry, "evidence_level", MAIN_TABLE_EVIDENCE, errors);
  requireEnumArray(label, entry, "capabilities", CAPABILITY_IDS, errors);
  requireEnumArray(label, entry, "transports", TRANSPORT_IDS, errors);
  requireEnumArray(label, entry, "auth", AUTH_METHOD_IDS, errors);
  requireEnumArray(label, entry, "risk_tags", RISK_TAG_IDS, errors);
  requireUrlArray(label, entry, "official_links", errors);
  requireNotes(label, entry, "notes", errors);

  if (entry.repo !== undefined) {
    validateUrl(label, "repo", entry.repo, errors);
    if (Array.isArray(entry.official_links) && entry.official_links.includes(entry.repo)) {
      errors.push(`${label}: repo URL "${entry.repo}" should not be duplicated in official_links`);
    }
  }
  if (entry.endpoint !== undefined) {
    validateUrl(label, "endpoint", entry.endpoint, errors);
    if (Array.isArray(entry.official_links) && entry.official_links.includes(entry.endpoint)) {
      errors.push(`${label}: endpoint URL "${entry.endpoint}" should not be duplicated in official_links`);
    }
  }

  if (entry.evidence_level === "A") {
    const sourceCount =
      (Array.isArray(entry.official_links) ? entry.official_links.length : 0) +
      (entry.repo ? 1 : 0) +
      (entry.endpoint ? 1 : 0);
    if (sourceCount < 2) {
      errors.push(
        `${label}: evidence_level A requires at least 2 official sources (official_links + repo/endpoint)`
      );
    }
  }
}

function validateSkillEntry(label, entry, errors) {
  requireEnum(label, entry, "service_scope", OFFICIAL_SERVICE_SCOPES, errors);
  requireString(label, entry, "organization", errors);
  requireEnum(label, entry, "tier", TIERS, errors);
  requireEnum(label, entry, "category", SKILL_CATEGORY_IDS, errors);
  requireEnum(label, entry, "evidence_level", MAIN_TABLE_EVIDENCE, errors);
  requireEnumArray(label, entry, "skill_format", SKILL_FORMAT_IDS, errors);
  requireUrlArray(label, entry, "official_links", errors);
  requireNotes(label, entry, "notes", errors);

  if (entry.distribution !== undefined) {
    requireEnumArray(label, entry, "distribution", DISTRIBUTIONS, errors);
  }
  if (entry.repo !== undefined) {
    validateUrl(label, "repo", entry.repo, errors);
    if (Array.isArray(entry.official_links) && entry.official_links.includes(entry.repo)) {
      errors.push(`${label}: repo URL "${entry.repo}" should not be duplicated in official_links`);
    }
  }
  if (entry.evidence_level === "A") {
    const sourceCount =
      (Array.isArray(entry.official_links) ? entry.official_links.length : 0) + (entry.repo ? 1 : 0);
    if (sourceCount < 2) {
      errors.push(
        `${label}: evidence_level A requires at least 2 official sources (official_links + repo)`
      );
    }
  }
}

function validateChinaVerticalEntry(label, entry, errors, ctx) {
  requireEnum(label, entry, "service_scope", SERVICE_SCOPES, errors);
  requireString(label, entry, "owner", errors);
  requireEnum(label, entry, "vertical", CHINA_VERTICAL_IDS, errors);
  requireEnum(label, entry, "official_status", OFFICIAL_STATUS_IDS, errors);
  requireEnum(label, entry, "mcp_status", MCP_TRACKER_STATUS_IDS, errors);
  requireEnum(label, entry, "skill_status", SKILL_TRACKER_STATUS_IDS, errors);
  requireEnum(label, entry, "evidence_level", EVIDENCE_LEVELS, errors);
  requireEnumArray(label, entry, "risk_tags", RISK_TAG_IDS, errors);
  requireNotes(label, entry, "notes", errors);

  if (entry.official_links !== undefined) validateUrlArray(label, "official_links", entry.official_links, errors);
  if (entry.supporting_links !== undefined)
    validateUrlArray(label, "supporting_links", entry.supporting_links, errors);
  if (entry.third_party_links !== undefined)
    validateUrlArray(label, "third_party_links", entry.third_party_links, errors);

  const isOfficial = entry.official_status === "official" || entry.official_status === "partial-official";
  if (isOfficial) {
    if (!Array.isArray(entry.official_links) || entry.official_links.length === 0) {
      errors.push(`${label}: official/partial-official entry must include official_links`);
    }
    if (!MAIN_TABLE_EVIDENCE.has(entry.evidence_level)) {
      errors.push(`${label}: official/partial-official entry cannot have evidence_level "${entry.evidence_level}"`);
    }
  } else if (entry.evidence_level === "A" || entry.evidence_level === "B") {
    errors.push(`${label}: non-official entry cannot claim evidence_level "${entry.evidence_level}"`);
  }

  if (entry.mcp_ref !== undefined) {
    if (typeof entry.mcp_ref !== "string" || !ctx.mcpIds.has(entry.mcp_ref)) {
      errors.push(`${label}: mcp_ref "${entry.mcp_ref}" does not match any id in ${DATA_FILES.mcp}`);
    }
  }
  if (entry.skill_ref !== undefined) {
    if (typeof entry.skill_ref !== "string" || !ctx.skillIds.has(entry.skill_ref)) {
      errors.push(`${label}: skill_ref "${entry.skill_ref}" does not match any id in ${DATA_FILES.skills}`);
    }
  }
}

function validateWatchlistEntry(label, entry, errors, ctx) {
  requireEnum(label, entry, "service_scope", SERVICE_SCOPES, errors);
  requireString(label, entry, "organization", errors);
  requireEnum(label, entry, "watch_type", WATCHLIST_TYPES, errors);
  requireEnum(label, entry, "status", WATCHLIST_STATUSES, errors);
  requireNotes(label, entry, "reason", errors);

  if (entry.reference_links !== undefined) {
    validateUrlArray(label, "reference_links", entry.reference_links, errors);
  }
  if (typeof entry.id === "string" && ctx.verticalIds.has(entry.id)) {
    errors.push(`${label}: duplicate tracking id "${entry.id}" already exists in ${DATA_FILES.chinaVerticals}`);
  }
}

function validateEditions(label, editions, serviceScope, errors) {
  if (!Array.isArray(editions) || editions.length < 2) {
    errors.push(`${label}: editions must be an array with at least 2 regional editions`);
    return;
  }

  const scopesSeen = new Set();
  editions.forEach((edition, idx) => {
    const edLabel = `${label} editions[${idx}]`;
    if (!edition || typeof edition !== "object" || Array.isArray(edition)) {
      errors.push(`${edLabel}: must be a mapping`);
      return;
    }
    for (const key of Object.keys(edition)) {
      if (!ALLOWED_EDITION_KEYS.has(key)) {
        errors.push(`${edLabel}: unknown field "${key}"`);
      }
    }
    requireString(edLabel, edition, "name", errors);
    requireEnum(edLabel, edition, "service_scope", EDITION_SCOPES, errors);
    if (typeof edition.service_scope === "string") scopesSeen.add(edition.service_scope);

    if (!Array.isArray(edition.domains) || edition.domains.length === 0) {
      errors.push(`${edLabel}: domains must be a non-empty list`);
    } else {
      for (const domain of edition.domains) {
        if (typeof domain !== "string" || !DOMAIN_PATTERN.test(domain)) {
          errors.push(`${edLabel}: invalid domain "${domain}"`);
        }
      }
    }
  });

  if (serviceScope === "mainland-china / international") {
    if (!scopesSeen.has("mainland-china") || !scopesSeen.has("international")) {
      errors.push(`${label}: dual-edition entry must include both mainland-china and international editions`);
    }
  }
}

function validateDate(label, value, errors, warnings, ctx) {
  if (!DATE_PATTERN.test(value)) {
    errors.push(`${label}: last_checked "${value}" must use YYYY-MM-DD`);
    return;
  }
  const parsed = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) {
    errors.push(`${label}: last_checked "${value}" is not a valid calendar date`);
    return;
  }
  if (ctx.maxStaleDays !== null) {
    const diffDays = Math.floor((ctx.today.getTime() - parsed.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays > ctx.maxStaleDays) {
      warnings.push(`${label}: last_checked ${value} is ${diffDays} days old (> ${ctx.maxStaleDays}d)`);
    }
  }
}

function requireString(label, obj, field, errors) {
  const value = obj[field];
  if (typeof value !== "string" || value.trim() === "") {
    errors.push(`${label}: missing or invalid string field "${field}"`);
  }
}

function requireNotes(label, obj, field, errors) {
  const value = obj[field];
  if (typeof value !== "string" || value.trim() === "") {
    errors.push(`${label}: missing "${field}"`);
    return;
  }
  if (value.length > MAX_NOTES_LENGTH) {
    errors.push(`${label}: "${field}" exceeds ${MAX_NOTES_LENGTH} characters (${value.length})`);
  }
}

function requireEnum(label, obj, field, allowedSet, errors) {
  const value = obj[field];
  if (typeof value !== "string" || !allowedSet.has(value)) {
    errors.push(`${label}: invalid ${field} "${value}"`);
  }
}

function requireEnumArray(label, obj, field, allowedSet, errors) {
  const values = obj[field];
  if (!Array.isArray(values) || values.length === 0) {
    errors.push(`${label}: "${field}" must be a non-empty list`);
    return;
  }
  const seen = new Set();
  for (const item of values) {
    if (typeof item !== "string" || !allowedSet.has(item)) {
      errors.push(`${label}: invalid value "${item}" in ${field}`);
    } else if (seen.has(item)) {
      errors.push(`${label}: duplicate value "${item}" in ${field}`);
    } else {
      seen.add(item);
    }
  }
}

function requireUrlArray(label, obj, field, errors) {
  const values = obj[field];
  if (!Array.isArray(values) || values.length === 0) {
    errors.push(`${label}: "${field}" must be a non-empty list of https URLs`);
    return;
  }
  validateUrlArray(label, field, values, errors);
}

function validateUrlArray(label, field, values, errors) {
  if (!Array.isArray(values)) {
    errors.push(`${label}: "${field}" must be a list`);
    return;
  }
  const seen = new Set();
  for (const url of values) {
    validateUrl(label, field, url, errors);
    if (typeof url === "string") {
      if (seen.has(url)) {
        errors.push(`${label}: duplicate URL "${url}" in ${field}`);
      }
      seen.add(url);
    }
  }
}

function validateUrl(label, field, value, errors) {
  if (typeof value !== "string") {
    errors.push(`${label}: ${field} must be a URL string`);
    return;
  }
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== "https:") {
      errors.push(`${label}: ${field} URL must use https:// ("${value}")`);
    }
  } catch {
    errors.push(`${label}: invalid URL "${value}" in ${field}`);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const staleArg = process.argv.find((arg) => arg.startsWith("--max-stale-days="));
  const maxStaleDays = staleArg ? Number(staleArg.split("=")[1]) : null;
  const { errors, warnings, datasets } = validateDataset(REPO_ROOT, { maxStaleDays });

  if (warnings.length) {
    console.warn(`Warnings (${warnings.length}):`);
    console.warn(warnings.map((w) => `- ${w}`).join("\n"));
  }

  if (errors.length) {
    console.error(`Validation failed with ${errors.length} error(s):`);
    console.error(errors.map((e) => `- ${e}`).join("\n"));
    process.exit(1);
  }

  const total =
    datasets.mcp.length +
    datasets.skills.length +
    datasets.chinaVerticals.length +
    datasets.watchlist.length;
  console.log(
    `Data validation passed (${total} entries: ${datasets.mcp.length} MCP, ${datasets.skills.length} Skills, ${datasets.chinaVerticals.length} China verticals, ${datasets.watchlist.length} Watchlist).`
  );
}
