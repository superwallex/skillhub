import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const REPO_ROOT = resolve(import.meta.dirname, "..");
const BUNDLE_ENTRY = join(REPO_ROOT, "bundle", "skillhub-mcp.mjs").replaceAll("\\", "/");
const RAW_SERVER_ENTRY = join(REPO_ROOT, "server", "index.mjs").replaceAll("\\", "/");
const SERVER_ENTRY = existsSync(BUNDLE_ENTRY) ? BUNDLE_ENTRY : RAW_SERVER_ENTRY;
const APP_HTML = join(REPO_ROOT, "ui", "app.html");

function parseArgs(argv) {
  const args = { target: "all", dryRun: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--dry-run") args.dryRun = true;
    else if (a === "--target" && argv[i + 1]) {
      args.target = argv[++i];
    } else if (a.startsWith("--target=")) {
      args.target = a.slice("--target=".length);
    }
  }
  return args;
}

function backupFileIfExists(filePath, dryRun) {
  if (!existsSync(filePath)) return;
  const bak = `${filePath}.bak-skillhub`;
  if (!dryRun && !existsSync(bak)) {
    copyFileSync(filePath, bak);
  }
}

function writeFileAtomic(filePath, content) {
  const dir = dirname(filePath);
  mkdirSync(dir, { recursive: true });
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  writeFileSync(tmpPath, content, "utf8");
  renameSync(tmpPath, filePath);
}

function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function extractSectionHeaders(tomlText, excludeSection = "") {
  const headers = [];
  const anyHeaderRe = /^\s*\[([^\]]+)\]\s*(?:#.*)?$/;
  const excludeLower = excludeSection.trim().toLowerCase();
  for (const line of String(tomlText ?? "").split(/\r?\n/)) {
    const m = line.match(anyHeaderRe);
    if (!m) continue;
    const name = m[1].trim();
    if (excludeLower && name.toLowerCase() === excludeLower) continue;
    headers.push(name);
  }
  return headers;
}

/**
 * 校验替换后的 TOML 文本：目标 section 唯一且无重复键，且其余全部 section 未丢失。
 * @param {string} beforeToml
 * @param {string} afterToml
 * @param {string} sectionName
 */
export function validateTomlUpdate(beforeToml, afterToml, sectionName) {
  const targetHeaderRe = new RegExp(
    `^\\s*\\[${escapeRegExp(sectionName)}\\]\\s*(?:#.*)?$`
  );
  const anyHeaderRe = /^\s*\[([^\]]+)\]\s*(?:#.*)?$/;

  const lines = String(afterToml ?? "").split(/\r?\n/);
  let targetCount = 0;
  let inTarget = false;
  const targetKeys = new Set();

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    if (anyHeaderRe.test(line)) {
      if (targetHeaderRe.test(line)) {
        targetCount += 1;
        inTarget = true;
      } else {
        inTarget = false;
      }
      continue;
    }
    if (inTarget) {
      const eq = line.indexOf("=");
      if (eq > 0) {
        const key = line.slice(0, eq).trim();
        if (targetKeys.has(key)) {
          throw new Error(`TOML 校验失败：section [${sectionName}] 中存在重复键 "${key}"`);
        }
        targetKeys.add(key);
      }
    }
  }

  if (targetCount !== 1) {
    throw new Error(`TOML 校验失败：section [${sectionName}] 出现次数异常 (${targetCount})`);
  }

  const beforeOthers = extractSectionHeaders(beforeToml, sectionName);
  const afterOthers = extractSectionHeaders(afterToml, sectionName);
  if (beforeOthers.length !== afterOthers.length) {
    throw new Error(
      `TOML 校验失败：原有 section 数量发生变化 (${beforeOthers.length} -> ${afterOthers.length})`
    );
  }
  for (let i = 0; i < beforeOthers.length; i++) {
    if (beforeOthers[i] !== afterOthers[i]) {
      throw new Error(
        `TOML 校验失败：原有 section "${beforeOthers[i]}" 与 "${afterOthers[i]}" 不一致`
      );
    }
  }
}

/**
 * 幂等插入或替换指定的 TOML section（按行扫描整段表块，避免跨行正则截断残留重复键）。
 * @param {string} tomlText
 * @param {string} sectionName
 * @param {string[]} blockLines
 * @returns {string}
 */
export function upsertTomlSection(tomlText, sectionName, blockLines) {
  const raw = String(tomlText ?? "");
  const eol = raw.includes("\r\n") ? "\r\n" : "\n";
  const lines = raw ? raw.split(/\r?\n/) : [];
  const targetHeaderRe = new RegExp(
    `^\\s*\\[${escapeRegExp(sectionName)}\\]\\s*(?:#.*)?$`
  );
  const anyHeaderRe = /^\s*\[[^\]]+\]\s*(?:#.*)?$/;

  const result = [];
  let replaced = false;
  let i = 0;

  while (i < lines.length) {
    if (targetHeaderRe.test(lines[i])) {
      let end = i + 1;
      while (end < lines.length && !anyHeaderRe.test(lines[end])) {
        end++;
      }

      if (!replaced) {
        if (result.length > 0 && result[result.length - 1].trim() !== "") {
          result.push("");
        }
        result.push(...blockLines);
        if (end < lines.length) {
          result.push("");
        }
        replaced = true;
      }
      i = end;
      continue;
    }

    result.push(lines[i]);
    i++;
  }

  if (!replaced) {
    while (result.length > 0 && result[result.length - 1].trim() === "") {
      result.pop();
    }
    if (result.length > 0) {
      result.push("");
    }
    result.push(...blockLines);
  }

  while (result.length > 0 && result[result.length - 1].trim() === "") {
    result.pop();
  }
  return result.join(eol) + eol;
}

export function installAntigravity({ homeDir = homedir(), dryRun = false } = {}) {
  const pluginDir = join(homeDir, ".gemini", "config", "plugins", "skillhub");
  const srcRoot = join(REPO_ROOT, "adapters", "antigravity");

  const mcpRaw = readFileSync(join(srcRoot, "mcp_config.json"), "utf8").replace(
    "__SKILLHUB_SERVER_PATH__",
    SERVER_ENTRY
  );

  if (!dryRun) {
    mkdirSync(join(pluginDir, "assets"), { recursive: true });
    mkdirSync(join(pluginDir, "skills", "skillhub"), { recursive: true });
    copyFileSync(join(srcRoot, "plugin.json"), join(pluginDir, "plugin.json"));
    writeFileAtomic(join(pluginDir, "mcp_config.json"), mcpRaw);
    copyFileSync(join(srcRoot, "assets", "logo.svg"), join(pluginDir, "assets", "logo.svg"));
    copyFileSync(
      join(srcRoot, "skills", "skillhub", "SKILL.md"),
      join(pluginDir, "skills", "skillhub", "SKILL.md")
    );
  }
  return { target: "antigravity", path: pluginDir, dryRun };
}

export function installCodex({ homeDir = homedir(), dryRun = false } = {}) {
  const codexTomlPath = join(homeDir, ".codex", "config.toml");
  const existing = existsSync(codexTomlPath) ? readFileSync(codexTomlPath, "utf8") : "";
  const blockLines = [
    "[mcp_servers.skillhub]",
    'command = "node"',
    `args = ["${SERVER_ENTRY}"]`,
  ];

  const next = upsertTomlSection(existing, "mcp_servers.skillhub", blockLines);
  validateTomlUpdate(existing, next, "mcp_servers.skillhub");

  if (!dryRun) {
    backupFileIfExists(codexTomlPath, dryRun);
    writeFileAtomic(codexTomlPath, next);
  }
  return { target: "codex", path: codexTomlPath, dryRun };
}

export function installClaude({ homeDir = homedir(), dryRun = false } = {}) {
  const claudeJsonPath = join(homeDir, ".claude.json");
  let parsed = {};
  if (existsSync(claudeJsonPath)) {
    const raw = readFileSync(claudeJsonPath, "utf8").replace(/^\uFEFF/, "").trim();
    if (raw) {
      let decoded;
      try {
        decoded = JSON.parse(raw);
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        throw new Error(
          `拒绝覆盖：现有 ${claudeJsonPath} 不是合法 JSON（${msg}），请先手动修复或备份后再重试。`
        );
      }
      if (!decoded || typeof decoded !== "object" || Array.isArray(decoded)) {
        throw new Error(`拒绝覆盖：现有 ${claudeJsonPath} 根节点不是 JSON 对象。`);
      }
      parsed = decoded;
    }
  }
  if (!parsed.mcpServers || typeof parsed.mcpServers !== "object" || Array.isArray(parsed.mcpServers)) {
    parsed.mcpServers = {};
  }
  parsed.mcpServers.skillhub = {
    command: "node",
    args: [SERVER_ENTRY],
  };

  const nextText = JSON.stringify(parsed, null, 2) + "\n";
  // 写前回校验确认可无损解析
  JSON.parse(nextText);

  if (!dryRun) {
    backupFileIfExists(claudeJsonPath, dryRun);
    writeFileAtomic(claudeJsonPath, nextText);
  }
  return { target: "claude", path: claudeJsonPath, dryRun };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const opts = parseArgs(process.argv.slice(2));
  if (!existsSync(APP_HTML)) {
    console.warn("警告：未检测到 ui/app.html，请先运行 npm run build 完成前端打包。");
  }
  const results = [];
  if (opts.target === "all" || opts.target === "antigravity") results.push(installAntigravity(opts));
  if (opts.target === "all" || opts.target === "codex") results.push(installCodex(opts));
  if (opts.target === "all" || opts.target === "claude") results.push(installClaude(opts));
  console.log(JSON.stringify({ serverEntry: SERVER_ENTRY, results }, null, 2));
}
