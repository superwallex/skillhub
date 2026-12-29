import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { normalizeLang } from "./i18n.mjs";

const SUMMARIES_CACHE_VERSION = 1;
const USER_DATA_VERSION = 1;
const SESSION_CACHE_VERSION = 2;

/**
 * 解析 SkillHub 本地数据与缓存根目录。
 * @param {string} [customDir]
 * @returns {string}
 */
export function resolveSkillHubDataDir(customDir = "") {
  if (customDir) return customDir;
  if (process.env.SKILLHUB_DATA_DIR) return process.env.SKILLHUB_DATA_DIR;
  return join(homedir(), ".skillhub");
}

function readJsonSafe(filePath, fallback) {
  if (!existsSync(filePath)) return fallback;
  try {
    const raw = readFileSync(filePath, "utf8").replace(/^\uFEFF/, "");
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJsonAtomic(filePath, data) {
  const dir = dirname(filePath);
  mkdirSync(dir, { recursive: true });
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  writeFileSync(tmpPath, JSON.stringify(data, null, 2), "utf8");
  renameSync(tmpPath, filePath);
}

/**
 * 读取增量中文速查卡缓存。
 * @param {string} [dataDir]
 */
export function loadSummariesCache(dataDir = resolveSkillHubDataDir()) {
  const filePath = join(dataDir, "summaries-cache.json");
  const parsed = readJsonSafe(filePath, null);
  if (!parsed || parsed.version !== SUMMARIES_CACHE_VERSION || typeof parsed.entries !== "object") {
    return { version: SUMMARIES_CACHE_VERSION, entries: {} };
  }
  return parsed;
}

/**
 * 生成按语言隔离的摘要缓存键（如 "egm::zh-CN"）。
 * @param {string} assetId
 * @param {string} [lang]
 */
export function summaryCacheKey(assetId, lang = "en") {
  return `${String(assetId ?? "").trim()}::${normalizeLang(lang, "en")}`;
}

/**
 * 读取指定资产与语言的摘要缓存（优先按语言键查找，兼容旧版无后缀键）。
 * @param {Record<string, any>} cache
 * @param {string} assetId
 * @param {string} [lang]
 */
export function getSummaryCacheEntry(cache, assetId, lang = "en") {
  const entries = cache?.entries;
  if (!entries || typeof entries !== "object") return undefined;
  const cleanId = String(assetId ?? "").trim();
  const normLang = normalizeLang(lang, "en");
  const scoped = entries[summaryCacheKey(cleanId, normLang)];
  if (scoped) return scoped;

  const legacy = entries[cleanId];
  if (!legacy) return undefined;
  if (!legacy.lang) return normLang === "en" ? legacy : undefined;
  return normalizeLang(legacy.lang, "en") === normLang ? legacy : undefined;
}

/**
 * 写入单条 AI 提炼或增量生成的结构化速查缓存（带 mtimeMs / size 校验与多语言隔离）。
 * @param {string} assetId
 * @param {Record<string, any>} entry
 * @param {string} [dataDir]
 */
export function saveSummaryCacheEntry(assetId, entry, dataDir = resolveSkillHubDataDir()) {
  const cleanId = String(assetId ?? "").trim();
  if (!cleanId) throw new Error("assetId 不能为空");
  const normLang = normalizeLang(entry?.lang, "en");
  const cache = loadSummariesCache(dataDir);
  const record = {
    ...entry,
    lang: normLang,
    assetId: cleanId,
    updatedAt: new Date().toISOString(),
  };
  cache.entries[summaryCacheKey(cleanId, normLang)] = record;
  const filePath = join(dataDir, "summaries-cache.json");
  writeJsonAtomic(filePath, cache);
  return record;
}

/**
 * 判断摘要缓存条目是否仍有效（依据源文件 mtimeMs 与 size 校验）。
 * @param {Record<string, any> | undefined} cachedEntry
 * @param {number} sourceMtimeMs
 * @param {number} sourceSize
 * @returns {boolean}
 */
export function isSummaryCacheValid(cachedEntry, sourceMtimeMs, sourceSize) {
  if (!cachedEntry || typeof cachedEntry !== "object") return false;
  if (cachedEntry.manualOverride) return true;
  if (typeof cachedEntry.sourceMtimeMs !== "number" || typeof cachedEntry.sourceSize !== "number") {
    return false;
  }
  return (
    Math.abs(cachedEntry.sourceMtimeMs - sourceMtimeMs) < 1 &&
    cachedEntry.sourceSize === sourceSize
  );
}

/**
 * 读取用户个人备忘数据。
 * @param {string} [dataDir]
 */
export function loadUserData(dataDir = resolveSkillHubDataDir()) {
  const filePath = join(dataDir, "user-data.json");
  const parsed = readJsonSafe(filePath, null);
  if (!parsed || parsed.version !== USER_DATA_VERSION || typeof parsed.notes !== "object") {
    return { version: USER_DATA_VERSION, lang: "en", notes: {} };
  }
  return {
    version: USER_DATA_VERSION,
    lang: normalizeLang(parsed.lang, "en"),
    notes: parsed.notes,
  };
}

/**
 * 持久化用户的界面语言偏好（支持 9 种语言，兼容旧值 "zh" -> "zh-CN"）。
 * @param {string} lang
 * @param {string} [dataDir]
 */
export function saveUserLang(lang, dataDir = resolveSkillHubDataDir()) {
  const normalized = normalizeLang(lang, "en");
  const store = loadUserData(dataDir);
  store.lang = normalized;
  const filePath = join(dataDir, "user-data.json");
  writeJsonAtomic(filePath, store);
  return normalized;
}

/**
 * 持久化保存某个资产的个人备忘录文本。
 * @param {string} assetId
 * @param {string} note
 * @param {string} [dataDir]
 */
export function saveAssetNote(assetId, note, dataDir = resolveSkillHubDataDir()) {
  const cleanId = String(assetId ?? "").trim();
  if (!cleanId) throw new Error("assetId 不能为空");
  const store = loadUserData(dataDir);
  const text = String(note ?? "");
  if (text.trim()) {
    store.notes[cleanId] = {
      note: text,
      updatedAt: new Date().toISOString(),
    };
  } else {
    delete store.notes[cleanId];
  }
  const filePath = join(dataDir, "user-data.json");
  writeJsonAtomic(filePath, store);
  return { assetId: cleanId, note: text };
}

/**
 * 读取历史会话日志扫描增量缓存。
 * @param {string} [dataDir]
 */
export function loadSessionScanCache(dataDir = resolveSkillHubDataDir()) {
  const filePath = join(dataDir, "session-index-cache.json");
  const parsed = readJsonSafe(filePath, null);
  if (!parsed || parsed.version !== SESSION_CACHE_VERSION || typeof parsed.files !== "object") {
    return { version: SESSION_CACHE_VERSION, files: {} };
  }
  return parsed;
}

/**
 * 保存历史会话扫描增量缓存。
 * @param {Record<string, any>} cache
 * @param {string} [dataDir]
 */
export function saveSessionScanCache(cache, dataDir = resolveSkillHubDataDir()) {
  const filePath = join(dataDir, "session-index-cache.json");
  writeJsonAtomic(filePath, {
    version: SESSION_CACHE_VERSION,
    files: cache?.files && typeof cache.files === "object" ? cache.files : {},
  });
}
