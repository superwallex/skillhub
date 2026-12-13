import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
} from "@modelcontextprotocol/ext-apps";

type LangCode = "en" | "zh";

interface ClientStatus {
  key: "antigravity" | "codex" | "claude";
  name: string;
  ok: boolean;
  label: string;
}

interface SkillCommandItem {
  title: string;
  code: string;
  cmd: string;
  desc: string;
}

interface SkillGroup {
  title: string;
  items: SkillCommandItem[];
}

interface ProjectUsageInfo {
  date: string;
  detail: string;
  session?: string;
  projectRoot?: string;
  source?: string;
  client?: string;
}

interface AssetItem {
  id: string;
  category: string;
  kind: "plugin" | "skill";
  kindLabel: string;
  name: string;
  slug: string;
  metaLeft: string;
  metaRight: string;
  badgeText: string;
  badgeType: "teal" | "amber";
  summary: string;
  quickCmd: string;
  repoUrl?: string;
  localPath: string;
  clients: ClientStatus[];
  shared: boolean;
  isBuiltin?: boolean;
  hasCustomSummary?: boolean;
  installCmd?: string;
  principleTitle: string;
  principleSummary: string;
  skillGroups: SkillGroup[];
  tips: string[];
  projects: Record<string, ProjectUsageInfo>;
  note: string;
}

interface ProjectOption {
  id: string;
  name: string;
  root: string;
  count: number;
}

interface NavOption {
  id: string;
  label: string;
}

interface SkillHubPayload {
  lang?: LangCode;
  generatedAt: string;
  dataDir: string;
  categories: NavOption[];
  clients: NavOption[];
  projects: ProjectOption[];
  assets: AssetItem[];
  counts: {
    total: number;
    plugins: number;
    skills: number;
    shared: number;
    gaps: number;
    antigravity: number;
    codex: number;
    claude: number;
    builtin?: number;
  };
  indexedPathsLabel?: string;
  initialFilter?: {
    project?: string;
    category?: string;
    client?: string;
    query?: string;
  };
}

const I18N: Record<LangCode, Record<string, string>> = {
  en: {
    docTitle: "SkillHub · Skills & Plugins Hub",
    navCategories: "Categories",
    navClients: "Clients",
    sidebarSyncTitle: "Local Sync Active",
    sidebarSyncSub: "AGY · Codex · Claude",
    navBtn: "Menu",
    backBtn: "Back",
    defaultHeaderTitle: "Skills & Plugins",
    matchedSuffix: "matched",
    projectLabel: "Project:",
    allProjects: "All Projects",
    projSearchPlaceholder: "Search projects...",
    projEmpty: "No matching projects",
    refreshBtn: "Refresh",
    syncGapBtn: "Sync Gaps",
    exportBtn: "Export",
    langToggleLabel: "中文",
    langToggleTitle: "Switch to Chinese",
    statRegistry: "Local Registry",
    stat3Clients: "3 Clients",
    statItemsUnit: "items",
    statPlugins: "Plugins",
    statSkills: "Skills",
    statIndexed: "Indexed",
    statShared: "Cross-Client Shared",
    statPlugPlay: "Plug-and-play",
    statActiveProj: "Active Projects",
    statConfigLogs: "Config & Logs",
    statNoProj: "No projects detected",
    statProjHint: "Filter by project at top right",
    statGaps: "Sync Gaps",
    statStatusCheck: "Status check",
    statAllSynced: "All synced",
    statOnlyGaps: "View gaps",
    pillAll: "All",
    pillPlugins: "Plugins",
    pillSkills: "Skills",
    pillGaps: "Has Gaps",
    gridSearchPlaceholder: "Filter plugins, skills, commands, or projects...",
    quickPromptTag: "Quick Prompt",
    copyPromptBtn: "Copy",
    openGuideBtn: "Open Guide →",
    openCardBtn: "Open →",
    emptyGrid: "No matching skills or plugins. Try clearing filters.",
    repoLink: "GitHub Repo",
    openFolderBtn: "Open Folder",
    copyPathBtn: "Copy Path",
    syncTipLabel: "Cross-client tip:",
    copyBtn: "Copy",
    tabGuide: "Usage & Commands",
    tabProjects: "Used in Projects",
    tabNotes: "Tips & Notes",
    copyCmdBtn: "Copy Prompt",
    jumpSessionBtn: "Open Session",
    copySessionBtn: "Copy Session ID",
    openProjBtn: "Open Project",
    emptyProjects: "No static config or session usage found for this project filter.",
    tipsHeading: "Practical Tips",
    emptyTips: "No additional notes.",
    notesHeading: "Personal Notes",
    noteSaving: "Saving...",
    noteSaved: "Saved",
    noteError: "Save failed",
    noteAutoHint: "Auto-saved on input",
    notePlaceholder: "Record preferred flags, constraints, or quick reminders...",
    footerReady: "Ready",
    footerLocalDirs: "Local dirs:",
    footerScannedAt: "Scanned",
    loadingMsg: "Indexing skills and plugins across clients...",
    loadingRescan: "Scanning local plugins and skills...",
    standaloneMsg: "Standalone preview mode (no active desktop host connection).",
    toastCopied: "Copied to clipboard",
    toastCopyFailed: "Copy failed; please copy manually",
    toastCopiedPrompt: "Copied quick prompt",
    toastCopiedPath: "Copied local path",
    toastCopiedCmd: "Copied command to clipboard",
    toastRefreshed: "Updated local asset and project index",
    toastRefreshFail: "Refresh failed; please try again",
    toastOpenedFolder: "Opened folder in file explorer",
    toastSentSession: "Sent session link to conversation",
    toastExported: "Exported selected item cheat sheet",
    toastLangSwitched: "Switched to English",
  },
  zh: {
    docTitle: "SkillHub · 技能与插件看板",
    navCategories: "能力分类",
    navClients: "客户端环境",
    sidebarSyncTitle: "三端本地同步中",
    sidebarSyncSub: "AGY · Codex · Claude",
    navBtn: "目录",
    backBtn: "返回列表",
    defaultHeaderTitle: "插件与技能总览",
    matchedSuffix: "项匹配",
    projectLabel: "项目：",
    allProjects: "全部项目",
    projSearchPlaceholder: "搜索项目名...",
    projEmpty: "无匹配项目",
    refreshBtn: "刷新扫描",
    syncGapBtn: "跨端缺口",
    exportBtn: "导出速查",
    langToggleLabel: "EN",
    langToggleTitle: "Switch to English",
    statRegistry: "本地资产库",
    stat3Clients: "3 个客户端",
    statItemsUnit: "项",
    statPlugins: "插件",
    statSkills: "技能",
    statIndexed: "索引正常",
    statShared: "跨端共享",
    statPlugPlay: "三端即插即用",
    statActiveProj: "活跃项目覆盖",
    statConfigLogs: "配置与历史",
    statNoProj: "暂未发现项目配置",
    statProjHint: "点击右上角项目列表筛选",
    statGaps: "跨端待同步",
    statStatusCheck: "检查状态",
    statAllSynced: "三端均已同步",
    statOnlyGaps: "只看缺口",
    pillAll: "全部",
    pillPlugins: "插件包",
    pillSkills: "独立技能",
    pillGaps: "跨端有缺口",
    gridSearchPlaceholder: "筛选插件、技能、命令或项目...",
    quickPromptTag: "常用口令",
    copyPromptBtn: "复制口令",
    openGuideBtn: "查看使用手册 →",
    openCardBtn: "打开 →",
    emptyGrid: "没有匹配的技能或插件，请调整筛选条件。",
    repoLink: "GitHub 仓库",
    openFolderBtn: "打开目录",
    copyPathBtn: "复制本地路径",
    syncTipLabel: "跨端同步提示：",
    copyBtn: "复制",
    tabGuide: "使用指南与全部命令",
    tabProjects: "哪些项目在使用",
    tabNotes: "实用贴士与个人备忘",
    copyCmdBtn: "复制口令",
    jumpSessionBtn: "打开当时会话",
    copySessionBtn: "复制会话 ID",
    openProjBtn: "打开项目目录",
    emptyProjects: "当前筛选项目下暂无静态配置或历史调用记录。",
    tipsHeading: "实用小贴士",
    emptyTips: "暂无额外注意事项。",
    notesHeading: "个人使用备忘",
    noteSaving: "保存中...",
    noteSaved: "已自动保存",
    noteError: "保存失败",
    noteAutoHint: "输入后自动保存",
    notePlaceholder: "记录常用参数、适用边界或个人顺手指令...",
    footerReady: "已就绪",
    footerLocalDirs: "本地目录：",
    footerScannedAt: "扫描于",
    loadingMsg: "正在索引三端技能与插件...",
    loadingRescan: "正在扫描本地三端插件与技能...",
    standaloneMsg: "当前在独立浏览器预览模式，暂无服务端实时数据。",
    toastCopied: "已复制到剪贴板",
    toastCopyFailed: "复制失败，请手动选中复制",
    toastCopiedPrompt: "已复制首选口令",
    toastCopiedPath: "已复制本地路径",
    toastCopiedCmd: "已复制命令到剪贴板",
    toastRefreshed: "已更新本地插件与项目使用记录",
    toastRefreshFail: "刷新扫描失败，请稍后重试",
    toastOpenedFolder: "已在系统文件管理器中打开目录",
    toastSentSession: "已在对话中发送会话定位入口",
    toastExported: "已导出当前选中项速查文本",
    toastLangSwitched: "已切换为中文界面",
  },
};

const app = new App({ name: "SkillHub", version: "1.0.0" }, {});

let payload: SkillHubPayload | null = null;
let isLoading = true;
let isRefreshing = false;
let mobileNavOpen = false;
let noteSaveState: "" | "saving" | "saved" | "error" = "";
let noteDebounceTimer: ReturnType<typeof setTimeout> | null = null;
let toastTimer: ReturnType<typeof setTimeout> | null = null;
let lastAnnouncement = "";

const state = {
  lang: "en" as LangCode,
  navCategory: "all",
  navClient: "all",
  projectId: "all",
  kindPill: "all" as "all" | "plugin" | "skill" | "gap",
  search: "",
  selectedId: "",
  viewMode: "grid" as "grid" | "detail",
  detailTab: "guide" as "guide" | "projects" | "notes",
  dropdownOpen: false,
  projectSearch: "",
};

function t(key: string): string {
  return I18N[state.lang]?.[key] ?? I18N.en[key] ?? key;
}

function $(id: string): HTMLElement | null {
  return document.getElementById(id);
}

function escapeHtml(raw: unknown): string {
  return String(raw ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function showToast(msg: string) {
  const toastEl = $("toast");
  if (!toastEl) return;
  let text = msg;
  if (text === lastAnnouncement) {
    text += "\u00A0";
  }
  lastAnnouncement = msg;
  toastEl.textContent = text;
  toastEl.setAttribute("data-visible", "true");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.setAttribute("data-visible", "false");
  }, 1800);
}

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    field.remove();
    previousFocus?.focus?.({ preventScroll: true });
  }
}

async function copyText(text: string, msg = t("toastCopied")) {
  const val = String(text ?? "").trim();
  if (!val) return;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(val);
      showToast(msg);
      return;
    }
  } catch {
    // 沙盒权限受限时降级
  }
  if (legacyCopy(val)) {
    showToast(msg);
  } else {
    showToast(t("toastCopyFailed"));
  }
}

function applyHostContext(ctx: any) {
  if (!ctx) return;
  if (ctx.theme) applyDocumentTheme(ctx.theme);
  if (ctx.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
}

function matchesAsset(item: AssetItem): boolean {
  if (state.navCategory !== "all" && item.category !== state.navCategory) return false;
  if (state.navClient === "shared") {
    if (!item.shared) return false;
  } else if (state.navClient !== "all") {
    const c = item.clients.find((x) => x.key === state.navClient);
    if (!c || !c.ok) return false;
  }
  if (state.projectId !== "all" && !item.projects[state.projectId]) return false;
  if (state.kindPill === "plugin" && item.kind !== "plugin") return false;
  if (state.kindPill === "skill" && item.kind !== "skill") return false;
  if (state.kindPill === "gap" && item.badgeType !== "amber") return false;
  if (state.search.trim()) {
    const q = state.search.trim().toLowerCase();
    const hay = [
      item.id,
      item.name,
      item.slug,
      item.summary,
      item.quickCmd,
      item.localPath,
      ...Object.keys(item.projects),
      ...item.skillGroups.flatMap((g) => g.items.map((i) => `${i.title} ${i.code} ${i.cmd}`)),
    ]
      .join(" ")
      .toLowerCase();
    if (!hay.includes(q)) return false;
  }
  return true;
}

function renderChromeText() {
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.title = t("docTitle");

  const setText = (id: string, val: string) => {
    const el = $(id);
    if (el) el.textContent = val;
  };
  setText("navCatHeading", t("navCategories"));
  setText("navCliHeading", t("navClients"));
  setText("sidebarSyncTitle", t("sidebarSyncTitle"));
  setText("sidebarSyncSub", t("sidebarSyncSub"));
  setText("mobileNavToggle", t("navBtn"));
  setText("backToListLabel", t("backBtn"));
  setText("projectLabel", t("projectLabel"));
  setText("refreshBtnLabel", t("refreshBtn"));
  setText("syncCheckBtn", t("syncGapBtn"));
  setText("copyGuideBtn", t("exportBtn"));

  const langBtn = $("langToggleBtn");
  if (langBtn) {
    langBtn.textContent = t("langToggleLabel");
    langBtn.title = t("langToggleTitle");
  }
  const projSearch = $("projectSearchInput") as HTMLInputElement | null;
  if (projSearch) projSearch.placeholder = t("projSearchPlaceholder");
}

function renderSidebar() {
  if (!payload) return;
  const catList = $("navCategoryList");
  const cliList = $("navClientList");
  if (!catList || !cliList) return;

  catList.innerHTML = payload.categories
    .map((cat) => {
      const active = state.navCategory === cat.id;
      const count =
        cat.id === "all"
          ? payload!.assets.length
          : payload!.assets.filter((a) => a.category === cat.id).length;
      return `
        <button type="button" data-nav-cat="${escapeHtml(cat.id)}" data-active="${active}" class="omni-nav-item">
          <span class="nav-item-main">
            <svg class="nav-icon ${active ? "is-active" : ""}" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>
            <span class="truncate">${escapeHtml(cat.label)}</span>
          </span>
          <span class="nav-count">${count}</span>
        </button>
      `;
    })
    .join("");

  cliList.innerHTML = payload.clients
    .map((cli) => {
      const active = state.navClient === cli.id;
      let count = payload!.assets.length;
      if (cli.id === "shared") count = payload!.counts.shared;
      else if (cli.id === "antigravity") count = payload!.counts.antigravity;
      else if (cli.id === "codex") count = payload!.counts.codex;
      else if (cli.id === "claude") count = payload!.counts.claude;
      return `
        <button type="button" data-nav-cli="${escapeHtml(cli.id)}" data-active="${active}" class="omni-nav-item">
          <span class="nav-item-main">
            <svg class="nav-icon ${active ? "is-active" : ""}" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 17l6-6-6-6"/><path d="M12 19h8"/></svg>
            <span class="truncate">${escapeHtml(cli.label)}</span>
          </span>
          <span class="nav-count">${count}</span>
        </button>
      `;
    })
    .join("");
}

function renderProjectPicker() {
  if (!payload) return;
  const projects = payload.projects;
  const current = projects.find((p) => p.id === state.projectId) || projects[0];
  const textEl = $("projectPickerText");
  if (textEl && current) {
    textEl.textContent =
      current.id === "all"
        ? `${t("allProjects")} (${Math.max(0, projects.length - 1)})`
        : current.name;
  }

  const listEl = $("projectDropdownList");
  if (!listEl) return;
  const q = state.projectSearch.trim().toLowerCase();
  const filtered = projects.filter(
    (p) => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q)
  );

  listEl.innerHTML = filtered.length
    ? filtered
        .map((p) => {
          const active = p.id === state.projectId;
          return `
            <button type="button" data-pick-proj="${escapeHtml(p.id)}" class="proj-option ${active ? "is-active" : ""}">
              <span class="truncate">${escapeHtml(p.name)}</span>
              <span class="proj-option-count">${p.count}</span>
            </button>
          `;
        })
        .join("")
    : `<div class="proj-empty">${escapeHtml(t("projEmpty"))}</div>`;
}

function renderFooter() {
  if (!payload) return;
  const c = payload.counts;
  const fLeft = $("footerLeft");
  const fMid = $("footerMiddle");
  const fRight = $("footerRight");
  if (fLeft) {
    const timeStr = payload.generatedAt
      ? new Date(payload.generatedAt).toTimeString().slice(0, 8)
      : "";
    fLeft.textContent = `${t("footerReady")} · ${c.total} ${t("statItemsUnit")}${timeStr ? ` · ${t("footerScannedAt")} ${timeStr}` : ""}`;
  }
  if (fMid && payload.indexedPathsLabel) {
    fMid.textContent = `${t("footerLocalDirs")} ${payload.indexedPathsLabel}`;
  }
  if (fRight) {
    fRight.textContent = `AGY ${c.antigravity} · Codex ${c.codex} · Claude ${c.claude}`;
  }
}

function renderGridWorkspace() {
  const scrollEl = $("workspaceScroll");
  if (!scrollEl || !payload) return;

  const visible = payload.assets.filter(matchesAsset);
  if (!visible.some((a) => a.id === state.selectedId)) {
    state.selectedId = visible.length > 0 ? visible[0].id : "";
  }
  const selectedItem = payload.assets.find((a) => a.id === state.selectedId);

  const catTitle =
    payload.categories.find((c) => c.id === state.navCategory)?.label || t("defaultHeaderTitle");
  const titleEl = $("headerTitle");
  const badgeEl = $("headerBadgeText");
  const backBtn = $("backToListBtn");
  if (titleEl) titleEl.textContent = catTitle;
  if (badgeEl) badgeEl.textContent = `${visible.length} ${t("matchedSuffix")}`;
  if (backBtn) backBtn.classList.add("hidden");

  const c = payload.counts;
  const topProjects = payload.projects.filter((p) => p.id !== "all").slice(0, 2);
  const gapAsset = payload.assets.find((a) => a.badgeType === "amber");

  const statsRow = `
    <div class="stats-grid">
      <div class="omni-card stat-card">
        <div class="stat-top">
          <span>${escapeHtml(t("statRegistry"))}</span>
          <span>${escapeHtml(t("stat3Clients"))}</span>
        </div>
        <div class="stat-val">${c.total} ${escapeHtml(t("statItemsUnit"))}</div>
        <div class="stat-bottom">
          <span>${escapeHtml(t("statPlugins"))} ${c.plugins} · ${escapeHtml(t("statSkills"))} ${c.skills}</span>
          <span class="stat-ok">${escapeHtml(t("statIndexed"))}</span>
        </div>
      </div>

      <div class="omni-card stat-card">
        <div class="stat-top">
          <span>${escapeHtml(t("statShared"))}</span>
          <span class="mono">~/.agents/skills</span>
        </div>
        <div class="stat-val">${c.shared} ${escapeHtml(t("statItemsUnit"))}</div>
        <div class="stat-bottom">
          <span>${escapeHtml(t("statPlugPlay"))}</span>
          <span>AGY · Codex · Claude</span>
        </div>
      </div>

      <div class="omni-card stat-card">
        <div class="stat-top">
          <span>${escapeHtml(t("statActiveProj"))}</span>
          <span>${escapeHtml(t("statConfigLogs"))}</span>
        </div>
        <div class="stat-proj-list">
          ${
            topProjects.length
              ? topProjects
                  .map(
                    (p) => `
                  <div class="stat-proj-row">
                    <span class="stat-proj-name truncate">${escapeHtml(p.name)}</span>
                    <span class="stat-proj-cnt">${p.count} ${escapeHtml(t("statItemsUnit"))}</span>
                  </div>
                `
                  )
                  .join("")
              : `<div class="stat-proj-row"><span class="stat-proj-name">${escapeHtml(t("statNoProj"))}</span></div>`
          }
        </div>
        <div class="stat-hint">${escapeHtml(t("statProjHint"))}</div>
      </div>

      <div class="omni-card stat-card">
        <div class="stat-top">
          <span>${escapeHtml(t("statGaps"))}</span>
          <span>${escapeHtml(t("statStatusCheck"))}</span>
        </div>
        <div class="stat-val">${c.gaps} ${escapeHtml(t("statItemsUnit"))}</div>
        <div class="stat-bottom">
          <span class="truncate">${gapAsset ? escapeHtml(`${gapAsset.id} · ${gapAsset.badgeText}`) : escapeHtml(t("statAllSynced"))}</span>
          <button type="button" id="quickFilterGap" class="link-action">${escapeHtml(t("statOnlyGaps"))}</button>
        </div>
      </div>
    </div>
  `;

  const filterBar = `
    <div class="filter-bar">
      <div class="pill-group">
        <button type="button" data-kind="all" data-active="${state.kindPill === "all"}" class="omni-pill">${escapeHtml(t("pillAll"))}</button>
        <button type="button" data-kind="plugin" data-active="${state.kindPill === "plugin"}" class="omni-pill">${escapeHtml(t("pillPlugins"))}</button>
        <button type="button" data-kind="skill" data-active="${state.kindPill === "skill"}" class="omni-pill">${escapeHtml(t("pillSkills"))}</button>
        <button type="button" data-kind="gap" data-active="${state.kindPill === "gap"}" class="omni-pill">${escapeHtml(t("pillGaps"))}</button>
      </div>

      <div class="search-wrap">
        <input
          id="gridSearchInput"
          type="text"
          value="${escapeHtml(state.search)}"
          placeholder="${escapeHtml(t("gridSearchPlaceholder"))}"
          class="search-input"
        />
        <svg class="search-icon" width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      </div>
    </div>
  `;

  const activeStrip = selectedItem
    ? `
      <div class="omni-card active-strip">
        <div class="active-strip-left">
          <span class="strip-title">${escapeHtml(selectedItem.name)}</span>
          <span class="strip-tag">${escapeHtml(t("quickPromptTag"))}</span>
          <span class="mono strip-cmd truncate">${escapeHtml(selectedItem.quickCmd)}</span>
        </div>
        <div class="active-strip-actions">
          <button type="button" id="stripCopyBtn" class="omni-btn btn-sm">${escapeHtml(t("copyPromptBtn"))}</button>
          <button type="button" id="stripOpenBtn" class="omni-btn-green">${escapeHtml(t("openGuideBtn"))}</button>
        </div>
      </div>
    `
    : "";

  const cardsGrid = visible.length
    ? `
      <div class="cards-grid">
        ${visible
          .map((item) => {
            const selected = item.id === state.selectedId;
            const badgeClass = item.badgeType === "amber" ? "omni-badge-amber" : "omni-badge-teal";
            const actionArea = selected
              ? `
                <div class="card-actions">
                  <button type="button" data-open-id="${escapeHtml(item.id)}" class="omni-btn-green">${escapeHtml(t("openCardBtn"))}</button>
                  <button type="button" data-copy-quick="${encodeURIComponent(item.quickCmd)}" title="${escapeHtml(t("copyPromptBtn"))}" aria-label="${escapeHtml(t("copyPromptBtn"))} ${escapeHtml(item.name)}" class="omni-btn btn-xs">•••</button>
                </div>
              `
              : `<span class="${badgeClass}">${escapeHtml(item.badgeText)}</span>`;

            return `
              <div class="omni-card asset-card" data-card-id="${escapeHtml(item.id)}" data-selected="${selected}">
                <div>
                  <div class="card-top">
                    <div class="card-title-wrap">
                      <div class="card-title truncate">${escapeHtml(item.name)}</div>
                      <div class="mono card-slug truncate">${escapeHtml(item.slug)}</div>
                    </div>
                    ${actionArea}
                  </div>

                  <div class="card-meta">
                    <span>${escapeHtml(item.metaLeft)}</span>
                    <span class="card-meta-right">${escapeHtml(item.metaRight)}</span>
                  </div>
                </div>

                <p class="card-summary">${escapeHtml(item.summary)}</p>
              </div>
            `;
          })
          .join("")}
      </div>
    `
    : `<div class="omni-card empty-box">${escapeHtml(t("emptyGrid"))}</div>`;

  scrollEl.innerHTML = statsRow + filterBar + activeStrip + cardsGrid;

  const searchEl = $("gridSearchInput") as HTMLInputElement | null;
  if (searchEl) {
    searchEl.addEventListener("input", (e) => {
      const target = e.target as HTMLInputElement;
      state.search = target.value;
      const pos = target.selectionStart ?? state.search.length;
      renderGridWorkspace();
      const next = $("gridSearchInput") as HTMLInputElement | null;
      if (next) {
        next.focus();
        next.setSelectionRange(pos, pos);
      }
    });
  }
}

function renderDetailWorkspace() {
  const scrollEl = $("workspaceScroll");
  if (!scrollEl || !payload) return;
  const item = payload.assets.find((a) => a.id === state.selectedId);
  if (!item) {
    state.viewMode = "grid";
    renderGridWorkspace();
    return;
  }

  const titleEl = $("headerTitle");
  const badgeEl = $("headerBadgeText");
  const backBtn = $("backToListBtn");
  if (titleEl) titleEl.textContent = item.name;
  if (badgeEl) badgeEl.textContent = item.kindLabel;
  if (backBtn) backBtn.classList.remove("hidden");

  const projEntries = Object.entries(item.projects);
  const visibleProjects =
    state.projectId === "all"
      ? projEntries
      : projEntries.filter(([name]) => name === state.projectId);

  const sepChar = state.lang === "zh" ? "：" : ": ";
  const clientsBar = item.clients
    .map(
      (c) => `
      <span class="client-status-item ${c.ok ? "is-ok" : "is-missing"}">
        <span class="status-dot ${c.ok ? "is-ok" : ""}"></span>
        ${escapeHtml(c.name)}${sepChar}${escapeHtml(c.label)}
      </span>
    `
    )
    .join(`<span class="status-sep">|</span>`);

  const topInfoCard = `
    <div class="omni-card detail-top-card">
      <div class="detail-top-head">
        <div class="detail-title-col">
          <div class="detail-title-row">
            <h2 class="detail-title">${escapeHtml(item.name)}</h2>
            <span class="${item.badgeType === "amber" ? "omni-badge-amber" : "omni-badge-teal"}">${escapeHtml(item.badgeText)}</span>
          </div>
          <p class="detail-summary">${escapeHtml(item.summary)}</p>
        </div>
        <div class="detail-head-actions">
          ${item.repoUrl ? `<a href="${escapeHtml(item.repoUrl)}" target="_blank" rel="noopener noreferrer" class="omni-btn no-underline">${escapeHtml(t("repoLink"))}</a>` : ""}
          ${item.localPath ? `<button type="button" id="detailOpenFolderBtn" class="omni-btn">${escapeHtml(t("openFolderBtn"))}</button>` : ""}
          ${item.localPath ? `<button type="button" id="detailCopyPathBtn" class="omni-btn">${escapeHtml(t("copyPathBtn"))}</button>` : ""}
        </div>
      </div>

      <div class="detail-clients-bar">
        <div class="detail-clients-list">${clientsBar}</div>
        ${item.localPath ? `<span class="mono detail-local-path">${escapeHtml(item.localPath)}</span>` : ""}
      </div>

      ${
        item.installCmd
          ? `
        <div class="install-cmd-box">
          <div class="install-cmd-text">
            <span class="install-cmd-label">${escapeHtml(t("syncTipLabel"))} </span>
            <span class="mono">${escapeHtml(item.installCmd)}</span>
          </div>
          <button type="button" data-copy-cmd="${encodeURIComponent(item.installCmd)}" class="omni-btn btn-sm">${escapeHtml(t("copyBtn"))}</button>
        </div>
      `
          : ""
      }
    </div>
  `;

  const caps: any = app.getHostCapabilities?.() || {};
  const canJumpAgySession = Boolean(caps.message);

  let inner = "";
  if (state.detailTab === "guide") {
    inner = `
      <div class="principle-box">
        <h3 class="section-heading">${escapeHtml(item.principleTitle)}</h3>
        <p class="section-para">${escapeHtml(item.principleSummary)}</p>
      </div>

      <div class="skill-groups-wrap">
        ${item.skillGroups
          .map(
            (g) => `
          <div>
            <h3 class="group-heading">${escapeHtml(g.title)}</h3>
            <div class="group-table">
              ${g.items
                .map(
                  (sk) => `
                <div class="group-row">
                  <div class="group-row-head">
                    <div class="group-row-title-wrap">
                      <span class="group-row-title">${escapeHtml(sk.title)}</span>
                      <span class="mono code-chip">${escapeHtml(sk.code)}</span>
                    </div>
                    <button type="button" data-copy-cmd="${encodeURIComponent(sk.cmd)}" class="omni-btn btn-xs">${escapeHtml(t("copyCmdBtn"))}</button>
                  </div>
                  <p class="group-row-desc">${escapeHtml(sk.desc)}</p>
                  <div class="mono cmd-preview">${escapeHtml(sk.cmd)}</div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  } else if (state.detailTab === "projects") {
    inner = visibleProjects.length
      ? `
      <div class="group-table">
        ${visibleProjects
          .map(([name, info]) => {
            const session = info.session || "";
            const isAgySession = Boolean(session && !session.startsWith("codex:"));
            let actionBtn = "";
            if (isAgySession && canJumpAgySession) {
              actionBtn = `<button type="button" data-session="${escapeHtml(session)}" data-proj-name="${escapeHtml(name)}" class="omni-btn btn-link-blue">${escapeHtml(t("jumpSessionBtn"))}</button>`;
            } else if (session) {
              actionBtn = `<button type="button" data-copy-session="${escapeHtml(session)}" class="omni-btn btn-link-blue">${escapeHtml(t("copySessionBtn"))}</button>`;
            } else if (info.projectRoot) {
              actionBtn = `<button type="button" data-open-folder="${escapeHtml(info.projectRoot)}" class="omni-btn btn-link-blue">${escapeHtml(t("openProjBtn"))}</button>`;
            }
            return `
              <div class="proj-usage-row">
                <div class="proj-usage-info">
                  <div class="proj-usage-head">
                    <span class="proj-usage-name">${escapeHtml(name)}</span>
                    ${info.date ? `<span class="proj-usage-date">${escapeHtml(info.date)}</span>` : ""}
                    ${info.client ? `<span class="code-chip">${escapeHtml(info.client)}</span>` : ""}
                    ${info.source ? `<span class="code-chip">${escapeHtml(info.source)}</span>` : ""}
                  </div>
                  <div class="proj-usage-desc">${escapeHtml(info.detail)}</div>
                </div>
                ${actionBtn}
              </div>
            `;
          })
          .join("")}
      </div>
    `
      : `<div class="empty-tab-box">${escapeHtml(t("emptyProjects"))}</div>`;
  } else {
    const saveBadgeText =
      noteSaveState === "saving"
        ? t("noteSaving")
        : noteSaveState === "saved"
          ? t("noteSaved")
          : noteSaveState === "error"
            ? t("noteError")
            : t("noteAutoHint");
    inner = `
      <div class="notes-wrap">
        <div>
          <h3 class="group-heading">${escapeHtml(t("tipsHeading"))}</h3>
          ${
            item.tips.length
              ? `
            <ul class="tips-list">
              ${item.tips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join("")}
            </ul>
          `
              : `<div class="empty-note-hint">${escapeHtml(t("emptyTips"))}</div>`
          }
        </div>
        <div>
          <div class="note-label-row">
            <h3 class="group-heading" style="margin:0">${escapeHtml(t("notesHeading"))}</h3>
            <span id="noteSaveHint" class="note-save-hint">${escapeHtml(saveBadgeText)}</span>
          </div>
          <textarea
            id="detailNoteInput"
            rows="4"
            placeholder="${escapeHtml(t("notePlaceholder"))}"
            class="note-textarea"
          >${escapeHtml(item.note)}</textarea>
        </div>
      </div>
    `;
  }

  const projTabTitle =
    state.lang === "zh"
      ? `${t("tabProjects")}（${visibleProjects.length}）`
      : `${t("tabProjects")} (${visibleProjects.length})`;

  const tabsBar = `
    <div class="omni-card detail-tabs-card">
      <div class="detail-tabs-nav">
        <button type="button" data-detail-tab="guide" data-active="${state.detailTab === "guide"}" class="detail-tab">${escapeHtml(t("tabGuide"))}</button>
        <button type="button" data-detail-tab="projects" data-active="${state.detailTab === "projects"}" class="detail-tab">${escapeHtml(projTabTitle)}</button>
        <button type="button" data-detail-tab="notes" data-active="${state.detailTab === "notes"}" class="detail-tab">${escapeHtml(t("tabNotes"))}</button>
      </div>
      <div id="detailTabContent">${inner}</div>
    </div>
  `;

  scrollEl.innerHTML = topInfoCard + tabsBar;

  const noteInput = $("detailNoteInput") as HTMLTextAreaElement | null;
  if (noteInput) {
    noteInput.addEventListener("input", (e) => {
      const nextVal = (e.target as HTMLTextAreaElement).value;
      item.note = nextVal;
      noteSaveState = "saving";
      const hint = $("noteSaveHint");
      if (hint) hint.textContent = t("noteSaving");
      if (noteDebounceTimer) clearTimeout(noteDebounceTimer);
      noteDebounceTimer = setTimeout(() => {
        void persistNote(item.id, nextVal);
      }, 420);
    });
  }
}

async function persistNote(assetId: string, note: string) {
  try {
    await app.callServerTool({
      name: "save_asset_note",
      arguments: { assetId, note },
    });
    noteSaveState = "saved";
  } catch {
    noteSaveState = "error";
  }
  const hint = $("noteSaveHint");
  if (hint) {
    hint.textContent =
      noteSaveState === "saved"
        ? t("noteSaved")
        : noteSaveState === "error"
          ? t("noteError")
          : "";
  }
}

function renderLoadingState(message = t("loadingMsg")) {
  const scrollEl = $("workspaceScroll");
  if (!scrollEl) return;
  scrollEl.innerHTML = `
    <div class="omni-card empty-box">
      <div class="spinner"></div>
      <div style="margin-top:8px">${escapeHtml(message)}</div>
    </div>
  `;
}

function render() {
  renderChromeText();
  if (isLoading && !payload) {
    renderLoadingState();
    return;
  }
  const sidebar = $("omniSidebar");
  if (sidebar) {
    sidebar.setAttribute("data-mobile-open", String(mobileNavOpen));
  }
  renderSidebar();
  renderProjectPicker();
  renderFooter();
  if (state.viewMode === "detail") {
    renderDetailWorkspace();
  } else {
    renderGridWorkspace();
  }
}

async function handleRefresh(forceRefresh = false, overrideLang?: LangCode, persistLang = false) {
  if (isRefreshing) return;
  isRefreshing = true;
  const btn = $("refreshBtn") as HTMLButtonElement | null;
  if (btn) btn.disabled = true;
  const targetLang = overrideLang || state.lang;
  try {
    const res: any = await app.callServerTool({
      name: "refresh_skillhub",
      arguments: { forceRefresh, lang: targetLang, persistLang },
    });
    if (res?.structuredContent) {
      payload = res.structuredContent as SkillHubPayload;
      if (payload.lang === "en" || payload.lang === "zh") {
        state.lang = payload.lang;
      }
      isLoading = false;
      render();
      showToast(overrideLang ? t("toastLangSwitched") : t("toastRefreshed"));
    }
  } catch {
    if (overrideLang && payload) {
      // 独立浏览预览模式：本地切换界面框架文案
      state.lang = overrideLang;
      payload.lang = overrideLang;
      render();
      showToast(t("toastLangSwitched"));
    } else {
      showToast(t("toastRefreshFail"));
    }
  } finally {
    isRefreshing = false;
    if (btn) btn.disabled = false;
  }
}

async function handleOpenFolder(targetPath: string) {
  if (!targetPath) return;
  try {
    const res: any = await app.callServerTool({
      name: "open_local_path",
      arguments: { path: targetPath },
    });
    if (res?.structuredContent?.opened) {
      showToast(t("toastOpenedFolder"));
    } else {
      await copyText(targetPath, t("toastCopiedPath"));
    }
  } catch {
    await copyText(targetPath, t("toastCopiedPath"));
  }
}

async function handleOpenSession(sessionId: string, projectName: string) {
  const caps: any = app.getHostCapabilities?.() || {};
  if (caps.message) {
    try {
      const msgText =
        state.lang === "zh"
          ? `请定位并打开与「${projectName}」相关的历史会话：[会话 ${sessionId.slice(0, 8)}](conversation://${sessionId})`
          : `Locate and open session for "${projectName}": [Session ${sessionId.slice(0, 8)}](conversation://${sessionId})`;
      await app.sendMessage({
        role: "user",
        content: [{ type: "text", text: msgText }],
      });
      showToast(t("toastSentSession"));
      return;
    } catch {
      // 回退复制
    }
  }
  await copyText(sessionId, `${sessionId.slice(0, 12)}`);
}

async function handleExportGuide() {
  if (!payload) return;
  const selected = payload.assets.find((a) => a.id === state.selectedId);
  const text = selected
    ? state.lang === "zh"
      ? `${selected.name}\n常用口令：${selected.quickCmd}\n本地路径：${selected.localPath}\n三端状态：${selected.clients.map((c) => `${c.name}(${c.label})`).join(" | ")}`
      : `${selected.name}\nQuick Prompt: ${selected.quickCmd}\nLocal Path: ${selected.localPath}\nClients: ${selected.clients.map((c) => `${c.name} (${c.label})`).join(" | ")}`
    : `SkillHub: ${payload.counts.total} items`;
  await copyText(text, t("toastExported"));
}

function applyIncomingPayload(incoming: SkillHubPayload) {
  payload = incoming;
  if (incoming.lang === "en" || incoming.lang === "zh") {
    state.lang = incoming.lang;
  }
  isLoading = false;
  const initF = incoming.initialFilter;
  if (initF) {
    if (initF.category && ["all", "design_review", "workspace_ops", "media_content", "ui_debug"].includes(initF.category)) {
      state.navCategory = initF.category;
    }
    if (initF.client && ["all", "antigravity", "codex", "claude", "shared"].includes(initF.client)) {
      state.navClient = initF.client;
    }
    if (initF.query) state.search = initF.query;
    if (initF.project) {
      const hit = incoming.projects.find(
        (p) => p.id.toLowerCase() === initF.project!.toLowerCase() || p.name.toLowerCase() === initF.project!.toLowerCase()
      );
      if (hit) state.projectId = hit.id;
    }
  }
  render();
}

document.addEventListener("click", (ev) => {
  const target = ev.target as HTMLElement | null;
  if (!target) return;

  const navCatBtn = target.closest("[data-nav-cat]") as HTMLElement | null;
  if (navCatBtn) {
    state.navCategory = navCatBtn.dataset.navCat || "all";
    state.viewMode = "grid";
    mobileNavOpen = false;
    render();
    return;
  }

  const navCliBtn = target.closest("[data-nav-cli]") as HTMLElement | null;
  if (navCliBtn) {
    state.navClient = navCliBtn.dataset.navCli || "all";
    state.viewMode = "grid";
    mobileNavOpen = false;
    render();
    return;
  }

  const pickProjBtn = target.closest("[data-pick-proj]") as HTMLElement | null;
  if (pickProjBtn) {
    state.projectId = pickProjBtn.dataset.pickProj || "all";
    state.dropdownOpen = false;
    $("projectDropdown")?.classList.add("hidden");
    render();
    return;
  }

  if (target.closest("#quickFilterGap")) {
    state.kindPill = state.kindPill === "gap" ? "all" : "gap";
    renderGridWorkspace();
    return;
  }

  const kindBtn = target.closest("[data-kind]") as HTMLElement | null;
  if (kindBtn) {
    state.kindPill = (kindBtn.dataset.kind || "all") as typeof state.kindPill;
    renderGridWorkspace();
    return;
  }

  if (target.closest("#stripCopyBtn")) {
    const item = payload?.assets.find((a) => a.id === state.selectedId);
    if (item) void copyText(item.quickCmd, t("toastCopiedPrompt"));
    return;
  }

  if (target.closest("#stripOpenBtn")) {
    state.viewMode = "detail";
    noteSaveState = "";
    render();
    return;
  }

  const openBtn = target.closest("[data-open-id]") as HTMLElement | null;
  if (openBtn) {
    state.selectedId = openBtn.dataset.openId || "";
    state.viewMode = "detail";
    noteSaveState = "";
    render();
    return;
  }

  const copyQuickBtn = target.closest("[data-copy-quick]") as HTMLElement | null;
  if (copyQuickBtn) {
    void copyText(decodeURIComponent(copyQuickBtn.dataset.copyQuick || ""), t("toastCopiedPrompt"));
    return;
  }

  const cardEl = target.closest("[data-card-id]") as HTMLElement | null;
  if (cardEl) {
    state.selectedId = cardEl.dataset.cardId || "";
    renderGridWorkspace();
    return;
  }

  if (target.closest("#detailCopyPathBtn")) {
    const item = payload?.assets.find((a) => a.id === state.selectedId);
    if (item) void copyText(item.localPath, t("toastCopiedPath"));
    return;
  }

  if (target.closest("#detailOpenFolderBtn")) {
    const item = payload?.assets.find((a) => a.id === state.selectedId);
    if (item?.localPath) void handleOpenFolder(item.localPath);
    return;
  }

  const detailTabBtn = target.closest("[data-detail-tab]") as HTMLElement | null;
  if (detailTabBtn) {
    state.detailTab = (detailTabBtn.dataset.detailTab || "guide") as typeof state.detailTab;
    renderDetailWorkspace();
    return;
  }

  const copyCmdBtn = target.closest("[data-copy-cmd]") as HTMLElement | null;
  if (copyCmdBtn) {
    void copyText(decodeURIComponent(copyCmdBtn.dataset.copyCmd || ""), t("toastCopiedCmd"));
    return;
  }

  const sessBtn = target.closest("[data-session]") as HTMLElement | null;
  if (sessBtn) {
    void handleOpenSession(sessBtn.dataset.session || "", sessBtn.dataset.projName || "");
    return;
  }

  const copySessBtn = target.closest("[data-copy-session]") as HTMLElement | null;
  if (copySessBtn) {
    const sid = copySessBtn.dataset.copySession || "";
    void copyText(sid, sid);
    return;
  }

  const openFolderBtn = target.closest("[data-open-folder]") as HTMLElement | null;
  if (openFolderBtn) {
    void handleOpenFolder(openFolderBtn.dataset.openFolder || "");
    return;
  }

  if (state.dropdownOpen && !target.closest("#projectPickerWrap")) {
    state.dropdownOpen = false;
    $("projectDropdown")?.classList.add("hidden");
  }
  if (mobileNavOpen && !target.closest("#omniSidebar") && !target.closest("#mobileNavToggle")) {
    mobileNavOpen = false;
    $("omniSidebar")?.setAttribute("data-mobile-open", "false");
  }
});

document.addEventListener("dblclick", (ev) => {
  const target = ev.target as HTMLElement | null;
  const cardEl = target?.closest("[data-card-id]") as HTMLElement | null;
  if (cardEl && !target?.closest("button")) {
    state.selectedId = cardEl.dataset.cardId || "";
    state.viewMode = "detail";
    noteSaveState = "";
    render();
  }
});

$("backToListBtn")?.addEventListener("click", () => {
  state.viewMode = "grid";
  render();
});

$("mobileNavToggle")?.addEventListener("click", (e) => {
  e.stopPropagation();
  mobileNavOpen = !mobileNavOpen;
  $("omniSidebar")?.setAttribute("data-mobile-open", String(mobileNavOpen));
});

$("projectPickerBtn")?.addEventListener("click", (e) => {
  e.stopPropagation();
  state.dropdownOpen = !state.dropdownOpen;
  $("projectDropdown")?.classList.toggle("hidden", !state.dropdownOpen);
  if (state.dropdownOpen) ($("projectSearchInput") as HTMLInputElement | null)?.focus();
});

$("projectSearchInput")?.addEventListener("input", (e) => {
  state.projectSearch = (e.target as HTMLInputElement).value;
  renderProjectPicker();
});

$("refreshBtn")?.addEventListener("click", () => {
  void handleRefresh(false);
});

$("syncCheckBtn")?.addEventListener("click", () => {
  state.viewMode = "grid";
  state.kindPill = "gap";
  render();
});

$("copyGuideBtn")?.addEventListener("click", () => {
  void handleExportGuide();
});

$("langToggleBtn")?.addEventListener("click", () => {
  const nextLang: LangCode = state.lang === "en" ? "zh" : "en";
  void handleRefresh(false, nextLang, true);
});

app.ontoolinput = () => {
  if (!payload) renderLoadingState(t("loadingRescan"));
};

app.ontoolresult = (result: any) => {
  if (result?.structuredContent?.assets) {
    applyIncomingPayload(result.structuredContent as SkillHubPayload);
  }
};

app.onhostcontextchanged = (ctx: any) => {
  applyHostContext(ctx);
};

async function init() {
  renderChromeText();
  renderLoadingState();
  const win = window as any;
  if (win.__SKILLHUB_INITIAL_DATA__) {
    applyIncomingPayload(win.__SKILLHUB_INITIAL_DATA__ as SkillHubPayload);
    return;
  }

  try {
    await app.connect();
    const ctx = app.getHostContext();
    applyHostContext(ctx);
    setTimeout(() => {
      if (!payload && !isRefreshing) {
        void handleRefresh(false);
      }
    }, 240);
  } catch {
    if (!payload) {
      renderLoadingState(t("standaloneMsg"));
    }
  }
}

void init();
