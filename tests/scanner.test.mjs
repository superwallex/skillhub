import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import {
  isSummaryCacheValid,
  loadUserData,
  saveAssetNote,
  saveSummaryCacheEntry,
  saveUserLang,
} from "../shared/cache.mjs";
import { parseSkillMarkdown, parseTomlMinimal } from "../shared/parsers.mjs";
import { isSafeHttpUrl, pickSafeConfigFields, redactSensitiveText } from "../shared/sanitize.mjs";
import { canonicalAssetId, formatGuideMarkdown, scanSkillHub } from "../shared/scanner.mjs";

test("敏感信息脱敏与安全配置过滤", () => {
  const dirty =
    'Authorization: Bearer abcdef1234567890 token=mysecret12345 sk-1234567890abcdefghij AIzaSyD12345678901234567890123456';
  const cleaned = redactSensitiveText(dirty);
  assert.equal(cleaned.includes("abcdef1234567890"), false);
  assert.equal(cleaned.includes("mysecret12345"), false);
  assert.equal(cleaned.includes("sk-1234567890"), false);
  assert.equal(cleaned.includes("AIzaSyD123456"), false);

  const safeCfg = pickSafeConfigFields(
    {
      enabledPlugins: { "frontend-design@claude-plugins-official": true },
      env: { OPENAI_API_KEY: "sk-1234567890abcdefghij" },
      apiKey: "secret-val",
    },
    ["enabledPlugins", "env", "apiKey"]
  );
  assert.deepEqual(safeCfg, {
    enabledPlugins: { "frontend-design@claude-plugins-official": true },
  });

  assert.equal(isSafeHttpUrl("javascript:alert(1)"), "");
  assert.equal(
    isSafeHttpUrl("https://github.com/google/elephant-goldfish-model"),
    "https://github.com/google/elephant-goldfish-model"
  );
});

test("TOML 与 SKILL.md 解析准确性", () => {
  const toml = `
    # comment
    [projects."D:\\\\WorkSpace\\\\demo-repo"]
    trust_level = "trusted"

    [plugins."egm@egm"]
    enabled = true

    [mcp_servers.test.env]
    API_KEY = "sk-1234567890abcdefghij"
  `;
  const parsed = parseTomlMinimal(toml);
  assert.equal(parsed.projects["D:\\WorkSpace\\demo-repo"].trust_level, "trusted");
  assert.equal(parsed.plugins["egm@egm"].enabled, true);
  assert.equal(parsed.mcp_servers.test.env.API_KEY, undefined);

  const skillMd = `---
name: demo-skill
description: >-
  Multiline description for demo skill
  with /demo-run command.
---

# Demo Skill

## Workflow
Run \`/demo-run <target>\` to verify code.

- **Tip**: Always verify tests after edits.
`;
  const sk = parseSkillMarkdown(skillMd, "fallback");
  assert.equal(sk.name, "demo-skill");
  assert.match(sk.description, /Multiline description/);
  assert.ok(sk.commands.some((c) => c.startsWith("/demo-run")));
  assert.equal(sk.sections[0].heading, "Workflow");
  assert.ok(sk.tips.length >= 1);
});

test("三端目录扫描、同名合并、项目静态与会话反查", () => {
  const root = mkdtempSync(join(tmpdir(), "skillhub-scan-test-"));
  try {
    const home = join(root, "home");
    const dataDir = join(root, "data");
    const projDemo = join(root, "projects", "demo-repo");
    mkdirSync(projDemo, { recursive: true });
    writeFileSync(join(projDemo, "AGENTS.md"), "EGM artifact directory: .dev/docs\n", "utf8");
    mkdirSync(join(projDemo, ".agents", "skills", "custom-proj-skill"), { recursive: true });
    writeFileSync(
      join(projDemo, ".agents", "skills", "custom-proj-skill", "SKILL.md"),
      "---\nname: custom-proj-skill\ndescription: project local skill\n---\n",
      "utf8"
    );

    // Antigravity plugin: egm
    const agyEgm = join(home, ".gemini", "config", "plugins", "egm");
    mkdirSync(join(agyEgm, "skills", "egm-review"), { recursive: true });
    writeFileSync(
      join(agyEgm, "plugin.json"),
      JSON.stringify({ name: "egm", version: "0.1.1", description: "EGM plugin" }),
      "utf8"
    );
    writeFileSync(
      join(agyEgm, "skills", "egm-review", "SKILL.md"),
      "---\nname: egm-review\ndescription: Review docs\n---\n",
      "utf8"
    );

    // Shared skill: xiaoma-director
    const sharedXiao = join(home, ".agents", "skills", "xiaoma-director");
    mkdirSync(sharedXiao, { recursive: true });
    writeFileSync(
      join(sharedXiao, "SKILL.md"),
      "---\nname: xiaoma-director\ndescription: Director storyboard\n---\n",
      "utf8"
    );

    // Codex config & cached plugin (frontend-design)
    const codexDir = join(home, ".codex");
    mkdirSync(codexDir, { recursive: true });
    writeFileSync(
      join(codexDir, "config.toml"),
      `[projects."${projDemo.replaceAll("\\", "\\\\")}"]\ntrust_level = "trusted"\n[plugins."frontend-design@openai"]\nenabled = true\n`,
      "utf8"
    );
    // Codex session log referencing xiaoma-director
    const codexSessDir = join(codexDir, "sessions", "2026", "12", "13");
    mkdirSync(codexSessDir, { recursive: true });
    writeFileSync(
      join(codexSessDir, "rollout-2026-12-13-abc123.jsonl"),
      JSON.stringify({
        type: "session_meta",
        payload: { cwd: projDemo, timestamp: "2026-12-13T10:00:00Z" },
      }) +
        "\n" +
        JSON.stringify({ type: "event", content: "use xiaoma-director for promo" }) +
        "\n",
      "utf8"
    );

    // Claude settings.json enabling frontend-design
    const claudeDir = join(home, ".claude");
    mkdirSync(claudeDir, { recursive: true });
    writeFileSync(
      join(claudeDir, "settings.json"),
      JSON.stringify({
        enabledPlugins: { "frontend-design@claude-plugins-official": true },
        env: { ANTHROPIC_API_KEY: "sk-ant-1234567890abcdefg" },
      }),
      "utf8"
    );

    // Antigravity private skill: custom-proj-skill
    const agySkill = join(home, ".gemini", "config", "skills", "custom-proj-skill");
    mkdirSync(agySkill, { recursive: true });
    writeFileSync(
      join(agySkill, "SKILL.md"),
      "---\nname: custom-proj-skill\ndescription: Custom skill\n---\n",
      "utf8"
    );

    saveAssetNote("egm", "Use only for core architecture docs", dataDir);

    // 默认应返回英文版 (lang: "en")
    const payload = scanSkillHub({
      paths: { homeDir: home, dataDir },
      forceRefresh: true,
    });
    assert.equal(payload.lang, "en");
    assert.equal(payload.projects[0].name, "All Projects");

    assert.equal(canonicalAssetId("chrome-devtools-plugin"), "chrome-devtools");

    const egm = payload.assets.find((a) => a.id === "egm");
    assert.ok(egm);
    assert.equal(egm.note, "Use only for core architecture docs");
    assert.equal(egm.badgeType, "amber");
    assert.ok(egm.projects["demo-repo"]);
    assert.match(egm.projects["demo-repo"].detail, /\.dev\/docs/);

    const xiao = payload.assets.find((a) => a.id === "xiaoma-director");
    assert.ok(xiao);
    assert.equal(xiao.shared, true);
    assert.equal(xiao.badgeType, "teal");
    assert.ok(xiao.projects["demo-repo"]);
    assert.equal(xiao.projects["demo-repo"].client, "Codex");

    const fe = payload.assets.find((a) => a.id === "frontend-design");
    assert.ok(fe);
    assert.equal(fe.clients.find((c) => c.key === "codex")?.ok, true);
    assert.equal(fe.clients.find((c) => c.key === "claude")?.ok, true);

    const md = formatGuideMarkdown(payload, "egm");
    assert.match(md, /Quick Prompt:/);
    assert.equal(JSON.stringify(payload).includes("sk-ant-123456"), false);

    // 验证切换中文并持久化
    saveUserLang("zh", dataDir);
    const zhPayload = scanSkillHub({
      paths: { homeDir: home, dataDir },
      forceRefresh: false,
    });
    assert.equal(zhPayload.lang, "zh");
    assert.equal(zhPayload.projects[0].name, "全部项目");
    const zhXiao = zhPayload.assets.find((a) => a.id === "xiaoma-director");
    assert.equal(zhXiao?.badgeText, "三端通用");
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("增量摘要缓存 mtime/size 校验与个人备忘 CRUD", () => {
  const dataDir = mkdtempSync(join(tmpdir(), "skillhub-cache-test-"));
  try {
    const saved = saveSummaryCacheEntry(
      "my-skill",
      {
        name: "我的测试技能",
        category: "workspace_ops",
        summary: "精简中文摘要",
        quickCmd: "运行测试技能",
        sourceMtimeMs: 1700000000000,
        sourceSize: 512,
      },
      dataDir
    );

    assert.equal(isSummaryCacheValid(saved, 1700000000000, 512), true);
    assert.equal(isSummaryCacheValid(saved, 1700000000999, 512), false);
    assert.equal(isSummaryCacheValid(saved, 1700000000000, 513), false);

    saveAssetNote("my-skill", "测试备注内容", dataDir);
    assert.equal(loadUserData(dataDir).notes["my-skill"].note, "测试备注内容");
    saveAssetNote("my-skill", "   ", dataDir);
    assert.equal(loadUserData(dataDir).notes["my-skill"], undefined);
  } finally {
    rmSync(dataDir, { recursive: true, force: true });
  }
});
