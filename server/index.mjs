import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import {
  resolveSkillHubDataDir,
  saveAssetNote,
  saveSummaryCacheEntry,
  saveUserLang,
} from "../shared/cache.mjs";
import { LANG_INPUT_ENUM, normalizeLang } from "../shared/i18n.mjs";
import { normalizeFsPath } from "../shared/sanitize.mjs";
import {
  formatGuideMarkdown,
  formatSkillHubSummaryText,
  scanSkillHub,
} from "../shared/scanner.mjs";

const REPO_ROOT = resolve(import.meta.dirname || ".", "..");
const APP_URI = "ui://skillhub/board.html";

function readAppHtml() {
  const customHtml = process.env.SKILLHUB_APP_HTML;
  const htmlPath = customHtml ? resolve(customHtml) : join(REPO_ROOT, "ui", "app.html");
  if (existsSync(htmlPath)) {
    return readFileSync(htmlPath, "utf8");
  }
  // @ts-ignore 编译期注入的单文件内联 HTML
  if (typeof __EMBEDDED_APP_HTML__ === "string" && __EMBEDDED_APP_HTML__.length > 0) {
    // @ts-ignore
    return __EMBEDDED_APP_HTML__;
  }
  throw new Error(`UI bundle not found at ${htmlPath}. Run "npm run build" first.`);
}

function buildAllowedPathsSet(payload) {
  const allowed = new Set();
  for (const a of payload.assets || []) {
    if (a.localPath) allowed.add(normalizeFsPath(a.localPath));
  }
  for (const p of payload.projects || []) {
    if (p.root) allowed.add(normalizeFsPath(p.root));
  }
  return allowed;
}

function openDirectoryInOs(targetPath) {
  let dir = targetPath;
  try {
    const st = statSync(targetPath);
    if (st.isFile()) {
      dir = resolve(targetPath, "..");
    }
  } catch {
    return false;
  }

  if (process.platform === "win32") {
    const child = spawn("explorer.exe", [dir], { detached: true, stdio: "ignore" });
    child.unref();
    return true;
  }
  if (process.platform === "darwin") {
    const child = spawn("open", [dir], { detached: true, stdio: "ignore" });
    child.unref();
    return true;
  }
  const child = spawn("xdg-open", [dir], { detached: true, stdio: "ignore" });
  child.unref();
  return true;
}

const server = new McpServer({
  name: "skillhub",
  version: "1.0.0",
});

server.registerResource(
  "skillhub-board",
  APP_URI,
  {
    description: "SkillHub unified local inventory and cheat-sheet dashboard",
    mimeType: "text/html;profile=mcp-app",
    _meta: {
      ui: { prefersBorder: false },
    },
  },
  async () => ({
    contents: [
      {
        uri: APP_URI,
        mimeType: "text/html;profile=mcp-app",
        text: readAppHtml(),
        _meta: {
          ui: {
            prefersBorder: false,
            csp: {
              resourceDomains: [],
              connectDomains: [],
              frameDomains: [],
              baseUriDomains: [],
            },
          },
        },
      },
    ],
  })
);

server.registerTool(
  "open_skillhub",
  {
    title: "SkillHub Inventory Board",
    description:
      "Open the unified SkillHub dashboard to inspect plugins, skills, quick prompts, project usage, and cross-client sync gaps across Antigravity, Codex, and Claude.",
    inputSchema: {
      project: z.string().optional().describe("Filter by project name"),
      category: z
        .enum(["all", "design_review", "workspace_ops", "media_content", "ui_debug"])
        .optional()
        .describe("Filter by capability category"),
      client: z
        .enum(["all", "antigravity", "codex", "claude", "shared"])
        .optional()
        .describe("Filter by client environment"),
      query: z.string().optional().describe("Search query"),
      lang: z
        .enum(LANG_INPUT_ENUM)
        .optional()
        .describe("UI language: en, fr, de, es, pt, ja, ko, zh-CN, zh-TW (defaults to en; zh maps to zh-CN)"),
    },
    _meta: {
      ui: { resourceUri: APP_URI },
      "com.google.antigravity/ui": {
        entrypoints: [
          { type: "aux_pane", title: "SkillHub" },
          { type: "global", title: "SkillHub" },
        ],
      },
      "openai/outputTemplate": APP_URI,
      "openai/widgetAccessible": true,
    },
  },
  async (args = {}) => {
    const payload = scanSkillHub({ lang: args?.lang });
    return {
      content: [{ type: "text", text: formatSkillHubSummaryText(payload) }],
      structuredContent: {
        ...payload,
        initialFilter: {
          project: args?.project || "",
          category: args?.category || "all",
          client: args?.client || "all",
          query: args?.query || "",
        },
      },
    };
  }
);

server.registerTool(
  "refresh_skillhub",
  {
    title: "Refresh SkillHub Index",
    description: "Re-scan local Antigravity, Codex, Claude, and project directories.",
    inputSchema: {
      forceRefresh: z.boolean().optional().describe("Bypass session index cache and rescan logs"),
      lang: z
        .enum(LANG_INPUT_ENUM)
        .optional()
        .describe("Preferred language: en, fr, de, es, pt, ja, ko, zh-CN, zh-TW (zh maps to zh-CN)"),
      persistLang: z.boolean().optional().describe("Persist language preference to user-data.json"),
    },
    _meta: {
      ui: {
        resourceUri: APP_URI,
        visibility: ["app"],
      },
    },
  },
  async (args = {}) => {
    if (args?.persistLang && args?.lang) {
      saveUserLang(args.lang);
    }
    const payload = scanSkillHub({
      forceRefresh: Boolean(args?.forceRefresh),
      lang: args?.lang,
    });
    return {
      content: [{ type: "text", text: formatSkillHubSummaryText(payload) }],
      structuredContent: payload,
    };
  }
);

server.registerTool(
  "save_asset_note",
  {
    title: "Save Personal Note",
    description: "Persist personal usage notes for an asset to ~/.skillhub/user-data.json.",
    inputSchema: {
      assetId: z.string().min(1).describe("Canonical asset ID"),
      note: z.string().describe("Personal note content"),
    },
    _meta: {
      ui: {
        resourceUri: APP_URI,
        visibility: ["app"],
      },
    },
  },
  async (args) => {
    const saved = saveAssetNote(args.assetId, args.note);
    return {
      content: [{ type: "text", text: `Saved note for ${saved.assetId}` }],
      structuredContent: saved,
    };
  }
);

server.registerTool(
  "open_local_path",
  {
    title: "Reveal Local Folder",
    description: "Open an indexed local plugin, skill, or project directory in the OS file explorer.",
    inputSchema: {
      path: z.string().min(1).describe("Indexed local file or directory path"),
    },
    _meta: {
      ui: {
        resourceUri: APP_URI,
        visibility: ["app"],
      },
    },
  },
  async (args) => {
    const payload = scanSkillHub();
    const allowed = buildAllowedPathsSet(payload);
    const norm = normalizeFsPath(args.path);
    if (!norm || !allowed.has(norm) || !existsSync(args.path)) {
      return {
        isError: true,
        content: [{ type: "text", text: "Target path is not in the indexed allowlist or does not exist." }],
        structuredContent: { opened: false, reason: "path_not_allowed" },
      };
    }
    const ok = openDirectoryInOs(args.path);
    return {
      content: [{ type: "text", text: ok ? "Opened folder in file explorer" : "Failed to open folder" }],
      structuredContent: { opened: ok, path: args.path },
    };
  }
);

server.registerTool(
  "list_pending_summaries",
  {
    title: "List Assets Needing Structured Guides",
    description:
      "Return plugins and skills that are still using fallback summaries so the assistant can distill clean cheat-sheet guides.",
    inputSchema: {
      limit: z.number().int().min(1).max(50).optional().describe("Max items to return (default 15)"),
      lang: z
        .enum(LANG_INPUT_ENUM)
        .optional()
        .describe("Target language: en, fr, de, es, pt, ja, ko, zh-CN, zh-TW (default en)"),
    },
    _meta: {
      ui: { visibility: ["model"] },
    },
  },
  async (args = {}) => {
    const payload = scanSkillHub({ lang: args?.lang });
    const limit = args?.limit || 15;
    const pendingSet = new Set(payload.pendingSummaryIds || []);
    const pending = payload.assets
      .filter((a) => pendingSet.has(a.id))
      .slice(0, limit)
      .map((a) => ({
        id: a.id,
        name: a.name,
        kind: a.kind,
        category: a.category,
        summary: a.summary,
        localPath: a.localPath,
        sourceMtimeMs: a.sourceMtimeMs,
        sourceSize: a.sourceSize,
        skillGroups: a.skillGroups,
      }));
    return {
      content: [
        {
          type: "text",
          text: pending.length
            ? `${payload.pendingSummaryIds.length} items are using fallback summaries (showing ${pending.length}).`
            : "All primary plugins and skills already have structured cheat-sheet guides.",
        },
      ],
      structuredContent: {
        totalPending: payload.pendingSummaryIds.length,
        items: pending,
      },
    };
  }
);

server.registerTool(
  "save_skillhub_summary",
  {
    title: "Save Structured Cheat-Sheet Summary",
    description:
      "Persist a distilled structured cheat-sheet guide into ~/.skillhub/summaries-cache.json with mtime/size validation.",
    inputSchema: {
      assetId: z.string().min(1).describe("Asset ID"),
      lang: z
        .enum(LANG_INPUT_ENUM)
        .optional()
        .describe("Language of this summary: en, fr, de, es, pt, ja, ko, zh-CN, zh-TW (default en)"),
      name: z.string().min(1).describe("Display name"),
      category: z
        .enum(["design_review", "workspace_ops", "media_content", "ui_debug"])
        .describe("Target category"),
      summary: z.string().min(1).describe("Concise one-sentence summary"),
      quickCmd: z.string().min(1).describe("Primary quick prompt"),
      principleTitle: z.string().optional().describe("Core principle heading"),
      principleSummary: z.string().optional().describe("Core workflow or design summary"),
      skillGroups: z
        .array(
          z.object({
            title: z.string(),
            items: z.array(
              z.object({
                title: z.string(),
                code: z.string(),
                cmd: z.string(),
                desc: z.string(),
              })
            ),
          })
        )
        .optional(),
      tips: z.array(z.string()).optional(),
      sourceMtimeMs: z.number().optional(),
      sourceSize: z.number().optional(),
      manualOverride: z.boolean().optional(),
    },
    _meta: {
      ui: {
        resourceUri: APP_URI,
        visibility: ["model", "app"],
      },
    },
  },
  async (args) => {
    const { assetId, ...entry } = args;
    const saved = saveSummaryCacheEntry(assetId, {
      ...entry,
      lang: normalizeLang(entry.lang, "en"),
      manualOverride: entry.manualOverride ?? !entry.sourceMtimeMs,
    });
    return {
      content: [{ type: "text", text: `Saved structured summary for ${assetId} (${saved.lang})` }],
      structuredContent: saved,
    };
  }
);

server.registerTool(
  "export_skillhub_guide",
  {
    title: "Export Markdown Cheat Sheet",
    description: "Export a Markdown cheat sheet for the selected asset or all non-built-in assets.",
    inputSchema: {
      assetId: z.string().optional().describe("Optional asset ID; omit to export all"),
      lang: z
        .enum(LANG_INPUT_ENUM)
        .optional()
        .describe("Output language: en, fr, de, es, pt, ja, ko, zh-CN, zh-TW (default en)"),
      writeFile: z.boolean().optional().describe("Write output to ~/.skillhub/latest-guide.md"),
    },
    _meta: {
      ui: {
        resourceUri: APP_URI,
        visibility: ["app", "model"],
      },
    },
  },
  async (args = {}) => {
    const payload = scanSkillHub({ lang: args?.lang });
    const markdown = formatGuideMarkdown(payload, args?.assetId || "");
    let savedPath = "";
    let savedUri = "";
    if (args?.writeFile) {
      const dataDir = resolveSkillHubDataDir();
      mkdirSync(dataDir, { recursive: true });
      savedPath = join(dataDir, "latest-guide.md");
      writeFileSync(savedPath, markdown, "utf8");
      savedUri = pathToFileURL(savedPath).href;
    }
    return {
      content: [{ type: "text", text: markdown }],
      structuredContent: { markdown, savedPath, savedUri },
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
