import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import {
  getSummaryCacheEntry,
  isSummaryCacheValid,
  loadSummariesCache,
  loadUserData,
  saveAssetNote,
  saveSummaryCacheEntry,
  saveUserLang,
} from "../shared/cache.mjs";
import { getBuiltinGuide } from "../shared/builtin-guides.mjs";
import { normalizeLang, SUPPORTED_LANGS } from "../shared/i18n.mjs";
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

    // 验证旧别名 "zh" 自动归一化为 "zh-CN" 并持久化
    saveUserLang("zh", dataDir);
    const zhPayload = scanSkillHub({
      paths: { homeDir: home, dataDir },
      forceRefresh: false,
    });
    assert.equal(zhPayload.lang, "zh-CN");
    assert.equal(zhPayload.projects[0].name, "全部项目");
    const zhXiao = zhPayload.assets.find((a) => a.id === "xiaoma-director");
    assert.equal(zhXiao?.badgeText, "三端通用");

    // 验证全部 9 种语言均可正常扫描、加载内置速查卡并导出 Markdown
    const expectedAllProjects = {
      en: "All Projects",
      fr: "Tous les projets",
      de: "Alle Projekte",
      es: "Todos los proyectos",
      pt: "Todos os projetos",
      ja: "すべてのプロジェクト",
      ko: "전체 프로젝트",
      "zh-CN": "全部项目",
      "zh-TW": "全部專案",
    };
    for (const code of SUPPORTED_LANGS) {
      const p = scanSkillHub({ paths: { homeDir: home, dataDir }, lang: code });
      assert.equal(p.lang, code);
      assert.equal(p.projects[0].name, expectedAllProjects[code]);
      const guide = getBuiltinGuide("egm", code);
      assert.ok(guide && guide.summary.length > 10, `egm guide missing for ${code}`);
      const exported = formatGuideMarkdown(p, "egm");
      assert.ok(exported.includes("Elephant-Goldfish Model (EGM)"));
    }
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("多语言归一化、按语言隔离的摘要缓存与个人备忘 CRUD", () => {
  assert.equal(normalizeLang("zh"), "zh-CN");
  assert.equal(normalizeLang("zh_Hans"), "zh-CN");
  assert.equal(normalizeLang("zh-HK"), "zh-TW");
  assert.equal(normalizeLang("pt-BR"), "pt");
  assert.equal(normalizeLang("unknown-xx"), "en");

  const dataDir = mkdtempSync(join(tmpdir(), "skillhub-cache-test-"));
  try {
    const savedZh = saveSummaryCacheEntry(
      "my-skill",
      {
        lang: "zh",
        name: "我的测试技能",
        category: "workspace_ops",
        summary: "精简中文摘要",
        quickCmd: "运行测试技能",
        sourceMtimeMs: 1700000000000,
        sourceSize: 512,
      },
      dataDir
    );
    const savedJa = saveSummaryCacheEntry(
      "my-skill",
      {
        lang: "ja",
        name: "テストスキル",
        category: "workspace_ops",
        summary: "日本語サマリー",
        quickCmd: "テストを実行",
        sourceMtimeMs: 1700000000000,
        sourceSize: 512,
      },
      dataDir
    );

    assert.equal(savedZh.lang, "zh-CN");
    assert.equal(savedJa.lang, "ja");
    const loadedCache = loadSummariesCache(dataDir);
    assert.equal(getSummaryCacheEntry(loadedCache, "my-skill", "zh-CN")?.summary, "精简中文摘要");
    assert.equal(getSummaryCacheEntry(loadedCache, "my-skill", "ja")?.summary, "日本語サマリー");
    assert.equal(getSummaryCacheEntry(loadedCache, "my-skill", "fr"), undefined);

    assert.equal(isSummaryCacheValid(savedZh, 1700000000000, 512), true);
    assert.equal(isSummaryCacheValid(savedZh, 1700000000999, 512), false);
    assert.equal(isSummaryCacheValid(savedZh, 1700000000000, 513), false);

    saveAssetNote("my-skill", "测试备注内容", dataDir);
    assert.equal(loadUserData(dataDir).notes["my-skill"].note, "测试备注内容");
    saveAssetNote("my-skill", "   ", dataDir);
    assert.equal(loadUserData(dataDir).notes["my-skill"], undefined);
  } finally {
    rmSync(dataDir, { recursive: true, force: true });
  }
});
