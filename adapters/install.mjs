import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";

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
  const block = [
    "[mcp_servers.skillhub]",
    'command = "node"',
    `args = ["${SERVER_ENTRY}"]`,
  ].join("\n");

  let next = existing;
  if (/^\[mcp_servers\.skillhub\]/m.test(existing)) {
    next = existing.replace(
      /\[mcp_servers\.skillhub\][\s\S]*?(?=\r?\n\[|$)/m,
      block
    );
  } else {
    next = `${existing.trimEnd()}\n\n${block}\n`;
  }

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

if (import.meta.url === `file://${process.argv[1]?.replaceAll("\\", "/")}` || process.argv[1]?.endsWith("install.mjs")) {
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
