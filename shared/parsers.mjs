import { isSafeHttpUrl, redactSensitiveText } from "./sanitize.mjs";

/**
 * 剥离字符串首尾匹配引号。
 * @param {string} val
 * @returns {string}
 */
function unquote(val) {
  const s = val.trim();
  if (s.length >= 2) {
    if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
      const inner = s.slice(1, -1);
      if (s.startsWith('"')) {
        return inner
          .replace(/\\\\/g, "\\")
          .replace(/\\"/g, '"')
          .replace(/\\n/g, "\n")
          .replace(/\\t/g, "\t");
      }
      return inner;
    }
  }
  return s;
}

/**
 * 拆解 TOML 表头路径，兼容带引号的键名，例如：
 * [projects."D:\\WorkSpace\\demo-repo"] 或 [plugins.'foo@bar']
 * @param {string} header
 * @returns {string[]}
 */
export function parseTomlHeaderSegments(header) {
  const segments = [];
  let i = 0;
  const n = header.length;
  while (i < n) {
    while (i < n && (header[i] === " " || header[i] === "\t" || header[i] === ".")) i++;
    if (i >= n) break;
    const ch = header[i];
    if (ch === '"' || ch === "'") {
      const quote = ch;
      i++;
      let buf = "";
      while (i < n) {
        const c = header[i];
        if (quote === '"' && c === "\\" && i + 1 < n) {
          const next = header[i + 1];
          if (next === "\\") buf += "\\";
          else if (next === '"') buf += '"';
          else buf += next;
          i += 2;
          continue;
        }
        if (c === quote) {
          i++;
          break;
        }
        buf += c;
        i++;
      }
      segments.push(buf);
    } else {
      let start = i;
      while (i < n && header[i] !== ".") i++;
      const seg = header.slice(start, i).trim();
      if (seg) segments.push(seg);
    }
  }
  return segments;
}

/**
 * 剥离 TOML 行尾注释（忽略引号内部 #）。
 * @param {string} line
 * @returns {string}
 */
function stripTomlComment(line) {
  let quote = "";
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quote) {
      if (quote === '"' && ch === "\\") {
        i++;
        continue;
      }
      if (ch === quote) quote = "";
    } else {
      if (ch === '"' || ch === "'") quote = ch;
      else if (ch === "#") return line.slice(0, i);
    }
  }
  return line;
}

/**
 * 轻量解析 Codex config.toml，仅关注基础键值与表结构（跳过敏感键）。
 * @param {string} tomlText
 * @returns {Record<string, any>}
 */
export function parseTomlMinimal(tomlText) {
  const root = {};
  let current = root;
  const lines = String(tomlText ?? "").split(/\r?\n/);

  for (const rawLine of lines) {
    const line = stripTomlComment(rawLine).trim();
    if (!line) continue;

    if (line.startsWith("[") && line.endsWith("]") && !line.startsWith("[[")) {
      const header = line.slice(1, -1).trim();
      const segs = parseTomlHeaderSegments(header);
      if (!segs.length) continue;
      let target = root;
      for (const seg of segs) {
        if (!target[seg] || typeof target[seg] !== "object" || Array.isArray(target[seg])) {
          target[seg] = {};
        }
        target = target[seg];
      }
      current = target;
      continue;
    }

    const eqIdx = line.indexOf("=");
    if (eqIdx === -1) continue;
    const rawKey = line.slice(0, eqIdx).trim();
    const rawVal = line.slice(eqIdx + 1).trim();
    const key = unquote(rawKey);
    if (!key) continue;

    // 剥离敏感环境变量与令牌
    if (/^(?:.*?(?:api[-_]?key|token|secret|password)|env)$/i.test(key)) {
      continue;
    }

    let val;
    if (rawVal === "true") val = true;
    else if (rawVal === "false") val = false;
    else if (/^-?\d+(?:\.\d+)?$/.test(rawVal)) val = Number(rawVal);
    else if (rawVal.startsWith("[") && rawVal.endsWith("]")) {
      const inner = rawVal.slice(1, -1).trim();
      val = inner
        ? inner
            .split(",")
            .map((x) => unquote(x))
            .filter(Boolean)
        : [];
    } else {
      val = redactSensitiveText(unquote(rawVal));
    }
    current[key] = val;
  }

  return root;
}

/**
 * 解析 SKILL.md / agent.md 顶部的 YAML Frontmatter，并提取正文结构化片段。
 * @param {string} rawMarkdown
 * @param {string} fallbackName
 */
export function parseSkillMarkdown(rawMarkdown, fallbackName = "") {
  const text = String(rawMarkdown ?? "").replace(/^\uFEFF/, "");
  const frontmatter = {};
  let body = text;

  const fmMatch = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (fmMatch) {
    const fmRaw = fmMatch[1];
    body = fmMatch[2] || "";
    const lines = fmRaw.split(/\r?\n/);
    let currentKey = "";
    let multilineMode = false;
    let multilineBuf = [];

    const flushMultiline = () => {
      if (currentKey && multilineMode) {
        frontmatter[currentKey] = multilineBuf.join(" ").replace(/\s+/g, " ").trim();
      }
      multilineMode = false;
      multilineBuf = [];
    };

    for (const line of lines) {
      if (multilineMode) {
        if (/^\s+/.test(line) || line.trim() === "") {
          if (line.trim()) multilineBuf.push(line.trim());
          continue;
        } else {
          flushMultiline();
        }
      }
      const m = line.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
      if (m) {
        currentKey = m[1];
        const rawVal = m[2].trim();
        if (rawVal === ">-" || rawVal === ">" || rawVal === "|" || rawVal === "|-") {
          multilineMode = true;
          multilineBuf = [];
        } else if (rawVal) {
          frontmatter[currentKey] = unquote(rawVal);
        }
      } else if (currentKey && /^\s+([A-Za-z0-9_-]+)\s*:\s*(.+)$/.test(line)) {
        const sub = line.match(/^\s+([A-Za-z0-9_-]+)\s*:\s*(.+)$/);
        if (sub) {
          frontmatter[`${currentKey}.${sub[1]}`] = unquote(sub[2]);
        }
      }
    }
    flushMultiline();
  }

  const cleanBody = redactSensitiveText(body);
  const titleMatch = cleanBody.match(/^#\s+(.+)$/m);
  const name = String(frontmatter.name || fallbackName || "").trim();
  const title = titleMatch ? titleMatch[1].trim() : name;
  const description = redactSensitiveText(String(frontmatter.description || "").trim());

  // 提取 GitHub 链接（如果存在）
  const ghMatch = cleanBody.match(/https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+/);
  const repoUrl = ghMatch ? isSafeHttpUrl(ghMatch[0].replace(/[).,;]+$/, "")) : "";

  // 提取斜杠命令与显式调用示例
  const commands = [];
  const seenCmds = new Set();
  const slashMatches = cleanBody.matchAll(/(?:^|[\s`("'])\/([a-zA-Z0-9_-]+(?::[a-zA-Z0-9_-]+)?(?:\s+<[^>]+>)?)/g);
  for (const m of slashMatches) {
    const full = `/${m[1]}`.trim();
    if (full.length > 2 && full.length < 70 && !full.startsWith("//") && !seenCmds.has(full)) {
      seenCmds.add(full);
      commands.push(full);
      if (commands.length >= 6) break;
    }
  }

  // 提取正文关键小节
  const sections = [];
  const headingMatches = [...cleanBody.matchAll(/^##\s+(.+)$/gm)];
  for (let i = 0; i < headingMatches.length && sections.length < 4; i++) {
    const heading = headingMatches[i][1].trim();
    const start = headingMatches[i].index + headingMatches[i][0].length;
    const end = i + 1 < headingMatches.length ? headingMatches[i + 1].index : cleanBody.length;
    const chunk = cleanBody.slice(start, end).trim();
    const firstPara = chunk
      .split(/\r?\n\r?\n/)
      .map((p) => p.replace(/^[-*]\s+/gm, "").replace(/\s+/g, " ").trim())
      .find((p) => p && !p.startsWith("```") && !p.startsWith("#"));
    if (heading && firstPara) {
      sections.push({
        heading,
        summary: firstPara.slice(0, 180),
      });
    }
  }

  // 提取注意事项 / 贴士条目
  const tips = [];
  const tipLines = cleanBody.matchAll(/^[-*]\s+(?:\*\*([^*]+)\*\*[：:]\s*)?(.+)$/gm);
  for (const m of tipLines) {
    const lineText = `${m[1] ? `${m[1]}：` : ""}${m[2]}`.replace(/`/g, "").trim();
    if (lineText.length >= 12 && lineText.length <= 140) {
      tips.push(lineText);
      if (tips.length >= 4) break;
    }
  }

  // 若正文无 description，取首段文字
  let fallbackDesc = description;
  if (!fallbackDesc) {
    const firstText = cleanBody
      .replace(/^#.*$/gm, "")
      .split(/\r?\n\r?\n/)
      .map((p) => p.replace(/\s+/g, " ").trim())
      .find((p) => p && !p.startsWith("```") && !p.startsWith(">") && !p.startsWith("---"));
    fallbackDesc = firstText ? firstText.slice(0, 220) : "";
  }

  return {
    name,
    title,
    description: fallbackDesc,
    repoUrl,
    commands,
    sections,
    tips,
  };
}
