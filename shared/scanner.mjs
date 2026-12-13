import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { basename, join } from "node:path";
import {
  getBuiltinGuide,
  getNavCategories,
  getNavClients,
  inferCategory,
} from "./builtin-guides.mjs";

let DatabaseSync = null;
try {
  const sqliteMod = await import("node:sqlite");
  DatabaseSync = sqliteMod.DatabaseSync || null;
} catch {
  DatabaseSync = null;
}
import {
  isSummaryCacheValid,
  loadSessionScanCache,
  loadSummariesCache,
  loadUserData,
  resolveSkillHubDataDir,
  saveSessionScanCache,
} from "./cache.mjs";
import { parseSkillMarkdown, parseTomlMinimal } from "./parsers.mjs";
import {
  displayFsPath,
  isSafeHttpUrl,
  normalizeFsPath,
  pickSafeConfigFields,
  redactSensitiveText,
} from "./sanitize.mjs";

const IGNORED_WORKSPACE_SEGMENTS = [
  "/.agentplatform-isolated/",
  "/.agent-autoloop/try/",
  "/.devloop/",
  "/appdata/local/temp/",
  "/node_modules/",
];

const BUILTIN_IGNORE_NOISE = new Set([".system"]);

/**
 * 规范化合并标识，将不同客户端中指向同一能力的名称归一化。
 * @param {string} rawId
 * @returns {string}
 */
export function canonicalAssetId(rawId) {
  let id = String(rawId ?? "")
    .trim()
    .toLowerCase();
  // 去掉插件市场后缀（如 frontend-design@claude-plugins-official -> frontend-design）
  if (id.includes("@")) {
    id = id.split("@")[0];
  }
  const aliases = {
    "chrome-devtools-plugin": "chrome-devtools",
    "modern-web-guidance-plugin": "modern-web-guidance",
    "elephant-goldfish-model": "egm",
    "antigravity_guide": "antigravity-guide",
  };
  return aliases[id] || id;
}

function safeReadText(filePath, maxBytes = 512 * 1024) {
  try {
    if (!existsSync(filePath)) return "";
    const st = statSync(filePath);
    if (!st.isFile()) return "";
    if (st.size <= maxBytes) {
      return readFileSync(filePath, "utf8");
    }
    return readFileSync(filePath, "utf8").slice(0, maxBytes);
  } catch {
    return "";
  }
}

function safeReadJson(filePath) {
  const txt = safeReadText(filePath);
  if (!txt) return null;
  try {
    return JSON.parse(txt.replace(/^\uFEFF/, ""));
  } catch {
    return null;
  }
}

function safeReadDir(dirPath) {
  try {
    if (!existsSync(dirPath)) return [];
    return readdirSync(dirPath, { withFileTypes: true }).map((ent) => {
      let isDir = ent.isDirectory();
      let isFile = ent.isFile();
      if (ent.isSymbolicLink()) {
        const st = safeStat(join(dirPath, ent.name));
        if (st) {
          isDir = st.isDirectory();
          isFile = st.isFile();
        }
      }
      return {
        name: ent.name,
        isDirectory: () => isDir,
        isFile: () => isFile,
      };
    });
  } catch {
    return [];
  }
}

function safeStat(filePath) {
  try {
    return statSync(filePath);
  } catch {
    return null;
  }
}

function isIgnoredWorkspacePath(normPath) {
  if (!normPath) return true;
  const wrapped = `/${normPath.toLowerCase()}/`;
  return IGNORED_WORKSPACE_SEGMENTS.some((seg) => wrapped.includes(seg));
}

function parseRepoUrl(rawRepo) {
  if (!rawRepo) return "";
  if (typeof rawRepo === "string") return isSafeHttpUrl(rawRepo);
  if (typeof rawRepo === "object" && rawRepo.url) return isSafeHttpUrl(rawRepo.url);
  return "";
}

/**
 * 扫描单个技能目录（包含 SKILL.md）。
 */
function readSkillDirInfo(skillDir, fallbackName) {
  const skillMdPath = join(skillDir, "SKILL.md");
  const st = safeStat(skillMdPath);
  if (!st || !st.isFile()) return null;
  const raw = safeReadText(skillMdPath);
  const parsed = parseSkillMarkdown(raw, fallbackName);
  return {
    id: parsed.name || fallbackName,
    title: parsed.title || parsed.name || fallbackName,
    description: parsed.description,
    repoUrl: parsed.repoUrl,
    commands: parsed.commands,
    sections: parsed.sections,
    tips: parsed.tips,
    sourcePath: skillMdPath,
    mtimeMs: st.mtimeMs,
    size: st.size,
  };
}

/**
 * 扫描单个插件目录下的 sub-skills、agents 与 tool 入口。
 */
function readPluginDirInfo(pluginDir, fallbackName) {
  const candidates = [
    join(pluginDir, "plugin.json"),
    join(pluginDir, ".codex-plugin", "plugin.json"),
    join(pluginDir, ".claude-plugin", "plugin.json"),
  ];
  let manifestPath = "";
  let manifest = null;
  for (const cand of candidates) {
    if (existsSync(cand)) {
      manifestPath = cand;
      manifest = safeReadJson(cand);
      break;
    }
  }

  const readmePath = join(pluginDir, "README.md");
  const readmeRaw = safeReadText(readmePath);
  const readmeParsed = readmeRaw ? parseSkillMarkdown(readmeRaw, fallbackName) : null;

  const skillsDir = join(pluginDir, "skills");
  const subSkills = [];
  for (const ent of safeReadDir(skillsDir)) {
    if (!ent.isDirectory()) continue;
    const info = readSkillDirInfo(join(skillsDir, ent.name), ent.name);
    if (info) subSkills.push(info);
  }

  const agentsDir = join(pluginDir, "agents");
  const agents = [];
  for (const ent of safeReadDir(agentsDir)) {
    if (!ent.isFile() || !ent.name.endsWith(".md")) continue;
    const raw = safeReadText(join(agentsDir, ent.name));
    const parsed = parseSkillMarkdown(raw, ent.name.replace(/\.md$/i, ""));
    agents.push({
      id: parsed.name || ent.name.replace(/\.md$/i, ""),
      description: parsed.description,
    });
  }

  const mcpConfig = safeReadJson(join(pluginDir, "mcp_config.json"));
  const safeMcpNames = mcpConfig?.mcpServers ? Object.keys(mcpConfig.mcpServers) : [];

  const mainPath = manifestPath || (subSkills[0]?.sourcePath ?? readmePath);
  const st = mainPath ? safeStat(mainPath) : null;

  const rawPrompts = Array.isArray(manifest?.suggestedPrompts)
    ? manifest.suggestedPrompts
    : Array.isArray(manifest?.extensions?.["com.openai"]?.interface?.defaultPrompt)
      ? manifest.extensions["com.openai"].interface.defaultPrompt
      : [];

  return {
    name: String(manifest?.name || fallbackName || "").trim(),
    displayName: String(
      manifest?.displayName ||
        manifest?.extensions?.["com.openai"]?.interface?.displayName ||
        manifest?.name ||
        fallbackName
    ).trim(),
    version: String(manifest?.version || "").trim(),
    description: redactSensitiveText(
      String(manifest?.description || readmeParsed?.description || subSkills[0]?.description || "").trim()
    ),
    repoUrl:
      parseRepoUrl(manifest?.repository) ||
      isSafeHttpUrl(manifest?.homepage) ||
      readmeParsed?.repoUrl ||
      "",
    suggestedPrompts: rawPrompts.map((p) => redactSensitiveText(String(p))).filter(Boolean),
    subSkills,
    agents,
    mcpServerNames: safeMcpNames,
    sourcePath: mainPath || pluginDir,
    mtimeMs: st?.mtimeMs || 0,
    size: st?.size || 0,
  };
}

/**
 * 解析全部数据源路径配置（允许测试注入 mock 目录）。
 */
export function resolveScanPaths(customPaths = {}) {
  const home = customPaths.homeDir || homedir();
  return {
    homeDir: home,
    dataDir: resolveSkillHubDataDir(customPaths.dataDir),
    agyConfigJson: customPaths.agyConfigJson || join(home, ".gemini", "config", "config.json"),
    agyPluginsDir: customPaths.agyPluginsDir || join(home, ".gemini", "config", "plugins"),
    agySkillsDir: customPaths.agySkillsDir || join(home, ".gemini", "config", "skills"),
    agyBuiltinSkillsDir:
      customPaths.agyBuiltinSkillsDir || join(home, ".gemini", "antigravity", "builtin", "skills"),
    agyBrainDir: customPaths.agyBrainDir || join(home, ".gemini", "antigravity", "brain"),
    agyConvDb:
      customPaths.agyConvDb || join(home, ".gemini", "antigravity", "conversation_summaries.db"),
    sharedSkillsDir: customPaths.sharedSkillsDir || join(home, ".agents", "skills"),
    codexConfigToml: customPaths.codexConfigToml || join(home, ".codex", "config.toml"),
    codexPluginsDir: customPaths.codexPluginsDir || join(home, ".codex", "plugins"),
    codexSkillsDir: customPaths.codexSkillsDir || join(home, ".codex", "skills"),
    codexSessionsDir: customPaths.codexSessionsDir || join(home, ".codex", "sessions"),
    claudeSettingsJson: customPaths.claudeSettingsJson || join(home, ".claude", "settings.json"),
    claudeInstalledJson:
      customPaths.claudeInstalledJson || join(home, ".claude", "plugins", "installed_plugins.json"),
    claudePluginsCacheDir:
      customPaths.claudePluginsCacheDir || join(home, ".claude", "plugins", "cache"),
    claudeSkillsDir: customPaths.claudeSkillsDir || join(home, ".claude", "skills"),
    devloopProjectsJson:
      customPaths.devloopProjectsJson || join(home, ".agent-autoloop", "devloop", "projects.json"),
  };
}

/**
 * 收集已知本地项目列表，并探测项目级私有配置（.agents/skills、.agents/rules、AGENTS.md 等）。
 */
function discoverProjects(paths, codexToml) {
  const map = new Map(); // normPath -> projectObj

  const registerProject = (rawRoot, rawName, sourceTag) => {
    const disp = displayFsPath(rawRoot);
    const norm = normalizeFsPath(rawRoot);
    if (!norm) return;
    if (sourceTag === "antigravity" && isIgnoredWorkspacePath(norm)) return;
    if (!existsSync(disp)) return;
    const existing = map.get(norm);
    const name = String(rawName || basename(disp) || disp).trim();
    if (!existing) {
      map.set(norm, {
        id: name,
        name,
        root: disp,
        normPath: norm,
        sources: new Set([sourceTag]),
        staticAssets: [],
        sessionCount: 0,
        lastActive: "",
      });
    } else {
      existing.sources.add(sourceTag);
    }
  };

  // 1. devloop/projects.json
  const devloop = safeReadJson(paths.devloopProjectsJson);
  if (devloop?.projects && typeof devloop.projects === "object") {
    for (const [key, info] of Object.entries(devloop.projects)) {
      if (info && typeof info === "object" && info.root) {
        registerProject(info.root, info.name || key, "devloop");
      }
    }
  }

  // 2. Codex config.toml [projects.*]
  if (codexToml?.projects && typeof codexToml.projects === "object") {
    for (const projRoot of Object.keys(codexToml.projects)) {
      registerProject(projRoot, basename(displayFsPath(projRoot)), "codex");
    }
  }

  // 3. Antigravity conversation_summaries.db
  const convWorkspaceMap = new Map(); // conversationId -> { normPath, title, lastModified }
  if (DatabaseSync && existsSync(paths.agyConvDb)) {
    let db = null;
    try {
      db = new DatabaseSync(paths.agyConvDb, { readOnly: true });
      const rows = db
        .prepare(
          `SELECT conversation_id, title, workspace_uris, last_modified_time
           FROM conversation_summaries
           WHERE (parent_conversation_id = '' OR parent_conversation_id IS NULL)
             AND (killed = 0 OR killed IS NULL)
           ORDER BY last_modified_time DESC
           LIMIT 300`
        )
        .all();
      for (const r of rows) {
        let uris = [];
        try {
          const p = JSON.parse(String(r.workspace_uris || "[]"));
          if (Array.isArray(p)) uris = p;
        } catch {
          uris = [];
        }
        const firstUri = uris[0];
        if (firstUri) {
          const norm = normalizeFsPath(firstUri);
          const disp = displayFsPath(firstUri);
          if (norm && !isIgnoredWorkspacePath(norm) && existsSync(disp)) {
            registerProject(disp, basename(disp), "antigravity");
            const proj = map.get(norm);
            if (proj) {
              proj.sessionCount += 1;
              const lm = String(r.last_modified_time || "");
              if (lm > proj.lastActive) proj.lastActive = lm;
            }
          }
          convWorkspaceMap.set(String(r.conversation_id), {
            normPath: norm,
            title: String(r.title || "").trim(),
            lastModified: String(r.last_modified_time || "").slice(0, 10),
          });
        }
      }
    } catch {
      // sqlite 不可读时优雅跳过
    } finally {
      try {
        db?.close();
      } catch {
        // ignore
      }
    }
  }

  // 去重友好 ID（若同名冲突加父级标识）
  const usedIds = new Map();
  const projectList = Array.from(map.values());
  for (const p of projectList) {
    let candidate = p.name;
    if (usedIds.has(candidate)) {
      const parent = basename(displayFsPath(join(p.root, "..")));
      candidate = parent ? `${p.name} (${parent})` : p.root;
    }
    usedIds.set(candidate, true);
    p.id = candidate;

    // 探测项目级私有配置：.agents/skills, .agents/rules, AGENTS.md
    const projSkillsDir = join(p.root, ".agents", "skills");
    for (const ent of safeReadDir(projSkillsDir)) {
      if (!ent.isDirectory()) continue;
      if (existsSync(join(projSkillsDir, ent.name, "SKILL.md"))) {
        p.staticAssets.push({
          canonicalId: canonicalAssetId(ent.name),
          source: "Project Skill",
          sourceZh: "项目私有技能",
          detail: `Configured project skill under .agents/skills/${ent.name}`,
          detailZh: `在 .agents/skills/${ent.name} 配置了项目专属技能`,
        });
      }
    }

    const agentsMd = safeReadText(join(p.root, "AGENTS.md"), 64 * 1024);
    if (agentsMd) {
      const egmMatch = agentsMd.match(/EGM\s+artifact\s+directory\s*:\s*([^\r\n]+)/i);
      if (egmMatch) {
        p.staticAssets.push({
          canonicalId: "egm",
          source: "AGENTS.md",
          sourceZh: "AGENTS.md",
          detail: `Configured EGM artifact directory in AGENTS.md: ${egmMatch[1].trim()}`,
          detailZh: `已在 AGENTS.md 配置文档输出目录：${egmMatch[1].trim()}`,
        });
      }
    }

    const claudeMd = safeReadText(join(p.root, "CLAUDE.md"), 64 * 1024);
    if (claudeMd && /frontend-design/i.test(claudeMd)) {
      p.staticAssets.push({
        canonicalId: "frontend-design",
        source: "CLAUDE.md",
        sourceZh: "CLAUDE.md",
        detail: "Referenced frontend design conventions in CLAUDE.md",
        detailZh: "在 CLAUDE.md 中引用了界面设计约定",
      });
    }
  }

  return { projectList, projectByNorm: map, convWorkspaceMap };
}

/**
 * 收集近期文件列表用于历史会话扫描。
 */
function listRecentFiles(baseDir, filterFn, limit = 160) {
  const found = [];
  if (!existsSync(baseDir)) return found;

  const walk = (dir, depth = 0) => {
    if (depth > 4) return;
    for (const ent of safeReadDir(dir)) {
      const full = join(dir, ent.name);
      if (ent.isDirectory()) {
        walk(full, depth + 1);
      } else if (ent.isFile() && filterFn(full, ent.name)) {
        const st = safeStat(full);
        if (st) found.push({ path: full, mtimeMs: st.mtimeMs, size: st.size });
      }
    }
  };

  walk(baseDir);
  found.sort((a, b) => b.mtimeMs - a.mtimeMs);
  return found.slice(0, limit);
}

/**
 * 在已有资产关键词字典中匹配文本内真实触发或调用过的技能/插件（过滤泛用英文单词误命中）。
 */
function scanTranscriptForAssets(filePath, maxReadBytes, assetMatcherList) {
  const txt = safeReadText(filePath, maxReadBytes);
  if (!txt) return { matched: [], cwd: "", date: "" };
  const lower = txt.toLowerCase();

  const matched = [];
  for (const item of assetMatcherList) {
    let count = 0;
    for (const re of item.patterns) {
      re.lastIndex = 0;
      const hits = lower.match(re);
      if (hits) count += hits.length;
      if (count >= 20) break;
    }
    if (count > 0) {
      matched.push({ id: item.id, hits: count });
    }
  }

  // 提取 Codex session_meta 的 cwd 或通用工作区路径特征
  let cwd = "";
  const cwdMatch = txt.match(/"cwd"\s*:\s*"([^"]+)"/);
  if (cwdMatch) {
    cwd = cwdMatch[1].replace(/\\\\/g, "\\");
  }
  const tsMatch = txt.match(/"(?:created_at|timestamp)"\s*:\s*"(\d{4}-\d{2}-\d{2})/);
  const date = tsMatch ? tsMatch[1] : "";

  return { matched, cwd, date };
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * 反查 Antigravity 与 Codex 历史会话中的真实技能调用记录（带增量缓存）。
 */
function collectSessionUsage(
  paths,
  convWorkspaceMap,
  projectByNorm,
  assetList,
  forceRefresh = false,
  lang = "en"
) {
  const isZh = lang === "zh";
  const sessionCache = forceRefresh
    ? { version: 2, files: {} }
    : loadSessionScanCache(paths.dataDir);
  const nextCacheFiles = { ...sessionCache.files };
  let cacheDirty = false;

  // 构建高区分度正则匹配器：要求路径引用、斜杠命令、工具调用前缀或带连字符的专有技能标识
  const matchers = assetList
    .filter((a) => a.id.length >= 3)
    .map((a) => {
      const idLower = a.id.toLowerCase();
      const escId = escapeRegExp(idLower);
      const patterns = [
        // 显式读取 SKILL.md 或插件目录
        new RegExp(`(?:skills|plugins)[\\\\/]${escId}(?:[\\\\/]|"|')`, "g"),
        // 显式斜杠命令调用
        new RegExp(`(?:^|[\\s\`"'(\\[])/${escId}(?:[:\\s\`"')\\]]|$)`, "gm"),
      ];

      // 特定插件的工具调用前缀
      for (const srv of a.mcpServerNames || []) {
        if (srv.length >= 4) {
          patterns.push(new RegExp(`"${escapeRegExp(srv.toLowerCase())}[_.]`, "g"));
        }
      }
      if (idLower === "project-progress") patterns.push(/open_project_progress/g);
      if (idLower === "quota-dashboard") patterns.push(/open_quota_dashboard|export_quota_report/g);
      if (idLower === "egm") patterns.push(/\begm-(?:brainstorm|draft|review|resolve|drift-report|bootstrap|review-loop)\b/g);

      // 仅对包含连字符的专有复合技能名启用词边界匹配（避免 plan / browser / chrome / engineering 泛词误命中）
      if (idLower.includes("-") && idLower.length >= 6) {
        patterns.push(new RegExp(`(?<![a-z0-9-])${escId}(?![a-z0-9-])`, "g"));
      }
      for (const sk of a.rawSubSkills || []) {
        const skLower = sk.toLowerCase();
        if (skLower.includes("-") && skLower.length >= 8) {
          patterns.push(new RegExp(`(?<![a-z0-9-])${escapeRegExp(skLower)}(?![a-z0-9-])`, "g"));
        }
      }
      return { id: a.id, patterns };
    });

  // usageMap: assetId -> projectId -> { date, count, session, client, detail }
  const usageMap = new Map();
  const recordUsage = (assetId, projectId, sessionId, clientLabel, dateStr, detailText) => {
    if (!usageMap.has(assetId)) usageMap.set(assetId, new Map());
    const projMap = usageMap.get(assetId);
    const existing = projMap.get(projectId);
    if (!existing) {
      projMap.set(projectId, {
        date: dateStr,
        count: 1,
        session: sessionId,
        client: clientLabel,
        detail: detailText,
      });
    } else {
      existing.count += 1;
      if (dateStr > existing.date) {
        existing.date = dateStr;
        existing.session = sessionId;
        existing.client = clientLabel;
      }
      existing.detail = isZh
        ? `历史会话中调用 ${existing.count} 次（最近来自 ${existing.client}）`
        : `Invoked in ${existing.count} sessions (latest via ${existing.client})`;
    }
  };

  // 1. Antigravity brain transcript.jsonl
  const agyDirs = safeReadDir(paths.agyBrainDir).filter((d) => d.isDirectory());
  const agyFiles = [];
  for (const dirEnt of agyDirs) {
    const convId = dirEnt.name;
    const p1 = join(paths.agyBrainDir, convId, ".system_generated", "logs", "transcript.jsonl");
    const p2 = join(paths.agyBrainDir, convId, "logs", "transcript.jsonl");
    const target = existsSync(p1) ? p1 : existsSync(p2) ? p2 : "";
    if (!target) continue;
    const st = safeStat(target);
    if (st) agyFiles.push({ convId, path: target, mtimeMs: st.mtimeMs, size: st.size });
  }
  agyFiles.sort((a, b) => b.mtimeMs - a.mtimeMs);

  for (const item of agyFiles.slice(0, 120)) {
    const cacheKey = `agy:${item.path}`;
    let parsed = nextCacheFiles[cacheKey];
    if (
      !parsed ||
      Math.abs((parsed.mtimeMs || 0) - item.mtimeMs) >= 1 ||
      parsed.size !== item.size
    ) {
      const scan = scanTranscriptForAssets(item.path, 256 * 1024, matchers);
      parsed = {
        mtimeMs: item.mtimeMs,
        size: item.size,
        matched: scan.matched,
        date: scan.date || new Date(item.mtimeMs).toISOString().slice(0, 10),
      };
      nextCacheFiles[cacheKey] = parsed;
      cacheDirty = true;
    }

    const meta = convWorkspaceMap.get(item.convId);
    const proj = meta?.normPath ? projectByNorm.get(meta.normPath) : null;
    if (!proj || !parsed.matched?.length) continue;

    const dateStr = meta.lastModified || parsed.date || "";
    const titlePreview = meta.title ? `: ${meta.title.slice(0, 26)}` : "";
    for (const m of parsed.matched) {
      recordUsage(
        m.id,
        proj.id,
        item.convId,
        "Antigravity",
        dateStr,
        isZh
          ? `在 Antigravity 会话中调用（${m.hits} 处命中${titlePreview}）`
          : `Used in Antigravity session (${m.hits} refs${titlePreview})`
      );
    }
  }

  // 2. Codex sessions/*.jsonl
  const codexFiles = listRecentFiles(
    paths.codexSessionsDir,
    (_full, name) => name.endsWith(".jsonl"),
    80
  );
  for (const item of codexFiles) {
    const cacheKey = `codex:${item.path}`;
    let parsed = nextCacheFiles[cacheKey];
    if (
      !parsed ||
      Math.abs((parsed.mtimeMs || 0) - item.mtimeMs) >= 1 ||
      parsed.size !== item.size
    ) {
      const scan = scanTranscriptForAssets(item.path, 200 * 1024, matchers);
      parsed = {
        mtimeMs: item.mtimeMs,
        size: item.size,
        matched: scan.matched,
        cwd: scan.cwd,
        date: scan.date || new Date(item.mtimeMs).toISOString().slice(0, 10),
      };
      nextCacheFiles[cacheKey] = parsed;
      cacheDirty = true;
    }

    if (!parsed.cwd || !parsed.matched?.length) continue;
    const normCwd = normalizeFsPath(parsed.cwd);
    const proj = projectByNorm.get(normCwd);
    if (!proj) continue;

    const sessId = basename(item.path, ".jsonl").slice(-12);
    for (const m of parsed.matched) {
      recordUsage(
        m.id,
        proj.id,
        `codex:${sessId}`,
        "Codex",
        parsed.date,
        isZh
          ? `在 Codex 会话中调用（${m.hits} 处命中）`
          : `Used in Codex session (${m.hits} refs)`
      );
    }
  }

  if (cacheDirty) {
    try {
      saveSessionScanCache({ version: 2, files: nextCacheFiles }, paths.dataDir);
    } catch {
      // 缓存写失败不影响只读展示
    }
  }

  return usageMap;
}

/**
 * 自动从扫描数据兜底构建双语结构化速查说明书。
 */
function buildFallbackGuide(bucket, lang = "en") {
  const isZh = lang === "zh";
  const id = bucket.id;
  const builtin = getBuiltinGuide(id, lang);
  const cached = bucket.cachedSummary;

  const baseDesc =
    cached?.summary ||
    builtin?.summary ||
    bucket.description ||
    (isZh ? `${bucket.displayName} 本地技能或插件包。` : `Local ${bucket.kind} package: ${bucket.displayName}.`);

  const category =
    cached?.category ||
    builtin?.category ||
    inferCategory(id, `${bucket.displayName} ${baseDesc}`);

  let skillGroups = cached?.skillGroups || builtin?.skillGroups;
  if (!skillGroups || !skillGroups.length) {
    const items = [];
    if (bucket.subSkills?.length) {
      for (const sk of bucket.subSkills.slice(0, 8)) {
        const cmd =
          sk.commands?.[0] ||
          (isZh ? `使用 ${sk.id} 处理当前任务` : `Use ${sk.id} for this task`);
        items.push({
          title: sk.title || sk.id,
          code: sk.id,
          cmd,
          desc:
            sk.description ||
            (isZh
              ? "查看所在目录 SKILL.md 获取详细调用规则。"
              : "See SKILL.md in the local folder for full usage details."),
        });
      }
    }
    if (bucket.suggestedPrompts?.length) {
      for (const p of bucket.suggestedPrompts.slice(0, 4)) {
        items.push({
          title: isZh ? "推荐触发口令" : "Suggested Prompt",
          code: id,
          cmd: p,
          desc: isZh
            ? "可直接发送给 AI 助手触发该插件核心能力。"
            : "Send directly to your AI assistant to invoke this plugin.",
        });
      }
    }
    if (!items.length) {
      const cmd =
        bucket.commands?.[0] ||
        (isZh ? `使用 ${id} 协助完成当前任务` : `Use ${id} to assist with the current task`);
      items.push({
        title: bucket.displayName || id,
        code: id,
        cmd,
        desc: baseDesc,
      });
    }
    skillGroups = [
      {
        title: bucket.subSkills?.length
          ? isZh
            ? `包含能力（${bucket.subSkills.length} 项）`
            : `Included Skills (${bucket.subSkills.length})`
          : isZh
            ? "常用触发指令"
            : "Common Prompts",
        items,
      },
    ];
  }

  const quickCmd =
    cached?.quickCmd ||
    builtin?.quickCmd ||
    skillGroups[0]?.items?.[0]?.cmd ||
    (isZh ? `使用 ${id} 协助处理当前任务` : `Use ${id} for this task`);

  const tips = [...(cached?.tips || builtin?.tips || bucket.tips || [])];
  if (bucket.agents?.length && !tips.some((t) => /subagent|子角色/i.test(t))) {
    tips.push(
      isZh
        ? `内置 ${bucket.agents.length} 个独立协作子角色（${bucket.agents.map((a) => a.id).slice(0, 4).join("、")}）。`
        : `Includes ${bucket.agents.length} built-in subagents (${bucket.agents.map((a) => a.id).slice(0, 4).join(", ")}).`
    );
  }

  const hasCustomSummary = Boolean(cached || builtin);

  return {
    name: cached?.name || builtin?.name || bucket.displayName || id,
    category,
    summary: baseDesc,
    quickCmd,
    repoUrl: cached?.repoUrl || builtin?.repoUrl || bucket.repoUrl || "",
    principleTitle:
      cached?.principleTitle ||
      builtin?.principleTitle ||
      (bucket.sections?.[0]?.heading
        ? isZh
          ? `核心功能：${bucket.sections[0].heading}`
          : `Overview: ${bucket.sections[0].heading}`
        : isZh
          ? "核心用途与原理"
          : "Purpose & Overview"),
    principleSummary:
      cached?.principleSummary ||
      builtin?.principleSummary ||
      bucket.sections?.[0]?.summary ||
      baseDesc,
    skillGroups,
    tips,
    hasCustomSummary,
  };
}

/**
 * 扫描 Antigravity、.agents/skills、Codex、Claude 与本地项目，返回完整的 SkillHub 看板数据。
 * @param {object} [options]
 * @returns {object}
 */
export function scanSkillHub(options = {}) {
  const paths = resolveScanPaths(options.paths);
  const forceRefresh = Boolean(options.forceRefresh);
  const userData = loadUserData(paths.dataDir);
  const lang = options.lang === "zh" || options.lang === "en" ? options.lang : userData.lang || "en";
  const isZh = lang === "zh";

  const L = isZh
    ? {
        notInstalled: "未安装",
        disabled: "已禁用",
        enabled: "已启用",
        enabledVersion: (v) => `已启用 v${v}`,
        enabledPrivate: "已启用（私有）",
        enabledShared: "已启用（共享）",
        cachedOnly: "已缓存未启用",
        configuredEnabled: "已在配置中启用",
        installedNotEnabled: "已安装未启用",
        builtin: "内置自带",
        onlyCodexBuiltin: "仅 Codex 内置",
        onlyAgy: "仅 Antigravity",
        ready: "已就绪",
        sharedAll: "三端通用",
        codexBuiltinBadge: "Codex 内置",
        agyBuiltinBadge: "AGY 内置",
        agyOnlyBadge: "AGY 专属",
        onlyAgyEnabled: "仅 AGY 已启用",
        codexNotShared: "Codex 未共享",
        agyNotInstalled: "AGY 未安装",
        onlyClaudeEnabled: "仅 Claude 已启用",
        crossGap: "跨端待补齐",
        allThreeEnabled: "三端已启用",
      }
    : {
        notInstalled: "Not installed",
        disabled: "Disabled",
        enabled: "Enabled",
        enabledVersion: (v) => `Enabled v${v}`,
        enabledPrivate: "Enabled (Local)",
        enabledShared: "Enabled (Shared)",
        cachedOnly: "Cached only",
        configuredEnabled: "Enabled in config",
        installedNotEnabled: "Installed (off)",
        builtin: "Built-in",
        onlyCodexBuiltin: "Codex built-in",
        onlyAgy: "AGY only",
        ready: "Ready",
        sharedAll: "Shared (3 clients)",
        codexBuiltinBadge: "Codex Built-in",
        agyBuiltinBadge: "AGY Built-in",
        agyOnlyBadge: "AGY Only",
        onlyAgyEnabled: "AGY Only",
        codexNotShared: "Codex Missing",
        agyNotInstalled: "AGY Missing",
        onlyClaudeEnabled: "Claude Only",
        crossGap: "Sync Gap",
        allThreeEnabled: "All 3 Enabled",
      };

  // 1. 读取三端主配置（严格白名单字段）
  const agyConfig = safeReadJson(paths.agyConfigJson);
  const agySafeConfig = pickSafeConfigFields(agyConfig, ["plugins"]);
  const agyPluginStates = agySafeConfig.plugins || {};

  const codexTomlRaw = safeReadText(paths.codexConfigToml);
  const codexToml = codexTomlRaw ? parseTomlMinimal(codexTomlRaw) : {};
  const codexPluginConfigs = codexToml.plugins || {};

  const claudeSettings = safeReadJson(paths.claudeSettingsJson);
  const claudeSafeSettings = pickSafeConfigFields(claudeSettings, [
    "enabledPlugins",
    "extraKnownMarketplaces",
  ]);
  const claudeEnabledPlugins = claudeSafeSettings.enabledPlugins || {};
  const claudeInstalled = safeReadJson(paths.claudeInstalledJson);

  // 2. 收集所有资产到标准化合并桶 Map<canonicalId, bucket>
  const buckets = new Map();

  const ensureBucket = (rawId, kind = "skill") => {
    const id = canonicalAssetId(rawId);
    if (!buckets.has(id)) {
      buckets.set(id, {
        id,
        kind,
        displayName: rawId,
        version: "",
        description: "",
        repoUrl: "",
        localPaths: [],
        commands: [],
        sections: [],
        tips: [],
        suggestedPrompts: [],
        subSkills: [],
        rawSubSkills: [],
        agents: [],
        mcpServerNames: [],
        shared: false,
        isBuiltin: false,
        codexBuiltin: false,
        clientsState: {
          antigravity: { ok: false, label: L.notInstalled, builtinOnly: false },
          codex: { ok: false, label: L.notInstalled },
          claude: { ok: false, label: L.notInstalled },
        },
        sourceMtimeMs: 0,
        sourceSize: 0,
      });
    }
    const b = buckets.get(id);
    if (kind === "plugin") b.kind = "plugin";
    return b;
  };

  // --- 2A. Antigravity 插件 (~/.gemini/config/plugins/*) ---
  for (const ent of safeReadDir(paths.agyPluginsDir)) {
    if (!ent.isDirectory()) continue;
    const pDir = join(paths.agyPluginsDir, ent.name);
    const info = readPluginDirInfo(pDir, ent.name);
    const b = ensureBucket(info.name || ent.name, "plugin");
    b.displayName = info.displayName || b.displayName;
    if (info.version && !b.version) b.version = info.version;
    if (info.description && !b.description) b.description = info.description;
    if (info.repoUrl && !b.repoUrl) b.repoUrl = info.repoUrl;
    b.localPaths.push(pDir);
    b.suggestedPrompts.push(...info.suggestedPrompts);
    b.subSkills.push(...info.subSkills);
    b.rawSubSkills.push(...info.subSkills.map((s) => s.id));
    b.agents.push(...info.agents);
    b.mcpServerNames.push(...info.mcpServerNames);
    if (info.mtimeMs > b.sourceMtimeMs) {
      b.sourceMtimeMs = info.mtimeMs;
      b.sourceSize = info.size;
    }

    const cfgEntry = agyPluginStates[ent.name] || agyPluginStates[info.name];
    const isDisabled = cfgEntry && cfgEntry.enabled === false;
    b.clientsState.antigravity = {
      ok: !isDisabled,
      label: isDisabled ? L.disabled : info.version ? L.enabledVersion(info.version) : L.enabled,
      builtinOnly: false,
    };
  }

  // --- 2B. Antigravity 私有技能 (~/.gemini/config/skills/*) ---
  for (const ent of safeReadDir(paths.agySkillsDir)) {
    if (!ent.isDirectory()) continue;
    const sDir = join(paths.agySkillsDir, ent.name);
    const info = readSkillDirInfo(sDir, ent.name);
    if (!info) continue;
    const b = ensureBucket(info.id, "skill");
    if (!b.description) b.description = info.description;
    if (!b.repoUrl && info.repoUrl) b.repoUrl = info.repoUrl;
    b.localPaths.push(sDir);
    b.commands.push(...info.commands);
    b.sections.push(...info.sections);
    b.tips.push(...info.tips);
    if (info.mtimeMs > b.sourceMtimeMs) {
      b.sourceMtimeMs = info.mtimeMs;
      b.sourceSize = info.size;
    }
    if (!b.clientsState.antigravity.ok) {
      b.clientsState.antigravity = { ok: true, label: L.enabledPrivate, builtinOnly: false };
    }
  }

  // --- 2C. 多端共享技能 (~/.agents/skills/*) ---
  for (const ent of safeReadDir(paths.sharedSkillsDir)) {
    if (!ent.isDirectory()) continue;
    const sDir = join(paths.sharedSkillsDir, ent.name);
    const info = readSkillDirInfo(sDir, ent.name);
    if (!info) continue;
    const b = ensureBucket(info.id, "skill");
    b.shared = true;
    if (!b.description) b.description = info.description;
    if (!b.repoUrl && info.repoUrl) b.repoUrl = info.repoUrl;
    b.localPaths.unshift(sDir);
    b.commands.push(...info.commands);
    b.sections.push(...info.sections);
    b.tips.push(...info.tips);
    if (info.mtimeMs > b.sourceMtimeMs) {
      b.sourceMtimeMs = info.mtimeMs;
      b.sourceSize = info.size;
    }
    b.clientsState.antigravity = { ok: true, label: L.enabledShared, builtinOnly: false };
    b.clientsState.codex = { ok: true, label: L.enabledShared };
    b.clientsState.claude = { ok: true, label: L.enabledShared };
  }

  // --- 2D. Codex 技能 (~/.codex/skills/*) ---
  for (const ent of safeReadDir(paths.codexSkillsDir)) {
    if (!ent.isDirectory() || BUILTIN_IGNORE_NOISE.has(ent.name)) continue;
    const sDir = join(paths.codexSkillsDir, ent.name);
    const info = readSkillDirInfo(sDir, ent.name);
    if (!info) continue;
    const b = ensureBucket(info.id, "skill");
    if (!b.description) b.description = info.description;
    b.localPaths.push(sDir);
    b.commands.push(...info.commands);
    if (!b.clientsState.codex.ok) {
      b.clientsState.codex = { ok: true, label: L.enabled };
    }
  }

  // --- 2E. Codex 插件 (config.toml [plugins.*] + cache) ---
  const codexCacheDir = join(paths.codexPluginsDir, "cache");
  for (const marketEnt of safeReadDir(codexCacheDir)) {
    if (!marketEnt.isDirectory()) continue;
    const marketPath = join(codexCacheDir, marketEnt.name);
    for (const pluginEnt of safeReadDir(marketPath)) {
      if (!pluginEnt.isDirectory()) continue;
      const pluginBase = join(marketPath, pluginEnt.name);
      const versions = safeReadDir(pluginBase).filter((d) => d.isDirectory());
      const targetDir = versions.length ? join(pluginBase, versions[versions.length - 1].name) : pluginBase;
      const info = readPluginDirInfo(targetDir, pluginEnt.name);
      const keyAtMarket = `${pluginEnt.name}@${marketEnt.name}`;
      const cfg = codexPluginConfigs[keyAtMarket];
      const isEnabledInToml = cfg ? cfg.enabled !== false : false;
      // 对于 cache 中存在但未启用的内置远端未安装插件，仅将已启用的或已同名关联的纳入
      if (!isEnabledInToml && !buckets.has(canonicalAssetId(pluginEnt.name))) continue;

      const b = ensureBucket(info.name || pluginEnt.name, "plugin");
      if (marketEnt.name === "openai-bundled" || marketEnt.name === "openai-primary-runtime") {
        b.codexBuiltin = true;
      }
      if (!b.description) b.description = info.description;
      if (!b.repoUrl && info.repoUrl) b.repoUrl = info.repoUrl;
      b.localPaths.push(targetDir);
      b.subSkills.push(...info.subSkills);
      b.rawSubSkills.push(...info.subSkills.map((s) => s.id));
      b.clientsState.codex = isEnabledInToml
        ? { ok: true, label: info.version ? L.enabledVersion(info.version) : L.enabled }
        : { ok: false, label: L.cachedOnly };
    }
  }
  // 兜底处理仅出现在 config.toml 中的 Codex 插件声明
  for (const [fullKey, cfg] of Object.entries(codexPluginConfigs)) {
    const rawName = fullKey.split("@")[0];
    const b = ensureBucket(rawName, "plugin");
    const enabled = cfg?.enabled !== false;
    if (!b.clientsState.codex.ok) {
      b.clientsState.codex = { ok: enabled, label: enabled ? L.configuredEnabled : L.disabled };
    }
    if (!b.localPaths.length) b.localPaths.push(paths.codexConfigToml);
  }

  // --- 2F. Claude 技能与插件 (~/.claude/settings.json, installed_plugins.json, skills/) ---
  for (const ent of safeReadDir(paths.claudeSkillsDir)) {
    if (!ent.isDirectory()) continue;
    const sDir = join(paths.claudeSkillsDir, ent.name);
    const info = readSkillDirInfo(sDir, ent.name);
    if (!info) continue;
    const b = ensureBucket(info.id, "skill");
    if (!b.description) b.description = info.description;
    b.localPaths.push(sDir);
    b.commands.push(...info.commands);
    if (!b.clientsState.claude.ok) {
      b.clientsState.claude = { ok: true, label: L.enabled };
    }
  }

  const claudePluginEntries = claudeInstalled?.plugins || {};
  for (const [fullKey, installs] of Object.entries(claudePluginEntries)) {
    const rawName = fullKey.split("@")[0];
    const first = Array.isArray(installs) ? installs[0] : null;
    const installPath = first?.installPath;
    const enabled = claudeEnabledPlugins[fullKey] !== false;
    const info = installPath && existsSync(installPath) ? readPluginDirInfo(installPath, rawName) : null;
    const b = ensureBucket(info?.name || rawName, "plugin");
    if (info?.description && !b.description) b.description = info.description;
    if (info?.subSkills?.length) {
      b.subSkills.push(...info.subSkills);
      b.rawSubSkills.push(...info.subSkills.map((s) => s.id));
    }
    b.localPaths.push(installPath || paths.claudeSettingsJson);
    b.clientsState.claude = enabled
      ? {
          ok: true,
          label: first?.version && first.version.length <= 12 ? L.enabledVersion(first.version) : L.configuredEnabled,
        }
      : { ok: false, label: L.installedNotEnabled };
  }
  for (const [fullKey, enabled] of Object.entries(claudeEnabledPlugins)) {
    if (!enabled) continue;
    const rawName = fullKey.split("@")[0];
    const b = ensureBucket(rawName, "plugin");
    if (!b.clientsState.claude.ok) {
      b.clientsState.claude = { ok: true, label: L.configuredEnabled };
    }
    if (!b.localPaths.length) b.localPaths.push(paths.claudeSettingsJson);
  }

  // --- 2G. Antigravity 内置技能 (~/.gemini/antigravity/builtin/skills/*) ---
  for (const ent of safeReadDir(paths.agyBuiltinSkillsDir)) {
    if (!ent.isDirectory()) continue;
    const sDir = join(paths.agyBuiltinSkillsDir, ent.name);
    const info = readSkillDirInfo(sDir, ent.name);
    if (!info) continue;
    const cid = canonicalAssetId(info.id);
    const existed = buckets.has(cid);
    const b = ensureBucket(info.id, "skill");
    if (!existed) b.isBuiltin = true;
    if (!b.description) b.description = info.description;
    if (!b.localPaths.length) b.localPaths.push(sDir);
    b.commands.push(...info.commands);
    b.sections.push(...info.sections);
    if (!b.clientsState.antigravity.ok) {
      b.clientsState.antigravity = { ok: true, label: L.builtin, builtinOnly: true };
    }
  }

  // 3. 发现本地项目与历史会话使用记录
  const { projectList, projectByNorm, convWorkspaceMap } = discoverProjects(paths, codexToml);
  const bucketList = Array.from(buckets.values());
  const usageMap = collectSessionUsage(
    paths,
    convWorkspaceMap,
    projectByNorm,
    bucketList,
    forceRefresh,
    lang
  );

  // 读取增量摘要缓存
  const summariesCache = loadSummariesCache(paths.dataDir);

  // 4. 组装前端资产清单
  const assets = [];
  const pendingSummaryIds = [];

  for (const b of bucketList) {
    const cachedEntry = summariesCache.entries[b.id];
    if (
      cachedEntry &&
      (!cachedEntry.lang || cachedEntry.lang === lang) &&
      isSummaryCacheValid(cachedEntry, b.sourceMtimeMs, b.sourceSize)
    ) {
      b.cachedSummary = cachedEntry;
    }

    const guide = buildFallbackGuide(b, lang);
    if (!guide.hasCustomSummary && !b.isBuiltin) {
      pendingSummaryIds.push(b.id);
    }

    const agyOk = b.clientsState.antigravity.ok;
    const codexOk = b.clientsState.codex.ok;
    const claudeOk = b.clientsState.claude.ok;

    // 专属或客户端自带内置插件不标为跨端缺口
    const isClientExclusive =
      b.id === "project-progress" ||
      b.id === "quota-dashboard" ||
      b.isBuiltin ||
      (b.codexBuiltin && !agyOk && !claudeOk);

    const clients = [
      {
        key: "antigravity",
        name: "Antigravity",
        ok: agyOk,
        label: b.codexBuiltin && !agyOk ? L.onlyCodexBuiltin : b.clientsState.antigravity.label,
      },
      {
        key: "codex",
        name: "Codex",
        ok: codexOk,
        label: isClientExclusive && !codexOk && !b.codexBuiltin ? L.onlyAgy : b.clientsState.codex.label,
      },
      {
        key: "claude",
        name: "Claude",
        ok: claudeOk,
        label: b.codexBuiltin && !claudeOk
          ? L.onlyCodexBuiltin
          : isClientExclusive && !claudeOk
            ? L.onlyAgy
            : b.clientsState.claude.label,
      },
    ];

    const hasGap = !isClientExclusive && !b.shared && (!agyOk || !codexOk || !claudeOk);
    let badgeText = L.ready;
    let badgeType = "teal";
    if (b.shared) {
      badgeText = L.sharedAll;
      badgeType = "teal";
    } else if (isClientExclusive) {
      badgeText = b.codexBuiltin ? L.codexBuiltinBadge : b.isBuiltin ? L.agyBuiltinBadge : L.agyOnlyBadge;
      badgeType = "teal";
    } else if (hasGap) {
      badgeType = "amber";
      if (agyOk && !codexOk && !claudeOk) badgeText = L.onlyAgyEnabled;
      else if (agyOk && !codexOk) badgeText = L.codexNotShared;
      else if (codexOk && !agyOk) badgeText = L.agyNotInstalled;
      else if (claudeOk && !agyOk && !codexOk) badgeText = L.onlyClaudeEnabled;
      else badgeText = L.crossGap;
    } else if (agyOk && codexOk && claudeOk) {
      badgeText = L.allThreeEnabled;
      badgeType = "teal";
    }

    // 跨端补装/共享引导命令
    let installCmd = "";
    if (hasGap) {
      const targetShared = join(paths.sharedSkillsDir, b.id);
      if (b.kind === "skill" && agyOk && b.localPaths[0]) {
        installCmd = isZh
          ? `移动或软链至 ${targetShared} 即可让 Antigravity / Codex / Claude 三端共用`
          : `Move or symlink to ${targetShared} to share across Antigravity, Codex, and Claude`;
      } else if (b.id === "egm" && !codexOk) {
        installCmd = "codex plugin marketplace add google/elephant-goldfish-model && codex plugin add egm@egm";
      } else if (!agyOk) {
        installCmd = isZh
          ? `将技能目录复制至 ${targetShared} 即可在 Antigravity 中同步生效`
          : `Copy or symlink this skill to ${targetShared} to enable it in Antigravity`;
      } else if (!codexOk) {
        installCmd = isZh
          ? `在 Codex 中安装或将技能软链至 ${targetShared}`
          : `Install in Codex or symlink to ${targetShared}`;
      } else if (!claudeOk) {
        installCmd = isZh
          ? `将技能共享至 ${targetShared} 或在 Claude 设置中启用对应插件`
          : `Share under ${targetShared} or enable the plugin in Claude settings`;
      }
    }

    // 合并项目静态配置与历史会话反查记录
    const projectsRecord = {};
    for (const p of projectList) {
      const hitStatic = p.staticAssets.find((sa) => sa.canonicalId === b.id);
      if (hitStatic) {
        projectsRecord[p.id] = {
          date: p.lastActive ? p.lastActive.slice(0, 10) : new Date().toISOString().slice(0, 10),
          detail: isZh ? hitStatic.detailZh || hitStatic.detail : hitStatic.detail,
          session: "",
          projectRoot: p.root,
          source: isZh ? hitStatic.sourceZh || hitStatic.source : hitStatic.source,
        };
      }
    }
    const dynamicUsage = usageMap.get(b.id);
    if (dynamicUsage) {
      for (const [projId, info] of dynamicUsage.entries()) {
        const projObj = projectList.find((x) => x.id === projId);
        const existing = projectsRecord[projId];
        if (existing) {
          existing.detail = `${existing.detail}${isZh ? "；" : "; "}${info.detail}`;
          if (info.date > existing.date) existing.date = info.date;
          existing.session = info.session;
          existing.client = info.client;
        } else {
          projectsRecord[projId] = {
            date: info.date,
            detail: info.detail,
            session: info.session,
            projectRoot: projObj?.root || "",
            client: info.client,
          };
        }
      }
    }

    const projectCount = Object.keys(projectsRecord).length;
    const primaryLocalPath = b.localPaths[0] || "";
    const slugParts = [];
    if (b.shared) slugParts.push(`~/.agents/skills/${b.id}`);
    else if (b.kind === "plugin") slugParts.push(b.id);
    else if (primaryLocalPath) slugParts.push(displayFsPath(primaryLocalPath).replace(displayFsPath(paths.homeDir), "~"));
    if (b.subSkills.length) {
      slugParts.push(isZh ? `${b.subSkills.length} 技能` : `${b.subSkills.length} skills`);
    }
    if (b.agents.length) {
      slugParts.push(isZh ? `${b.agents.length} 评审角色` : `${b.agents.length} agents`);
    }

    const metaLeft =
      b.kind === "plugin"
        ? isZh
          ? `插件 · ${b.version ? `v${b.version}` : b.isBuiltin ? "内置" : "本地"}`
          : `Plugin · ${b.version ? `v${b.version}` : b.isBuiltin ? "Built-in" : "Local"}`
        : isZh
          ? `技能 · ${b.shared ? "三端共享" : b.isBuiltin ? "内置自带" : "私有目录"}`
          : `Skill · ${b.shared ? "Shared" : b.isBuiltin ? "Built-in" : "Local"}`;

    const metaRight =
      projectCount > 0
        ? isZh
          ? `${projectCount} 个项目在用`
          : `${projectCount} ${projectCount === 1 ? "project" : "projects"}`
        : b.shared
          ? isZh
            ? "三端通用"
            : "Cross-client"
          : isClientExclusive
            ? isZh
              ? "局部工具"
              : "Client utility"
            : isZh
              ? "待项目引用"
              : "Unused";

    assets.push({
      id: b.id,
      category: guide.category,
      kind: b.kind,
      kindLabel:
        b.kind === "plugin"
          ? isZh
            ? "插件包"
            : "Plugin"
          : isZh
            ? "独立技能"
            : "Skill",
      name: guide.name,
      slug: slugParts.join(" · ") || b.id,
      metaLeft,
      metaRight,
      badgeText,
      badgeType,
      summary: guide.summary,
      quickCmd: guide.quickCmd,
      repoUrl: guide.repoUrl,
      localPath: primaryLocalPath,
      clients,
      shared: b.shared,
      isBuiltin: b.isBuiltin,
      hasCustomSummary: guide.hasCustomSummary,
      installCmd,
      principleTitle: guide.principleTitle,
      principleSummary: guide.principleSummary,
      skillGroups: guide.skillGroups,
      tips: guide.tips,
      projects: projectsRecord,
      note: userData.notes?.[b.id]?.note || "",
      sourceMtimeMs: b.sourceMtimeMs,
      sourceSize: b.sourceSize,
    });
  }

  // 按实用价值排序
  assets.sort((a, b) => {
    if (a.isBuiltin !== b.isBuiltin) return a.isBuiltin ? 1 : -1;
    const projDiff = Object.keys(b.projects).length - Object.keys(a.projects).length;
    if (projDiff !== 0) return projDiff;
    if (a.hasCustomSummary !== b.hasCustomSummary) return a.hasCustomSummary ? -1 : 1;
    if (a.kind !== b.kind) return a.kind === "plugin" ? -1 : 1;
    return a.name.localeCompare(b.name, isZh ? "zh-CN" : "en");
  });

  // 组装项目下拉列表
  const projectUsageCount = new Map();
  for (const a of assets) {
    for (const pId of Object.keys(a.projects)) {
      projectUsageCount.set(pId, (projectUsageCount.get(pId) || 0) + 1);
    }
  }
  projectList.sort((a, b) => {
    const cDiff = (projectUsageCount.get(b.id) || 0) - (projectUsageCount.get(a.id) || 0);
    if (cDiff !== 0) return cDiff;
    return String(b.lastActive || "").localeCompare(String(a.lastActive || ""));
  });

  const projects = [
    { id: "all", name: isZh ? "全部项目" : "All Projects", root: "", count: assets.length },
    ...projectList.map((p) => ({
      id: p.id,
      name: p.name,
      root: p.root,
      count: projectUsageCount.get(p.id) || 0,
    })),
  ];

  const counts = {
    total: assets.length,
    plugins: assets.filter((a) => a.kind === "plugin").length,
    skills: assets.filter((a) => a.kind === "skill").length,
    shared: assets.filter((a) => a.shared).length,
    gaps: assets.filter((a) => a.badgeType === "amber").length,
    antigravity: assets.filter((a) => a.clients.find((c) => c.key === "antigravity")?.ok).length,
    codex: assets.filter((a) => a.clients.find((c) => c.key === "codex")?.ok).length,
    claude: assets.filter((a) => a.clients.find((c) => c.key === "claude")?.ok).length,
    builtin: assets.filter((a) => a.isBuiltin).length,
  };

  return {
    lang,
    generatedAt: new Date().toISOString(),
    dataDir: paths.dataDir,
    categories: getNavCategories(lang),
    clients: getNavClients(lang),
    projects,
    assets,
    counts,
    pendingSummaryIds,
    indexedPathsLabel: "~/.gemini/config/plugins · ~/.agents/skills · ~/.codex · ~/.claude",
  };
}

/**
 * 生成提供给 AI 会话阅读的精简文本摘要。
 */
export function formatSkillHubSummaryText(payload) {
  const c = payload.counts;
  const isZh = payload.lang === "zh";
  if (isZh) {
    return [
      `SkillHub 本地三端资产盘点完成（共 ${c.total} 项：插件 ${c.plugins} · 技能 ${c.skills} · 三端共享 ${c.shared} · 跨端待同步 ${c.gaps}）`,
      `- 客户端分布：Antigravity ${c.antigravity} · Codex ${c.codex} · Claude ${c.claude}`,
      `- 已索引本地项目：${Math.max(0, (payload.projects?.length || 1) - 1)} 个`,
      payload.pendingSummaryIds?.length
        ? `- 尚有 ${payload.pendingSummaryIds.length} 项使用兜底摘要，可调用 list_pending_summaries 与 save_skillhub_summary 批量提炼。`
        : "- 所有常用插件与技能已具备结构化速查说明。",
    ].join("\n");
  }
  return [
    `SkillHub inventory ready (${c.total} items: ${c.plugins} plugins, ${c.skills} skills, ${c.shared} shared, ${c.gaps} sync gaps)`,
    `- Clients: Antigravity ${c.antigravity} · Codex ${c.codex} · Claude ${c.claude}`,
    `- Indexed local projects: ${Math.max(0, (payload.projects?.length || 1) - 1)}`,
    payload.pendingSummaryIds?.length
      ? `- ${payload.pendingSummaryIds.length} items are using fallback summaries; run list_pending_summaries and save_skillhub_summary to refine them.`
      : "- All primary plugins and skills have structured cheat-sheet guides.",
  ].join("\n");
}

/**
 * 导出单个资产或全量资产的 Markdown 速查文本。
 */
export function formatGuideMarkdown(payload, assetId = "") {
  const isZh = payload.lang === "zh";
  const targets = assetId
    ? payload.assets.filter((a) => a.id === assetId)
    : payload.assets.filter((a) => !a.isBuiltin);
  const lines = isZh
    ? [`# SkillHub 速查手册`, `> 导出时间：${payload.generatedAt}`, ""]
    : [`# SkillHub Cheat Sheet`, `> Exported at: ${payload.generatedAt}`, ""];
  for (const item of targets) {
    lines.push(`## ${item.name}`);
    lines.push(isZh ? `- 常用口令：\`${item.quickCmd}\`` : `- Quick Prompt: \`${item.quickCmd}\``);
    lines.push(
      isZh
        ? `- 本地路径：\`${item.localPath || "无"}\``
        : `- Local Path: \`${item.localPath || "N/A"}\``
    );
    lines.push(
      isZh
        ? `- 三端状态：${item.clients.map((c) => `${c.name}(${c.label})`).join(" | ")}`
        : `- Client Status: ${item.clients.map((c) => `${c.name} (${c.label})`).join(" | ")}`
    );
    if (item.installCmd) {
      lines.push(isZh ? `- 补装/共享命令：\`${item.installCmd}\`` : `- Sync Tip: \`${item.installCmd}\``);
    }
    lines.push("", item.summary, "");
  }
  return lines.join("\n");
}
