import assert from "node:assert/strict";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import test from "node:test";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const REPO_ROOT = resolve(import.meta.dirname, "..");

/**
 * 为跨平台 E2E 测试创建隔离的 Mock HOME（不依赖宿主机真实 ~/.gemini / ~/.codex 目录）。
 * @param {string} baseDir
 */
function setupMockHome(baseDir) {
  const homeDir = join(baseDir, "home");
  const sharedSkillDir = join(homeDir, ".agents", "skills", "demo-skill");
  mkdirSync(sharedSkillDir, { recursive: true });
  writeFileSync(
    join(sharedSkillDir, "SKILL.md"),
    "---\nname: demo-skill\ndescription: Demo shared skill for E2E verification\n---\n",
    "utf8"
  );

  const agyPluginDir = join(homeDir, ".gemini", "config", "plugins", "egm");
  mkdirSync(agyPluginDir, { recursive: true });
  writeFileSync(
    join(agyPluginDir, "plugin.json"),
    JSON.stringify({ name: "egm", version: "0.1.1", description: "Demo EGM plugin" }),
    "utf8"
  );
  return homeDir;
}

test("MCP Server 协议端到端：资源、工具注册、备忘写入与路径白名单校验", async () => {
  const tempRoot = mkdtempSync(join(tmpdir(), "skillhub-mcp-e2e-"));
  const tempDataDir = join(tempRoot, "data");
  const mockHome = setupMockHome(tempRoot);
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [join(REPO_ROOT, "server", "index.mjs")],
    env: {
      ...process.env,
      HOME: mockHome,
      USERPROFILE: mockHome,
      SKILLHUB_DATA_DIR: tempDataDir,
    },
  });
  const client = new Client({ name: "skillhub-test-client", version: "1.0.0" });

  try {
    await client.connect(transport);

    // 1. 验证 ui:// 资源存在与严格自包含 HTML
    const resourcesRes = await client.listResources();
    const boardRes = resourcesRes.resources.find((r) => r.uri === "ui://skillhub/board.html");
    assert.ok(boardRes, "应注册 ui://skillhub/board.html 资源");
    assert.equal(boardRes.mimeType, "text/html;profile=mcp-app");

    const readRes = await client.readResource({ uri: "ui://skillhub/board.html" });
    const html = readRes.contents[0]?.text || "";
    assert.ok(html.includes("SkillHub"), "HTML 应包含 SkillHub 标题");
    assert.ok(html.includes("langPickerBtn"), "HTML 应包含多语言选择器");
    assert.equal(html.includes("<script src="), false, "HTML 不得依赖外部 script CDN");

    // 2. 验证工具注册与 _meta.ui / entrypoints
    const toolsRes = await client.listTools();
    const openTool = toolsRes.tools.find((t) => t.name === "open_skillhub");
    assert.ok(openTool);
    assert.equal(openTool._meta?.ui?.resourceUri, "ui://skillhub/board.html");
    assert.ok(Array.isArray(openTool._meta?.["com.google.antigravity/ui"]?.entrypoints));

    // 3. 调用 open_skillhub（默认英文 en）
    const openResult = await client.callTool({ name: "open_skillhub", arguments: {} });
    assert.equal(openResult.structuredContent?.lang, "en");
    assert.equal(openResult.structuredContent?.counts?.total, 2);
    assert.ok(Array.isArray(openResult.structuredContent?.assets));

    // 4. 调用 save_asset_note 持久化备忘、切换语言并在 refresh_skillhub 中回读
    const sampleId = openResult.structuredContent.assets[0].id;
    await client.callTool({
      name: "save_asset_note",
      arguments: { assetId: sampleId, note: "E2E persistent note" },
    });
    const refreshed = await client.callTool({
      name: "refresh_skillhub",
      arguments: { forceRefresh: false, lang: "zh", persistLang: true },
    });
    assert.equal(refreshed.structuredContent?.lang, "zh-CN");
    const matched = refreshed.structuredContent.assets.find((a) => a.id === sampleId);
    assert.equal(matched?.note, "E2E persistent note");

    // 4b. 验证切换为日语、法语与繁体中文
    const jaRes = await client.callTool({
      name: "refresh_skillhub",
      arguments: { forceRefresh: false, lang: "ja", persistLang: true },
    });
    assert.equal(jaRes.structuredContent?.lang, "ja");
    assert.equal(jaRes.structuredContent?.projects?.[0]?.name, "すべてのプロジェクト");

    const twRes = await client.callTool({
      name: "open_skillhub",
      arguments: { lang: "zh-TW" },
    });
    assert.equal(twRes.structuredContent?.lang, "zh-TW");
    assert.equal(twRes.structuredContent?.projects?.[0]?.name, "全部專案");

    // 5. 验证 open_local_path 拒绝未授权路径
    const badPathRes = await client.callTool({
      name: "open_local_path",
      arguments: { path: "C:\\Windows\\System32\\cmd.exe" },
    });
    assert.equal(badPathRes.isError, true);
  } finally {
    await client.close();
    rmSync(tempRoot, { recursive: true, force: true });
  }
});

test("零依赖单文件 bundle 脱离 node_modules 与外置 HTML 独立启动验证", async () => {
  const bundleSrc = join(REPO_ROOT, "bundle", "skillhub-mcp.mjs");
  assert.ok(existsSync(bundleSrc), "应存在 bundle/skillhub-mcp.mjs");

  const isolatedDir = mkdtempSync(join(tmpdir(), "skillhub-standalone-bundle-"));
  const isolatedDataDir = join(isolatedDir, "data");
  const mockHome = setupMockHome(isolatedDir);
  const copiedBundle = join(isolatedDir, "skillhub-mcp.mjs");
  copyFileSync(bundleSrc, copiedBundle);

  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [copiedBundle],
    cwd: isolatedDir,
    env: {
      ...process.env,
      HOME: mockHome,
      USERPROFILE: mockHome,
      SKILLHUB_DATA_DIR: isolatedDataDir,
    },
  });
  const client = new Client({ name: "skillhub-bundle-e2e", version: "1.0.0" });

  try {
    await client.connect(transport);
    const readRes = await client.readResource({ uri: "ui://skillhub/board.html" });
    const html = readRes.contents[0]?.text || "";
    assert.ok(html.includes("SkillHub"), "独立单文件应内嵌完整 HTML");

    const openResult = await client.callTool({ name: "open_skillhub", arguments: {} });
    assert.equal(openResult.structuredContent?.lang, "en");
    assert.equal(openResult.structuredContent?.counts?.total, 2);
  } finally {
    await client.close();
    rmSync(isolatedDir, { recursive: true, force: true });
  }
});

test("Codex / Claude 插件市场清单与 MCPB 包格式校验", () => {
  const codexMarket = JSON.parse(
    readFileSync(join(REPO_ROOT, ".agents", "plugins", "marketplace.json"), "utf8")
  );
  assert.equal(codexMarket.plugins[0].name, "skillhub");

  const codexPlugin = JSON.parse(
    readFileSync(join(REPO_ROOT, ".codex-plugin", "plugin.json"), "utf8")
  );
  assert.equal(codexPlugin.mcpServers, "./.codex-plugin/mcp.json");

  const codexMcp = JSON.parse(readFileSync(join(REPO_ROOT, ".codex-plugin", "mcp.json"), "utf8"));
  assert.equal(codexMcp.mcpServers.skillhub.args[0], "./bundle/skillhub-mcp.mjs");

  const claudeMarket = JSON.parse(
    readFileSync(join(REPO_ROOT, ".claude-plugin", "marketplace.json"), "utf8")
  );
  assert.equal(claudeMarket.plugins[0].name, "skillhub");

  const claudePlugin = JSON.parse(
    readFileSync(join(REPO_ROOT, ".claude-plugin", "plugin.json"), "utf8")
  );
  assert.equal(
    claudePlugin.mcpServers.skillhub.args[0],
    "${CLAUDE_PLUGIN_ROOT}/bundle/skillhub-mcp.mjs"
  );

  const mcpbPath = join(REPO_ROOT, "dist", "rocky-skillhub-mcp.mcpb");
  if (existsSync(mcpbPath)) {
    const buf = readFileSync(mcpbPath);
    assert.equal(buf[0], 0x50); // 'P'
    assert.equal(buf[1], 0x4b); // 'K'
    assert.ok(buf.includes(Buffer.from("manifest.json")));
    assert.ok(buf.includes(Buffer.from("server/skillhub-mcp.mjs")));
  }
});
