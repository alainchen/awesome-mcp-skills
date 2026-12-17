import fs from "node:fs";

const LINE_MAP = new WeakMap();

export function getLineNumber(node) {
  return node && typeof node === "object" ? LINE_MAP.get(node) : undefined;
}

export function readText(filePath) {
  return fs.readFileSync(filePath, "utf8").replace(/\r\n/g, "\n");
}

export function writeText(filePath, content) {
  fs.writeFileSync(filePath, content.endsWith("\n") ? content : `${content}\n`, "utf8");
}

export function readYamlFile(filePath) {
  const text = readText(filePath);
  return parseYaml(text, filePath);
}

/**
 * Zero-dependency, indentation-aware YAML subset parser tailored for curated
 * structured data files. Supports nested mappings/sequences, compact `- key: val`
 * items, quoted strings, block scalars (`|`, `|-`, `>`, `>-`), inline flow
 * arrays (`[a, b]`), booleans/null/numbers, and full/inline comments.
 * Rejects tab indentation, duplicate mapping keys, and YAML anchors/aliases.
 */
export function parseYaml(text, sourceName = "<input>") {
  const rawLines = text.replace(/\r\n/g, "\n").split("\n");
  const lines = [];

  for (let i = 0; i < rawLines.length; i += 1) {
    const raw = rawLines[i];
    const lineNo = i + 1;

    if (/^\t/.test(raw) || /^ +\t/.test(raw)) {
      throw syntaxError(sourceName, lineNo, "Tab indentation is not allowed in YAML");
    }

    const stripped = stripComment(raw);
    const trimmed = stripped.trim();
    if (!trimmed || trimmed === "---" || trimmed === "...") {
      continue;
    }

    const indent = countIndent(raw);
    lines.push({
      lineNo,
      indent,
      raw,
      content: stripped.slice(indent).trimEnd(),
    });
  }

  if (lines.length === 0) return null;

  const ctx = {
    sourceName,
    rawLines,
    lines,
    pos: 0,
  };

  const result = parseNode(ctx, lines[0].indent);

  if (ctx.pos < lines.length) {
    const extra = lines[ctx.pos];
    throw syntaxError(
      sourceName,
      extra.lineNo,
      `Unexpected trailing content at indent ${extra.indent}: "${extra.content}"`
    );
  }

  return result;
}

function parseNode(ctx, expectedIndent) {
  const line = ctx.lines[ctx.pos];
  if (!line) return null;

  if (isSequenceItem(line.content)) {
    return parseSequence(ctx, expectedIndent);
  }
  if (hasMappingColon(line.content)) {
    return parseMapping(ctx, expectedIndent);
  }

  ctx.pos += 1;
  return parseScalar(line.content, ctx.sourceName, line.lineNo);
}

function parseSequence(ctx, indent) {
  const arr = [];
  const startLine = ctx.lines[ctx.pos]?.lineNo;
  if (startLine !== undefined) LINE_MAP.set(arr, startLine);

  while (ctx.pos < ctx.lines.length) {
    const line = ctx.lines[ctx.pos];
    if (line.indent < indent) break;
    if (line.indent > indent) {
      throw syntaxError(ctx.sourceName, line.lineNo, `Unexpected indentation (${line.indent}, expected ${indent})`);
    }
    if (!isSequenceItem(line.content)) break;

    const rest = line.content.length === 1 ? "" : line.content.slice(2).trimStart();
    const itemLineNo = line.lineNo;

    if (!rest) {
      ctx.pos += 1;
      const next = ctx.lines[ctx.pos];
      if (!next || next.indent <= indent) {
        arr.push(null);
      } else {
        arr.push(parseNode(ctx, next.indent));
      }
      continue;
    }

    // Compact mapping inside a sequence item: `- key: value`
    if (hasMappingColon(rest)) {
      const itemIndent = indent + 2;
      const obj = {};
      LINE_MAP.set(obj, itemLineNo);
      ctx.pos += 1;
      parseMappingEntry(ctx, obj, rest, itemIndent, itemLineNo, indent);

      while (ctx.pos < ctx.lines.length) {
        const next = ctx.lines[ctx.pos];
        if (next.indent < itemIndent) break;
        if (next.indent > itemIndent) {
          throw syntaxError(
            ctx.sourceName,
            next.lineNo,
            `Unexpected indentation (${next.indent}, expected ${itemIndent})`
          );
        }
        if (isSequenceItem(next.content)) break;
        ctx.pos += 1;
        parseMappingEntry(ctx, obj, next.content, itemIndent, next.lineNo, itemIndent);
      }

      arr.push(obj);
      continue;
    }

    if (isBlockScalarIndicator(rest)) {
      ctx.pos += 1;
      arr.push(parseBlockScalar(ctx, rest, indent, itemLineNo));
      continue;
    }

    ctx.pos += 1;
    arr.push(parseScalar(rest, ctx.sourceName, itemLineNo));
  }

  return arr;
}

function parseMapping(ctx, indent) {
  const obj = {};
  const startLine = ctx.lines[ctx.pos]?.lineNo;
  if (startLine !== undefined) LINE_MAP.set(obj, startLine);

  while (ctx.pos < ctx.lines.length) {
    const line = ctx.lines[ctx.pos];
    if (line.indent < indent) break;
    if (line.indent > indent) {
      throw syntaxError(ctx.sourceName, line.lineNo, `Unexpected indentation (${line.indent}, expected ${indent})`);
    }
    if (isSequenceItem(line.content)) break;

    ctx.pos += 1;
    parseMappingEntry(ctx, obj, line.content, indent, line.lineNo, indent);
  }

  return obj;
}

function parseMappingEntry(ctx, target, content, entryIndent, lineNo, blockParentIndent) {
  const colonIdx = findMappingColon(content);
  if (colonIdx === -1) {
    throw syntaxError(ctx.sourceName, lineNo, `Expected "key: value" mapping entry, got "${content}"`);
  }

  const rawKey = content.slice(0, colonIdx).trim();
  const key = unquoteKey(rawKey, ctx.sourceName, lineNo);
  if (!key) {
    throw syntaxError(ctx.sourceName, lineNo, "Empty mapping key");
  }
  if (Object.prototype.hasOwnProperty.call(target, key)) {
    throw syntaxError(ctx.sourceName, lineNo, `Duplicate key "${key}"`);
  }

  const rawValue = content.slice(colonIdx + 1).trim();

  if (!rawValue) {
    const next = ctx.lines[ctx.pos];
    if (!next || next.indent < entryIndent) {
      target[key] = null;
      return;
    }
    if (next.indent === entryIndent && !isSequenceItem(next.content)) {
      target[key] = null;
      return;
    }
    if (next.indent === entryIndent && isSequenceItem(next.content)) {
      // Allow zero-indented sequence directly under a mapping key (valid YAML)
      target[key] = parseSequence(ctx, next.indent);
      return;
    }
    target[key] = parseNode(ctx, next.indent);
    return;
  }

  if (isBlockScalarIndicator(rawValue)) {
    target[key] = parseBlockScalar(ctx, rawValue, blockParentIndent, lineNo);
    return;
  }

  target[key] = parseScalar(rawValue, ctx.sourceName, lineNo);
}

function parseBlockScalar(ctx, indicator, parentIndent, headerLineNo) {
  const folded = indicator.startsWith(">");
  const chomp = indicator.endsWith("-") ? "strip" : indicator.endsWith("+") ? "keep" : "clip";

  const rawStartIdx = headerLineNo; // 0-based index of the first line after headerLineNo
  let blockIndent = null;
  const collected = [];
  let lastRawIdx = rawStartIdx - 1;

  for (let i = rawStartIdx; i < ctx.rawLines.length; i += 1) {
    const raw = ctx.rawLines[i];
    const trimmed = raw.trim();

    if (trimmed === "") {
      collected.push("");
      lastRawIdx = i;
      continue;
    }

    const ind = countIndent(raw);
    if (ind <= parentIndent) {
      break;
    }

    if (blockIndent === null) {
      blockIndent = ind;
    } else if (ind < blockIndent) {
      break;
    }

    collected.push(raw.slice(blockIndent));
    lastRawIdx = i;
  }

  // Advance ctx.pos past every non-blank line we consumed from rawLines
  const endLineNo = lastRawIdx + 1;
  while (ctx.pos < ctx.lines.length && ctx.lines[ctx.pos].lineNo <= endLineNo) {
    ctx.pos += 1;
  }

  let trailingEmpty = 0;
  while (collected.length > 0 && collected[collected.length - 1] === "") {
    collected.pop();
    trailingEmpty += 1;
  }

  let body;
  if (folded) {
    const parts = [];
    for (let i = 0; i < collected.length; i += 1) {
      const line = collected[i];
      if (line === "") {
        parts.push("\n");
      } else if (i > 0 && collected[i - 1] !== "") {
        parts.push(` ${line}`);
      } else {
        parts.push(line);
      }
    }
    body = parts.join("");
  } else {
    body = collected.join("\n");
  }

  if (chomp === "strip") return body;
  if (chomp === "keep") return `${body}\n${"\n".repeat(trailingEmpty)}`;
  return body ? `${body}\n` : "";
}

function parseScalar(raw, sourceName, lineNo) {
  if (/^[&*]/.test(raw)) {
    throw syntaxError(sourceName, lineNo, `YAML anchors/aliases are not supported: "${raw}"`);
  }

  if (raw === "[]") return [];
  if (raw === "{}") return {};

  if (raw.startsWith("[")) {
    if (!raw.endsWith("]")) {
      throw syntaxError(sourceName, lineNo, `Unterminated flow sequence: "${raw}"`);
    }
    return parseFlowSequence(raw.slice(1, -1), sourceName, lineNo);
  }

  if (raw.startsWith('"')) {
    return parseDoubleQuoted(raw, sourceName, lineNo);
  }

  if (raw.startsWith("'")) {
    return parseSingleQuoted(raw, sourceName, lineNo);
  }

  if (raw === "true") return true;
  if (raw === "false") return false;
  if (raw === "null" || raw === "~") return null;

  if (/^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(raw)) {
    return Number(raw);
  }

  return raw;
}

function parseFlowSequence(inner, sourceName, lineNo) {
  const trimmed = inner.trim();
  if (!trimmed) return [];

  const items = [];
  let current = "";
  let inSingle = false;
  let inDouble = false;
  let escaped = false;

  for (let i = 0; i < inner.length; i += 1) {
    const ch = inner[i];
    if (escaped) {
      current += ch;
      escaped = false;
      continue;
    }
    if (inDouble && ch === "\\") {
      current += ch;
      escaped = true;
      continue;
    }
    if (ch === '"' && !inSingle) {
      inDouble = !inDouble;
      current += ch;
      continue;
    }
    if (ch === "'" && !inDouble) {
      inSingle = !inSingle;
      current += ch;
      continue;
    }
    if (ch === "," && !inSingle && !inDouble) {
      const piece = current.trim();
      if (!piece) {
        throw syntaxError(sourceName, lineNo, "Empty item in flow sequence");
      }
      items.push(parseScalar(piece, sourceName, lineNo));
      current = "";
      continue;
    }
    current += ch;
  }

  if (inSingle || inDouble) {
    throw syntaxError(sourceName, lineNo, "Unterminated quoted string in flow sequence");
  }

  const last = current.trim();
  if (last) {
    items.push(parseScalar(last, sourceName, lineNo));
  }

  return items;
}

function parseDoubleQuoted(raw, sourceName, lineNo) {
  if (raw.length < 2 || !raw.endsWith('"')) {
    throw syntaxError(sourceName, lineNo, `Unterminated double-quoted string: ${raw}`);
  }
  const inner = raw.slice(1, -1);
  let out = "";
  for (let i = 0; i < inner.length; i += 1) {
    const ch = inner[i];
    if (ch === "\\") {
      const next = inner[i + 1];
      if (next === undefined) {
        throw syntaxError(sourceName, lineNo, `Invalid trailing escape in double-quoted string: ${raw}`);
      }
      i += 1;
      switch (next) {
        case '"':
          out += '"';
          break;
        case "\\":
          out += "\\";
          break;
        case "n":
          out += "\n";
          break;
        case "r":
          out += "\r";
          break;
        case "t":
          out += "\t";
          break;
        default:
          out += next;
      }
    } else {
      out += ch;
    }
  }
  return out;
}

function parseSingleQuoted(raw, sourceName, lineNo) {
  if (raw.length < 2 || !raw.endsWith("'")) {
    throw syntaxError(sourceName, lineNo, `Unterminated single-quoted string: ${raw}`);
  }
  return raw.slice(1, -1).replace(/''/g, "'");
}

function unquoteKey(rawKey, sourceName, lineNo) {
  if (rawKey.startsWith('"')) return parseDoubleQuoted(rawKey, sourceName, lineNo);
  if (rawKey.startsWith("'")) return parseSingleQuoted(rawKey, sourceName, lineNo);
  return rawKey;
}

function isSequenceItem(content) {
  return content === "-" || content.startsWith("- ");
}

function isBlockScalarIndicator(value) {
  return /^[|>][+-]?$/.test(value);
}

function hasMappingColon(content) {
  return findMappingColon(content) !== -1;
}

function findMappingColon(content) {
  let inSingle = false;
  let inDouble = false;
  let escaped = false;

  for (let i = 0; i < content.length; i += 1) {
    const ch = content[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (inDouble && ch === "\\") {
      escaped = true;
      continue;
    }
    if (ch === '"' && !inSingle) {
      inDouble = !inDouble;
      continue;
    }
    if (ch === "'" && !inDouble) {
      inSingle = !inSingle;
      continue;
    }
    if (!inSingle && !inDouble && ch === ":") {
      const next = content[i + 1];
      if (next === undefined || next === " ") {
        return i;
      }
    }
  }
  return -1;
}

function stripComment(line) {
  let inSingle = false;
  let inDouble = false;
  let escaped = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (inDouble && ch === "\\") {
      escaped = true;
      continue;
    }
    if (ch === '"' && !inSingle) {
      inDouble = !inDouble;
      continue;
    }
    if (ch === "'" && !inDouble) {
      inSingle = !inSingle;
      continue;
    }
    if (!inSingle && !inDouble && ch === "#") {
      if (i === 0 || line[i - 1] === " ") {
        return line.slice(0, i);
      }
    }
  }
  return line;
}

function countIndent(line) {
  let n = 0;
  while (n < line.length && line[n] === " ") n += 1;
  return n;
}

function syntaxError(sourceName, lineNo, message) {
  return new SyntaxError(`${sourceName}:${lineNo}: ${message}`);
}
