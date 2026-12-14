import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import {
  installClaude,
  installCodex,
  upsertTomlSection,
  validateTomlUpdate,
} from "../adapters/install.mjs";
import { parseTomlMinimal } from "../shared/parsers.mjs";

test("连续两次执行 installCodex 不产生重复键且保持其他配置完整", () => {
  const home = mkdtempSync(join(tmpdir(), "skillhub-install-codex-"));
  try {
    const codexDir = join(home, ".codex");
    const tomlPath = join(codexDir, "config.toml");
    mkdirSync(codexDir, { recursive: true });
    writeFileSync(
      tomlPath,
      [
        'model = "gpt-5.4"',
        "",
        "[mcp_servers.other]",
        'command = "python"',
        'args = ["-m", "other"]',
        "",
      ].join("\n"),
      "utf8"
    );

    installCodex({ homeDir: home, dryRun: false });
    const afterFirst = readFileSync(tomlPath, "utf8");

    installCodex({ homeDir: home, dryRun: false });
    const afterSecond = readFileSync(tomlPath, "utf8");

    // 二次安装结果应与首次完全一致，零重复键
    assert.equal(afterSecond, afterFirst);
    assert.equal(afterSecond.match(/\[mcp_servers\.skillhub\]/g)?.length, 1);
    assert.equal(afterSecond.match(/^command\s*=/gm)?.length, 2); // other + skillhub 各 1 个
    assert.equal(afterSecond.match(/^args\s*=/gm)?.length, 2);

    const parsed = parseTomlMinimal(afterSecond);
    assert.equal(parsed.mcp_servers.other.command, "python");
    assert.equal(parsed.mcp_servers.skillhub.command, "node");
    assert.equal(Array.isArray(parsed.mcp_servers.skillhub.args), true);
    assert.equal(parsed.mcp_servers.skillhub.args.length, 1);
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
});

test("installCodex 替换位于文件中间（后接其他 section）及含 CRLF 的旧段时无残留", () => {
  const home = mkdtempSync(join(tmpdir(), "skillhub-install-middle-"));
  try {
    const codexDir = join(home, ".codex");
    const tomlPath = join(codexDir, "config.toml");
    mkdirSync(codexDir, { recursive: true });
    const initial = [
      "[mcp_servers.skillhub]",
      'command = "old-node"',
      'args = ["/old/path/server.mjs"]',
      'startup_timeout_sec = 30',
      "",
      "[projects.\"~/demo\"]",
      'trust_level = "trusted"',
      "",
    ].join("\r\n");
    writeFileSync(tomlPath, initial, "utf8");

    installCodex({ homeDir: home, dryRun: false });
    installCodex({ homeDir: home, dryRun: false });

    const out = readFileSync(tomlPath, "utf8");
    assert.equal(out.includes("old-node"), false);
    assert.equal(out.includes("startup_timeout_sec"), false);
    assert.equal(out.match(/\[mcp_servers\.skillhub\]/g)?.length, 1);
    assert.equal(out.match(/^command\s*=/gm)?.length, 1);
    assert.equal(out.match(/^args\s*=/gm)?.length, 1);
    assert.ok(out.includes('[projects."~/demo"]'));
    assert.ok(out.includes('trust_level = "trusted"'));
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
});

test("upsertTomlSection 能清理历史重复段且 dryRun 不写入磁盘", () => {
  const dirty = [
    "[mcp_servers.skillhub]",
    'command = "node"',
    'args = ["/a.mjs"]',
    'command = "node"',
    'args = ["/b.mjs"]',
    "",
    "[mcp_servers.skillhub]",
    'command = "node"',
    'args = ["/c.mjs"]',
    "",
  ].join("\n");
  const cleaned = upsertTomlSection(dirty, "mcp_servers.skillhub", [
    "[mcp_servers.skillhub]",
    'command = "node"',
    'args = ["/clean.mjs"]',
  ]);
  assert.equal(cleaned.match(/\[mcp_servers\.skillhub\]/g)?.length, 1);
  assert.equal(cleaned.match(/^command\s*=/gm)?.length, 1);
  assert.equal(cleaned.match(/^args\s*=/gm)?.length, 1);
  assert.ok(cleaned.includes('args = ["/clean.mjs"]'));

  const home = mkdtempSync(join(tmpdir(), "skillhub-install-dryrun-"));
  try {
    installCodex({ homeDir: home, dryRun: true });
    assert.equal(existsSync(join(home, ".codex", "config.toml")), false);
    installClaude({ homeDir: home, dryRun: false });
    installClaude({ homeDir: home, dryRun: false });
    const claudeCfg = JSON.parse(readFileSync(join(home, ".claude.json"), "utf8"));
    assert.equal(Object.keys(claudeCfg.mcpServers).length, 1);
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
});

test("installClaude 遇到损坏的 .claude.json 时拒绝覆写并完整保留原文件", () => {
  const home = mkdtempSync(join(tmpdir(), "skillhub-claude-corrupt-"));
  try {
    const claudeJson = join(home, ".claude.json");
    const brokenContent = '{ "theme": "dark", "broken": }';
    writeFileSync(claudeJson, brokenContent, "utf8");

    assert.throws(
      () => installClaude({ homeDir: home, dryRun: false }),
      /拒绝覆盖.*不是合法 JSON/
    );
    assert.equal(readFileSync(claudeJson, "utf8"), brokenContent);
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
});

test("validateTomlUpdate 能拦截重复键或遗失原有 section 的异常变更", () => {
  const before = '[windows]\nsandbox = "read-only"\n';
  const badDuplicateKey = `${before}\n[mcp_servers.skillhub]\ncommand = "node"\ncommand = "python"\n`;
  assert.throws(
    () => validateTomlUpdate(before, badDuplicateKey, "mcp_servers.skillhub"),
    /重复键/
  );

  const missingSection = '[mcp_servers.skillhub]\ncommand = "node"\nargs = ["a.mjs"]\n';
  assert.throws(
    () => validateTomlUpdate(before, missingSection, "mcp_servers.skillhub"),
    /原有 section 数量发生变化/
  );
});
