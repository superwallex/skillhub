/**
 * 敏感信息脱敏、配置白名单过滤与路径安全校验工具
 */

const SENSITIVE_KEY_RE =
  /^(?:.*?(?:api[-_]?key|access[-_]?token|refresh[-_]?token|auth[-_]?token|bearer|secret|password|passwd|private[-_]?key|credential|csrf[-_]?token|cookie|session[-_]?key)|env|headers|authorization)$/i;

const SECRET_PATTERNS = [
  // 常见云厂商与平台密钥前缀
  /\b(sk-[A-Za-z0-9_-]{16,}|ghp_[A-Za-z0-9]{20,}|gho_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AIza[0-9A-Za-z_-]{25,}|xox[baprs]-[0-9A-Za-z-]{16,}|AKIA[0-9A-Z]{16})\b/g,
  // Bearer / Basic 认证头
  /\b(Bearer|Basic)\s+[A-Za-z0-9._~+/-]{12,}=*\b/gi,
  // URL 内嵌 user:pass@ 或 ?token= / ?key=
  /([a-zA-Z][a-zA-Z0-9+.-]*:\/\/)([^:@\s/]+):([^@\s/]+)@/g,
  /([?&](?:token|key|api_key|apikey|secret|access_token|auth)=)([^&\s"']+)/gi,
  // 形如 API_KEY=xxx / "token": "xxx"
  /((?:api[_-]?key|secret|token|password|csrf[_-]?token)\s*[:=]\s*["']?)([A-Za-z0-9._~+/=-]{8,})(["']?)/gi,
];

/**
 * 对任意文本执行敏感密钥与凭证脱敏。
 * @param {string} raw
 * @returns {string}
 */
export function redactSensitiveText(raw) {
  let out = String(raw ?? "");
  if (!out) return "";
  out = out.replace(SECRET_PATTERNS[0], "[REDACTED_KEY]");
  out = out.replace(SECRET_PATTERNS[1], "$1 [REDACTED]");
  out = out.replace(SECRET_PATTERNS[2], "$1[REDACTED]@");
  out = out.replace(SECRET_PATTERNS[3], "$1[REDACTED]");
  out = out.replace(SECRET_PATTERNS[4], "$1[REDACTED]$3");
  return out;
}

/**
 * 判断键名是否属于敏感字段。
 * @param {string} key
 * @returns {boolean}
 */
export function isSensitiveKey(key) {
  return SENSITIVE_KEY_RE.test(String(key ?? "").trim());
}

/**
 * 递归剥离敏感键，仅保留非敏感配置结构。
 * @param {unknown} input
 * @param {number} [depth]
 * @returns {unknown}
 */
export function sanitizeObject(input, depth = 0) {
  if (depth > 8 || input === null || input === undefined) return input;
  if (typeof input === "string") return redactSensitiveText(input);
  if (typeof input !== "object") return input;
  if (Array.isArray(input)) {
    return input.map((item) => sanitizeObject(item, depth + 1));
  }
  const out = {};
  for (const [k, v] of Object.entries(input)) {
    if (isSensitiveKey(k)) continue;
    out[k] = sanitizeObject(v, depth + 1);
  }
  return out;
}

/**
 * 仅白名单挑选安全配置字段。
 * @param {Record<string, unknown> | null | undefined} obj
 * @param {string[]} allowedKeys
 * @returns {Record<string, unknown>}
 */
export function pickSafeConfigFields(obj, allowedKeys) {
  if (!obj || typeof obj !== "object") return {};
  const result = {};
  for (const key of allowedKeys) {
    if (Object.hasOwn(obj, key) && !isSensitiveKey(key)) {
      result[key] = sanitizeObject(obj[key]);
    }
  }
  return result;
}

/**
 * 校验外部仓库链接是否安全（仅允许 http / https）。
 * @param {unknown} rawUrl
 * @returns {string}
 */
export function isSafeHttpUrl(rawUrl) {
  const s = String(rawUrl ?? "").trim();
  if (!s) return "";
  try {
    const parsed = new URL(s);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
    return "";
  }
  return "";
}

/**
 * 将 file:// URI 或混合路径转为可展示的统一正斜杠路径。
 * @param {unknown} raw
 * @returns {string}
 */
export function displayFsPath(raw) {
  let s = String(raw ?? "").trim();
  if (!s) return "";
  if (s.startsWith("file://")) {
    try {
      s = decodeURIComponent(s);
    } catch {
      // 保留原始文本
    }
    s = s.replace(/^file:\/\/\/?/i, "");
    if (s.startsWith("localhost/")) {
      s = s.slice("localhost/".length);
    }
  }
  return s.replaceAll("\\", "/").replace(/\/+$/, "");
}

/**
 * 归一化文件路径以便跨平台路径对比（Windows 盘符小写化）。
 * @param {unknown} raw
 * @returns {string}
 */
export function normalizeFsPath(raw) {
  let s = displayFsPath(raw);
  if (/^[a-zA-Z]:/.test(s)) {
    s = s.toLowerCase();
  }
  return s;
}
