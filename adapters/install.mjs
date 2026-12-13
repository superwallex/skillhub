import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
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

function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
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
      // 跳过原有整个 section（直到下一个任意 TOML 表头或文件末尾）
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

  // 保证结尾有且仅有一个换行符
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
    writeFileSync(join(pluginDir, "mcp_config.json"), mcpRaw, "utf8");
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

  if (!dryRun) {
    mkdirSync(dirname(codexTomlPath), { recursive: true });
    backupFileIfExists(codexTomlPath, dryRun);
    writeFileSync(codexTomlPath, next, "utf8");
  }
  return { target: "codex", path: codexTomlPath, dryRun };
}

export function installClaude({ homeDir = homedir(), dryRun = false } = {}) {
  const claudeJsonPath = join(homeDir, ".claude.json");
  let parsed = {};
  if (existsSync(claudeJsonPath)) {
    try {
      parsed = JSON.parse(readFileSync(claudeJsonPath, "utf8").replace(/^\uFEFF/, ""));
    } catch {
      parsed = {};
    }
  }
  if (!parsed.mcpServers || typeof parsed.mcpServers !== "object") {
    parsed.mcpServers = {};
  }
  parsed.mcpServers.skillhub = {
    command: "node",
    args: [SERVER_ENTRY],
  };

  if (!dryRun) {
    backupFileIfExists(claudeJsonPath, dryRun);
    writeFileSync(claudeJsonPath, JSON.stringify(parsed, null, 2), "utf8");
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
