/**
 * 能力分类定义、双语内置速查卡字典（默认英文 en，支持 zh）与自动分类推理
 */

export const NAV_CATEGORIES_BY_LANG = {
  en: [
    { id: "all", label: "All Assets" },
    { id: "design_review", label: "Design & Review" },
    { id: "workspace_ops", label: "Workspace & Ops" },
    { id: "media_content", label: "Media & Social" },
    { id: "ui_debug", label: "UI & Debugging" },
  ],
  zh: [
    { id: "all", label: "全部资产" },
    { id: "design_review", label: "方案设计与评审" },
    { id: "workspace_ops", label: "项目与效率看板" },
    { id: "media_content", label: "视频与社媒创作" },
    { id: "ui_debug", label: "界面与页面调试" },
  ],
};

export const NAV_CLIENTS_BY_LANG = {
  en: [
    { id: "all", label: "All Clients" },
    { id: "antigravity", label: "Antigravity" },
    { id: "codex", label: "Codex" },
    { id: "claude", label: "Claude" },
    { id: "shared", label: "Shared (~/.agents)" },
  ],
  zh: [
    { id: "all", label: "全部客户端" },
    { id: "antigravity", label: "Antigravity" },
    { id: "codex", label: "Codex" },
    { id: "claude", label: "Claude" },
    { id: "shared", label: "三端共享" },
  ],
};

export const NAV_CATEGORIES = NAV_CATEGORIES_BY_LANG.en;
export const NAV_CLIENTS = NAV_CLIENTS_BY_LANG.en;

export function getNavCategories(lang = "en") {
  return NAV_CATEGORIES_BY_LANG[lang === "zh" ? "zh" : "en"];
}

export function getNavClients(lang = "en") {
  return NAV_CLIENTS_BY_LANG[lang === "zh" ? "zh" : "en"];
}

/**
 * 常见高频插件与技能的双语结构化速查卡字典。
 */
export const BUILTIN_GUIDES = {
  egm: {
    category: "design_review",
    repoUrl: "https://github.com/google/elephant-goldfish-model",
    en: {
      name: "Elephant-Goldfish Model (EGM)",
      summary:
        "Draft specs with full conversation context, then dispatch zero-history reviewer subagents to spot logic gaps and doc-code drift.",
      quickCmd: "Run EGM drift check on the current project docs",
      principleTitle: "Core Principle: Elephant vs. Goldfish",
      principleSummary:
        "The Elephant (main session) retains full business context and tradeoffs; Goldfish reviewers start with zero history to audit designs and source code without blind spots.",
      skillGroups: [
        {
          title: "1. End-to-End Design Workflow",
          items: [
            {
              title: "Brainstorm",
              code: "egm-brainstorm",
              cmd: "/egm:egm-brainstorm <feature description>",
              desc: "Align scope and tradeoffs, then gather fresh-eye critiques into concepts_brief.md.",
            },
            {
              title: "Draft Design Doc",
              code: "egm-draft",
              cmd: "/egm:egm-draft",
              desc: "Draft design_draft.md section by section with checkpoints.",
            },
            {
              title: "Multi-Perspective Review",
              code: "egm-review",
              cmd: "/egm:egm-review docs/designs/xxx.md",
              desc: "Invoke independent reviewers for architecture, minimalism, readiness, and style.",
            },
            {
              title: "Resolve Findings",
              code: "egm-resolve",
              cmd: "/egm:egm-resolve",
              desc: "Triage each critique, decide what to fix or accept, and finalize before coding.",
            },
          ],
        },
        {
          title: "2. Existing Codebase Utilities",
          items: [
            {
              title: "Drift Report",
              code: "egm-drift-report",
              cmd: "Use EGM to check doc-code drift in this repo",
              desc: "Compare repository docs against current implementation to surface stale specs.",
            },
            {
              title: "Bootstrap Directory Docs",
              code: "egm-bootstrap",
              cmd: "/egm:egm-bootstrap",
              desc: "Recursively scan subdirectories and generate module READMEs.",
            },
            {
              title: "Review Loop",
              code: "egm-review-loop",
              cmd: "/egm:egm-review-loop",
              desc: "Run customizable multi-round reviews on any spec or policy document.",
            },
          ],
        },
      ],
      tips: [
        "If slash commands don't trigger directly in desktop UI, natural language prompts like 'Use EGM to check doc drift in docs/' work reliably.",
        "Add 'classify into P1/P2/P3, pass P3 items, max 2 review rounds' to avoid nitpick loops.",
        "Set 'EGM artifact directory: .dev/docs' in AGENTS.md to share outputs across clients.",
      ],
    },
    zh: {
      name: "Elephant-Goldfish Model (EGM)",
      summary:
        "主助手带着完整上下文写方案，再派零历史记忆的独立子智能体评审团查漏洞、查代码与文档漂移。",
      quickCmd: "用 EGM 检查当前项目文档漂移",
      principleTitle: "核心原理：象与金鱼的分工",
      principleSummary:
        "Elephant（大象 / 主会话）保留全部业务决策与项目背景；Goldfish（金鱼 / 独立子智能体）零上下文审文档与源码，避免自己审自己造成的盲区。",
      skillGroups: [
        {
          title: "1. 新功能从零梳理到落地（主流程）",
          items: [
            {
              title: "头脑风暴",
              code: "egm-brainstorm",
              cmd: "/egm:egm-brainstorm <需求描述>",
              desc: "先对齐边界与方案取舍，再派多视角独立评审挑刺，沉淀 concepts_brief.md。",
            },
            {
              title: "起草设计文档",
              code: "egm-draft",
              cmd: "/egm:egm-draft",
              desc: "按章节逐段起草技术方案 design_draft.md，每写完一章停下来确认。",
            },
            {
              title: "多视角设计评审",
              code: "egm-review",
              cmd: "/egm:egm-review docs/designs/xxx.md",
              desc: "调度架构、极简、实现细节、可执行就绪度、可读性等独立角色集中找茬。",
            },
            {
              title: "消化评审意见",
              code: "egm-resolve",
              cmd: "/egm:egm-resolve",
              desc: "逐条过评审意见，拍板改什么、放行什么，定稿后再写代码。",
            },
          ],
        },
        {
          title: "2. 针对已有项目的常用工具",
          items: [
            {
              title: "检查文档与代码漂移",
              code: "egm-drift-report",
              cmd: "用 EGM 检查当前项目文档漂移",
              desc: "比对仓库文档与当前源码，列出代码已改但说明文档未同步的漂移清单。",
            },
            {
              title: "补全代码库目录文档",
              code: "egm-bootstrap",
              cmd: "/egm:egm-bootstrap",
              desc: "按目录递归扫描现有项目，自动生成或更新子模块说明文档。",
            },
            {
              title: "通用文档评审循环",
              code: "egm-review-loop",
              cmd: "/egm:egm-review-loop",
              desc: "针对规范、制度或普通文档，自选评审角色和标准跑多轮评审。",
            },
          ],
        },
      ],
      tips: [
        "如果桌面端敲斜杠命令未直接触发，用大白话说「用 EGM 检查 docs/ 下的文档漂移」最稳。",
        "平时评审顺手附上「按 P1/P2/P3 分级，P3 直接放行，最多复审 2 轮」，避免被细枝末节拖慢进度。",
        "在项目 AGENTS.md 中加上 EGM artifact directory: .dev/docs 可与 Codex 共用输出目录。",
      ],
    },
  },
  "project-progress": {
    category: "workspace_ops",
    en: {
      name: "Project Progress (project-progress)",
      summary:
        "Track work-package delivery status across local repositories, synced with Git main commits and background tasks.",
      quickCmd: "Open the project progress side panel",
      principleTitle: "Workflow & Sync Logic",
      principleSummary:
        "Parses project milestone tables, aligns them with Git main branch history and background task states, and links historical sessions.",
      skillGroups: [
        {
          title: "Main Actions",
          items: [
            {
              title: "Open Progress Board",
              code: "open_project_progress",
              cmd: "Open the project progress side panel",
              desc: "Browse work packages and sub-items indented by stage across projects.",
            },
            {
              title: "Reconcile Pending Merges",
              code: "reconcile",
              cmd: "Check which reviewed packages are waiting to merge into main",
              desc: "Highlight reviewed items not yet merged and flag status mismatches.",
            },
          ],
        },
      ],
      tips: [
        "Requires a milestone markdown table in the repo or registration in ~/.agent-autoloop/devloop/projects.json.",
      ],
    },
    zh: {
      name: "项目进度 (project-progress)",
      summary:
        "汇总所有本地仓库的工作包与子包总进度，实时联动 Git main 提交与中台任务状态，点一下直跳开发会话。",
      quickCmd: "打开项目进度右侧栏面板",
      principleTitle: "核心用途与联动逻辑",
      principleSummary:
        "解析各工作区项目总进度一览表，将阶段交付进度、Git 主干状态和中台后台任务偏差合一展示，并关联历史会话支持直接跳转。",
      skillGroups: [
        {
          title: "主要使用入口",
          items: [
            {
              title: "打开全屏或右侧栏看板",
              code: "open_project_progress",
              cmd: "打开项目进度右侧栏面板",
              desc: "按工作包与子包缩进展示进度，随时在右侧边栏切换项目。",
            },
            {
              title: "核对过审待合条目",
              code: "进度对账",
              cmd: "核对哪些工作包已过审待合入 main",
              desc: "筛出已过审未合入的交付项，并标出与中台状态有差异的工作包。",
            },
          ],
        },
      ],
      tips: [
        "仓库内需存在 docs/00-项目管理/项目总进度一览表.md，或在 ~/.agent-autoloop/devloop/projects.json 中登记。",
      ],
    },
  },
  "quota-dashboard": {
    category: "workspace_ops",
    en: {
      name: "Quota & Usage Dashboard (quota-dashboard)",
      summary:
        "Analyze weekly/5-hour token consumption, model breakdown, cache hit rates, and high-cost sessions.",
      quickCmd: "Open the global quota and usage dashboard",
      principleTitle: "Cost & Cache Diagnostics",
      principleSummary:
        "Aggregates step-level token timestamps and cache read ratios to identify bloated reasoning loops or misrouted heavy models.",
      skillGroups: [
        {
          title: "Main Actions",
          items: [
            {
              title: "Open Quota Dashboard",
              code: "open_quota_dashboard",
              cmd: "Open the global quota and usage dashboard",
              desc: "Inspect weekly, daily, and 5-hour token trends by project and model.",
            },
            {
              title: "Export Weekly Report",
              code: "export_quota_report",
              cmd: "Export this week's AI quota usage report",
              desc: "Generate a Markdown summary for weekly budget reviews.",
            },
          ],
        },
      ],
      tips: ["Review channel breakdown regularly and route routine build/test subagents to lightweight models."],
    },
    zh: {
      name: "额度与流量看板 (quota-dashboard)",
      summary:
        "统计本周与上周同期消耗、5 小时窗口强度、各模型和子智能体渠道拆解，精准排查最耗额度的会话。",
      quickCmd: "打开全局额度与流量看板",
      principleTitle: "核心用途",
      principleSummary:
        "按步骤级时间戳统计多维度额度消耗趋势与缓存命中率，方便定位推理链膨胀和错用重型模型的子任务。",
      skillGroups: [
        {
          title: "主要入口",
          items: [
            {
              title: "打开全局看板",
              code: "open_quota_dashboard",
              cmd: "打开全局额度与流量看板",
              desc: "支持左侧全屏与右侧栏简版，按周/日/项目查看消耗。",
            },
            {
              title: "导出消耗周报",
              code: "export_quota_report",
              cmd: "导出本周 AI 额度消耗周报",
              desc: "生成 Markdown 周报用于每周预算盘点。",
            },
          ],
        },
      ],
      tips: ["定期查看渠道拆解，常规编码与构建子智能体尽量走轻量执行档模型。"],
    },
  },
  "xiaoma-director": {
    category: "media_content",
    en: {
      name: "Director Storyboard & Production (xiaoma-director)",
      summary:
        "Generate shot-by-shot storyboards with timecodes, camera moves, and voiceover across 17 video formats, then export a standalone HTML board.",
      quickCmd: "Use xiaoma-director to plan a 45s product launch storyboard",
      principleTitle: "Production Pipeline",
      principleSummary:
        "Classifies the video format, writes a paced shot list, runs automated pacing checks before rendering frames, and exports a shareable HTML storyboard.",
      skillGroups: [
        {
          title: "Common Prompts",
          items: [
            {
              title: "Plan & Write Storyboard",
              code: "storyboard",
              cmd: "Use xiaoma-director to plan a 45s product promo storyboard",
              desc: "Supports 17 formats including TVC, product promo, tutorials, and motion graphics.",
            },
            {
              title: "Pacing Audit & HTML Export",
              code: "render-board",
              cmd: "Review current storyboard pacing and export a standalone HTML storyboard",
              desc: "Generates frame visuals and optionally produces video clips with 7-point QA.",
            },
          ],
        },
      ],
      tips: [
        "Use ai-storyboard instead if you only want a single 3x3 grid image prompt.",
        "Stored in ~/.agents/skills/ so it works across Antigravity, Codex, and Claude.",
      ],
    },
    zh: {
      name: "编导分镜与出片 (xiaoma-director)",
      summary:
        "根据片种写出包含时间码、景别运镜、旁白字幕的完整分镜脚本，强制经节奏审片后出图并导出单页 HTML。",
      quickCmd: "用 xiaoma-director 策划一条 45 秒产品宣传片并出分镜表",
      principleTitle: "工作流程",
      principleSummary:
        "判定片种后按结构与节奏写专业分镜表；出图前先跑节奏机检和独立导演审片，防止分镜拖沓或空镜过多，最后渲染成可发送的 HTML 分镜板。",
      skillGroups: [
        {
          title: "常用指令",
          items: [
            {
              title: "策划与出分镜表",
              code: "分镜策划",
              cmd: "用 xiaoma-director 策划一条 45 秒产品宣传片并出分镜表",
              desc: "支持 TVC、品牌宣传片、竖屏短剧、教程、MG 动画等 17 类片种。",
            },
            {
              title: "导演节奏审片与出图",
              code: "审片渲染",
              cmd: "过一遍当前分镜节奏并导出可发送的单文件 HTML 分镜板",
              desc: "生成每一镜分镜图；如配视频模型可逐镜生成片段并做七维质检。",
            },
          ],
        },
      ],
      tips: [
        "只想要单张 3×3 九宫格分镜提示词时改用 ai-storyboard。",
        "放在 ~/.agents/skills/ 目录，Antigravity、Codex、Claude 三端通用。",
      ],
    },
  },
  "social-writing": {
    category: "media_content",
    en: {
      name: "Social Content Writer (social-writing)",
      summary:
        "Turn changelogs or articles into high-engagement X threads, posts, or newsletters with narrative structure and anti-AI-cliche checks.",
      quickCmd: "Use social-writing to turn this release changelog into an X thread",
      principleTitle: "Narrative & Quality Gate",
      principleSummary:
        "Establishes a single narrative arc before drafting, adapts tone to the target platform, and runs a 5-point anti-cliche polish pass.",
      skillGroups: [
        {
          title: "Common Prompts",
          items: [
            {
              title: "Release Notes to X Thread",
              code: "social-rewrite",
              cmd: "Use social-writing to rewrite our latest release notes into an engaging X thread",
              desc: "Sharpens opening hooks and strips generic filler phrases.",
            },
            {
              title: "Polish Draft Copy",
              code: "copy-review",
              cmd: "Review this product announcement draft and remove stiff AI phrasing",
              desc: "Preserves concrete details and real user value.",
            },
          ],
        },
      ],
      tips: ["Intended for external product announcements and social posts, not internal engineering docs."],
    },
    zh: {
      name: "社媒内容写作 (social-writing)",
      summary:
        "将开发日志或长文改写为高传播 X Thread、小红书笔记或公众号文章，写后自动过 5 项质检与去 AI 味清单。",
      quickCmd: "用 social-writing 把本次版本更新改写成英文 X Thread",
      principleTitle: "写作与质检机制",
      principleSummary:
        "先定叙事主线，按平台调性成稿后再跑去 AI 味和 5 项质检，支持自动读取项目级 marketing-context.md。",
      skillGroups: [
        {
          title: "常用指令",
          items: [
            {
              title: "开发日志转多平台内容",
              code: "宣发改写",
              cmd: "用 social-writing 把本次版本更新改成英文 X Thread 和中文小红书笔记",
              desc: "自动调整开头钩子与口语节奏，剔除空洞模板句。",
            },
            {
              title: "草稿润色去 AI 味",
              code: "润色 Review",
              cmd: "审一遍这段产品文案草稿，去掉机械翻译腔和空泛形容词",
              desc: "保留真实细节与产品价值点。",
            },
          ],
        },
      ],
      tips: ["仅用于对外营销与社媒传播，内部研发文档禁止使用。"],
    },
  },
  "ui-ux-pro-max": {
    category: "ui_debug",
    en: {
      name: "UI/UX Design Intelligence (ui-ux-pro-max)",
      summary:
        "Built-in library of 80 visual styles, 192 color palettes, and 120 UX guidelines to establish design systems before coding.",
      quickCmd: "Use ui-ux-pro-max to define color palette and typography tokens for this UI",
      principleTitle: "Local Design System Reference",
      principleSummary:
        "Queries curated palette profiles, font pairings, and contrast rules by product domain to prevent generic template UIs.",
      skillGroups: [
        {
          title: "Typical Usage",
          items: [
            {
              title: "Define Design System",
              code: "--design-system",
              cmd: "Use ui-ux-pro-max to define the palette, typography hierarchy, and spacing rules",
              desc: "Generates cohesive design tokens before writing stylesheets.",
            },
            {
              title: "UX & Contrast Audit",
              code: "ux-audit",
              cmd: "Audit the current interface against ui-ux-pro-max contrast and noise rules",
              desc: "Verifies accessibility contrast, tap targets, and visual consistency.",
            },
          ],
        },
      ],
      tips: ["Move into ~/.agents/skills/ to share across Antigravity, Codex, and Claude automatically."],
    },
    zh: {
      name: "界面视觉系统库 (ui-ux-pro-max)",
      summary:
        "内置 80 套视觉风格、192 套产品配色与 120 条 UX 指南，先查设计系统再写界面代码。",
      quickCmd: "结合 ui-ux-pro-max 为当前页面制定配色与字号规范",
      principleTitle: "本地设计知识库",
      principleSummary:
        "按产品类型检索配色、字体搭配、组件规范及对比度清单，避免页面做成千篇一律的 AI 默认渐变风。",
      skillGroups: [
        {
          title: "典型调用",
          items: [
            {
              title: "建立设计系统",
              code: "--design-system",
              cmd: "结合 ui-ux-pro-max 为当前看板制定配色、字号层级与间距规范",
              desc: "先输出设计令牌和风格约束，再写前端样式。",
            },
            {
              title: "交互与对比度审计",
              code: "UX 审计",
              cmd: "对照 ui-ux-pro-max 清单排查当前界面的视觉噪音与对比度问题",
              desc: "核查字体对比度、交互目标与一致性。",
            },
          ],
        },
      ],
      tips: ["移动至 ~/.agents/skills/ 后可自动同时供 Antigravity 与 Codex 使用。"],
    },
  },
  "chrome-devtools": {
    category: "ui_debug",
    en: {
      name: "Browser DevTools Suite (chrome-devtools)",
      summary:
        "Inspect live browser pages for cookie/auth redirects, LCP load bottlenecks, memory leaks, and accessibility issues.",
      quickCmd: "Use cookie-debugging to inspect auth redirects and session cookies on this page",
      principleTitle: "Runtime Browser Diagnostics",
      principleSummary:
        "Connects directly to a live browser session to inspect runtime state when static code analysis cannot reveal auth, timing, or heap issues.",
      skillGroups: [
        {
          title: "Included Skills",
          items: [
            {
              title: "Cookie & Auth Debugging",
              code: "cookie-debugging",
              cmd: "Use cookie-debugging to trace 401/403 redirects and Set-Cookie headers",
              desc: "Checks SameSite, Partitioned cookies, and auth session state.",
            },
            {
              title: "Optimize LCP",
              code: "debug-optimize-lcp",
              cmd: "Use debug-optimize-lcp to find what slows down initial rendering",
              desc: "Profiles render-blocking scripts and largest contentful paint.",
            },
            {
              title: "Memory Leak Diagnosis",
              code: "memory-leak-debugging",
              cmd: "Use memory-leak-debugging to compare heap snapshots for retained objects",
              desc: "Detects detached DOM nodes and growing listeners.",
            },
            {
              title: "Accessibility Audit",
              code: "a11y-debugging",
              cmd: "Use a11y-debugging to check keyboard navigation and ARIA semantics",
              desc: "Audits semantic landmarks, focus states, and contrast.",
            },
          ],
        },
      ],
      tips: ["Use the troubleshooting skill if browser target connection or page navigation fails."],
    },
    zh: {
      name: "浏览器调试工具集 (chrome-devtools)",
      summary:
        "接入 Chrome DevTools 诊断页面 Cookie 登录态失效、首屏加载速度、内存泄漏与无障碍问题。",
      quickCmd: "用 cookie-debugging 排查当前页面的登录回跳与 Cookie 问题",
      principleTitle: "适用场景",
      principleSummary:
        "当静态代码看不出原因的运行时问题出现时（例如 401/403 循环跳转、首屏卡顿、内存持续上涨），直接连真实浏览器抓取运行时数据。",
      skillGroups: [
        {
          title: "专项调试技能",
          items: [
            {
              title: "Cookie 与登录态排错",
              code: "cookie-debugging",
              cmd: "用 cookie-debugging 排查登录回跳后的会话丢失与 401 问题",
              desc: "检查 Set-Cookie、SameSite 与跨域认证头。",
            },
            {
              title: "首屏加载速度优化",
              code: "debug-optimize-lcp",
              cmd: "用 debug-optimize-lcp 分析这个页面首屏渲染慢的原因",
              desc: "定位阻塞渲染的资源与脚本。",
            },
            {
              title: "内存泄漏排查",
              code: "memory-leak-debugging",
              cmd: "用 memory-leak-debugging 比对堆快照排查页面内存增长",
              desc: "排查长时间运行页面的内存占用。",
            },
            {
              title: "无障碍与焦点检查",
              code: "a11y-debugging",
              cmd: "用 a11y-debugging 检查页面键盘导航与对比度",
              desc: "核查语义标签与表单可达性。",
            },
          ],
        },
      ],
      tips: ["遇到空白页面或连接失败时可配合 troubleshooting 排查浏览器调试端口。"],
    },
  },
  "frontend-design": {
    category: "ui_debug",
    en: {
      name: "Frontend Design Guidance (frontend-design)",
      summary:
        "Provides intentional aesthetic direction, typography discipline, and anti-boilerplate UI constraints for web pages.",
      quickCmd: "Use frontend-design to refine the typography and layout of this page",
      principleTitle: "Design Philosophy",
      principleSummary:
        "Establishes cohesive visual tone, spacing rhythm, and clean hierarchy before writing components or stylesheets.",
      skillGroups: [
        {
          title: "Usage",
          items: [
            {
              title: "Refactor Page Aesthetics",
              code: "frontend-design",
              cmd: "Use frontend-design to redesign this dashboard with a clean desktop palette",
              desc: "Ideal for new landing pages, dashboards, or polishing rough prototypes.",
            },
          ],
        },
      ],
      tips: ["Pair with ui-ux-pro-max when you need structured palette and UX checklists."],
    },
    zh: {
      name: "前端审美与设计规范 (frontend-design)",
      summary:
        "在构建新页面或重构界面样式时提供明确的审美方向、字体排版约束与去模板化设计指引。",
      quickCmd: "用 frontend-design 重构这个页面的排版与配色",
      principleTitle: "插件与技能用途",
      principleSummary:
        "在动手写组件与样式前先确定设计主色调、字号层次与留白比例，确保最终页面具备高级产品质感。",
      skillGroups: [
        {
          title: "调用方式",
          items: [
            {
              title: "重构页面视觉与排版",
              code: "frontend-design",
              cmd: "用 frontend-design 参考当前桌面工作台风格重构页面",
              desc: "适合新建落地页、工作台或重构既有粗糙样式。",
            },
          ],
        },
      ],
      tips: ["做交互原型或看板界面时可与 ui-ux-pro-max 搭配查阅配色规范。"],
    },
  },
  "agent-autoloop": {
    category: "workspace_ops",
    en: {
      name: "Agent Autoloop Orchestrator (agent-autoloop)",
      summary:
        "Configure background automation rules, project verification commands, messaging approvals, and multi-agent routing.",
      quickCmd: "Inspect or add an agent-autoloop automation rule for this project",
      principleTitle: "Background Orchestration",
      principleSummary:
        "Centralizes event triggers, test verification hooks, and approval channels so long-running dev and audit workflows run unattended.",
      skillGroups: [
        {
          title: "Common Prompts",
          items: [
            {
              title: "Configure Project Rule",
              code: "agent-autoloop",
              cmd: "Use agent-autoloop to add a scheduled check or event trigger for this repo",
              desc: "Configures triggers, playbooks, approval channels, and target runner.",
            },
          ],
        },
      ],
      tips: ["Configured across all three clients and reads project definitions from projects.json."],
    },
    zh: {
      name: "自动化中台与后台调度 (agent-autoloop)",
      summary:
        "配置项目自动化规则、后台任务路由、多端评审通道（飞书/QQ/钉钉等）与多模型协同策略。",
      quickCmd: "帮我查看或新增 agent-autoloop 的项目自动化规则",
      principleTitle: "中台架构协同",
      principleSummary:
        "统一管理事件触发规则、项目测试检查命令与通道审批流，让长周期开发与巡检任务在后台自动流转。",
      skillGroups: [
        {
          title: "常用指令",
          items: [
            {
              title: "新增或调整项目规则",
              code: "agent-autoloop",
              cmd: "用 agent-autoloop 给当前项目加一条定时检查或事件触发规则",
              desc: "配置触发条件、处理手册、审批通道与目标执行器。",
            },
          ],
        },
      ],
      tips: ["三端均已配置同名技能，可直接从项目配置读取 projects.json。"],
    },
  },
  "dev-loop-handoff": {
    category: "workspace_ops",
    en: {
      name: "Background Dev Handoff (dev-loop-handoff)",
      summary:
        "Hand off finalized specs and acceptance criteria from the current chat to background runners for implementation, checks, and review.",
      quickCmd: "Hand off the agreed spec to background dev-loop for build and review",
      principleTitle: "Async Execution Flow",
      principleSummary:
        "Once requirements and acceptance criteria are locked in chat, packages the task into an isolated branch pipeline for automated coding and review.",
      skillGroups: [
        {
          title: "Common Prompts",
          items: [
            {
              title: "Dispatch Build & Review",
              code: "dev-loop-handoff",
              cmd: "Hand this feature off to background dev-loop: build with Codex, review with Claude",
              desc: "Assigns builder and reviewer roles with automated test verification.",
            },
          ],
        },
      ],
      tips: ["Confirm acceptance criteria and test commands before handing off."],
    },
    zh: {
      name: "开发需求后台交付 (dev-loop-handoff)",
      summary:
        "把当前对话已经讨论清楚的需求与验收标准直接交给自动化中台，在后台执行编码、检查与自动评审。",
      quickCmd: "把刚才定好的方案交给中台去开发并自检",
      principleTitle: "交付流程",
      principleSummary:
        "当前会话对齐需求与边界后，生成任务包移交中台工作流，在隔离分支跑通测试并经过独立审查后再等待合入。",
      skillGroups: [
        {
          title: "常用指令",
          items: [
            {
              title: "派发后台开发任务",
              code: "dev-loop-handoff",
              cmd: "交给中台在后台开发这个功能，用 Codex 开发、Claude 审查",
              desc: "可指定开发与审查分工，自动生成规范的任务描述。",
            },
          ],
        },
      ],
      tips: ["移交前务必确认验收标准（AC）与测试命令已清晰。"],
    },
  },
  "doc-review-handoff": {
    category: "design_review",
    en: {
      name: "Async Document Review Handoff (doc-review-handoff)",
      summary:
        "Submit committed design docs or ADRs for asynchronous independent review by Claude, Codex, or Antigravity.",
      quickCmd: "Send this design doc for async Codex review",
      principleTitle: "Async Review Pipeline",
      principleSummary:
        "Dispatches an independent reviewer in the background and saves structured review notes back into the repository for later triage.",
      skillGroups: [
        {
          title: "Common Prompts",
          items: [
            {
              title: "Request Background Doc Review",
              code: "doc-review-handoff",
              cmd: "Request an async Codex review for docs/designs/xxx.md",
              desc: "Writes review findings back to the repo's configured artifact directory.",
            },
          ],
        },
      ],
      tips: ["Use dev-loop-handoff for code tasks and doc-review-handoff for document reviews."],
    },
    zh: {
      name: "文档后台多方评审 (doc-review-handoff)",
      summary:
        "把已提交的设计方案、ADR 或约定文档交给后台中台，指定 Claude、Codex 或 Antigravity 做独立评审。",
      quickCmd: "把这篇设计文档交给中台请 Codex 评审一轮",
      principleTitle: "异步评审流",
      principleSummary:
        "无需在当前窗口干等评审完成，中台异步拉起独立审稿人输出结构化意见文件落回仓库，随后回到对话集中消化。",
      skillGroups: [
        {
          title: "常用指令",
          items: [
            {
              title: "发起后台文档评审",
              code: "doc-review-handoff",
              cmd: "发起文档评审，请 Codex 评审 docs/designs/xxx.md",
              desc: "将意见回传仓库约定目录后继续分析取舍。",
            },
          ],
        },
      ],
      tips: ["写代码用 dev-loop-handoff，纯设计或规范评审用 doc-review-handoff。"],
    },
  },
  "deep-research": {
    category: "design_review",
    en: {
      name: "Multi-Angle Deep Research (deep-research)",
      summary:
        "Decompose complex topics into parallel subagent investigations, cross-check evidence, and synthesize structured comparisons.",
      quickCmd: "Use deep-research to compare tradeoffs across these technical options",
      principleTitle: "Parallel Synthesis",
      principleSummary:
        "Splits broad investigations across independent search angles and reconciles contradictions into an evidence-backed report.",
      skillGroups: [
        {
          title: "Common Prompts",
          items: [
            {
              title: "Technical Comparison Study",
              code: "deep-research",
              cmd: "Use deep-research to compare implementation cost and risks of these 3 approaches",
              desc: "Best for architecture selection, market surveys, and deep audits.",
            },
          ],
        },
      ],
      tips: ["Skip deep-research for simple single-fact lookups."],
    },
    zh: {
      name: "多角度深度调研 (deep-research)",
      summary:
        "拆分复杂议题并发起多路并行检索与交叉验证，汇总成结构清晰的深度对比研究报告。",
      quickCmd: "用 deep-research 对比调研这几个技术方案的优缺点",
      principleTitle: "研究分工机制",
      principleSummary:
        "面对需要多维度取证的复杂问题，自动拆分调研维度并行查找，再由主视角汇总去伪存真并列出参考依据。",
      skillGroups: [
        {
          title: "常用指令",
          items: [
            {
              title: "多维技术或市场调研",
              code: "deep-research",
              cmd: "用 deep-research 深入调研并对比这 3 个方案的落地成本",
              desc: "适合竞品对比、技术选型与复杂专题调查。",
            },
          ],
        },
      ],
      tips: ["简单单点事实查询直接提问即可，无需启动多路深度调研。"],
    },
  },
  "product-demo-video": {
    category: "media_content",
    en: {
      name: "Product Demo Video Editor (product-demo-video)",
      summary:
        "Plan, edit, and deliver product launch or screen-recording demo videos with animated intros, chapter cards, voiceover, and music.",
      quickCmd: "Use product-demo-video to assemble a launch demo from these recordings",
      principleTitle: "Delivery Pipeline",
      principleSummary:
        "Structures raw recordings into intro, chapter markers, voiceover narration, background track, and branded outro.",
      skillGroups: [
        {
          title: "Common Prompts",
          items: [
            {
              title: "Assemble Demo Video",
              code: "product-demo-video",
              cmd: "Use product-demo-video to edit these screen captures into a narrated demo",
              desc: "Supports creating new launch videos or polishing existing cuts.",
            },
          ],
        },
      ],
      tips: ["Prepare concise talking points and clean screen recordings upfront."],
    },
    zh: {
      name: "产品演示视频剪辑 (product-demo-video)",
      summary:
        "策划、剪辑并交付产品发布、功能录屏与官方素材混剪成片，包含动态片头、报幕配音、背景音乐与台标规范。",
      quickCmd: "用 product-demo-video 策划并剪辑一条产品发布演示片",
      principleTitle: "成片交付管线",
      principleSummary:
        "将录屏或素材按结构拆为片头、章节报幕、配音旁白与片尾台标，自动化合成节奏紧凑的演示视频。",
      skillGroups: [
        {
          title: "常用指令",
          items: [
            {
              title: "制作或调整产品演示片",
              code: "product-demo-video",
              cmd: "用 product-demo-video 把这几段录屏合成为带配音和片头的演示视频",
              desc: "支持按固定规范生成或二次调整已有演示成片。",
            },
          ],
        },
      ],
      tips: ["提前准备好核心亮点台词与产品演示录屏片段，成片节奏更干净。"],
    },
  },
  "video-shotcraft": {
    category: "media_content",
    en: {
      name: "Cinematic Product Video (video-shotcraft)",
      summary:
        "Build cinematic product promos from shot recipe cards, real page screenshots, 2.5D camera moves, and beat-synced audio.",
      quickCmd: "Use video-shotcraft to turn this web app into a 30s promo video",
      principleTitle: "Recipe-Driven Motion",
      principleSummary:
        "Captures high-DPI screenshots of live UI and animates 2.5D camera moves synced to music beats via Remotion.",
      skillGroups: [
        {
          title: "Common Prompts",
          items: [
            {
              title: "Web Page to Promo Video",
              code: "video-shotcraft",
              cmd: "Use video-shotcraft to create a 30s product showcase from this frontend",
              desc: "Reuses validated shot cards and templates such as Ink Press.",
            },
          ],
        },
      ],
      tips: ["Start your local dev server first so high-resolution UI captures succeed cleanly."],
    },
    zh: {
      name: "电影感产品宣传片制作 (video-shotcraft)",
      summary:
        "结合镜头配方卡与真实网页截图，在本地合成带 2.5D 运镜、音乐卡点与音效设计的电影感产品视频。",
      quickCmd: "用 video-shotcraft 把这个网页做成产品宣传视频",
      principleTitle: "镜头配方驱动",
      principleSummary:
        "采集网页真实高分辨率画面作为资产，按已验收模板编排 2.5D 推拉摇移与节奏卡点，直接渲染高帧率宣传片。",
      skillGroups: [
        {
          title: "常用指令",
          items: [
            {
              title: "网页转电影感宣传片",
              code: "video-shotcraft",
              cmd: "用 video-shotcraft 把当前前端页面做成 30 秒产品宣传片",
              desc: "支持复用 Ink Press 等模板及单个高光动效镜头。",
            },
          ],
        },
      ],
      tips: ["确保本地前端页面已启动或可截图，效果最真实。"],
    },
  },
  "modern-web-guidance": {
    category: "ui_debug",
    en: {
      name: "Modern Web Standards Guide (modern-web-guidance)",
      summary:
        "Retrieve up-to-date browser platform best practices for dialogs, popovers, forms, CSS layout, accessibility, and Core Web Vitals.",
      quickCmd: "Check modern-web-guidance before building this popover or clipboard action",
      principleTitle: "Live Standard Lookup",
      principleSummary:
        "Searches curated web platform guides with baseline support and fallback strategies before writing obsolete CSS or JS.",
      skillGroups: [
        {
          title: "Typical Usage",
          items: [
            {
              title: "Lookup Native Web Pattern",
              code: "modern-web-guidance",
              cmd: "Query modern-web-guidance for accessible dropdowns and copy buttons",
              desc: "Covers dialogs, forms, autofill, anchor positioning, security, and CWV.",
            },
          ],
        },
      ],
      tips: ["Do not invoke for backend SQL, CLI tooling, or infrastructure tasks."],
    },
    zh: {
      name: "现代 Web 标准规范库 (modern-web-guidance)",
      summary:
        "在写弹窗、表格、暗黑模式、表单校验与浏览器原生特性前优先检索最新标准做法，规避过时写法。",
      quickCmd: "先查 modern-web-guidance 再实现这个交互弹窗",
      principleTitle: "标准检索机制",
      principleSummary:
        "写 HTML/CSS/前端交互前按具体组件能力检索当前浏览器最佳实践与降级策略，避免引入不必要的重型三方库。",
      skillGroups: [
        {
          title: "适用场景",
          items: [
            {
              title: "查现代浏览器原生实现",
              code: "modern-web-guidance",
              cmd: "检索 modern-web-guidance 关于轻量弹窗与剪贴板按钮的规范",
              desc: "覆盖无障碍、表单自动填充、锚点定位、安全与性能。",
            },
          ],
        },
      ],
      tips: ["后端接口或纯命令行工具开发无需触发此技能。"],
    },
  },
  "design-taste-frontend": {
    category: "ui_debug",
    en: {
      name: "Anti-Slop Frontend Design (design-taste-frontend)",
      summary:
        "Craft polished company, SaaS, and product websites with clear visual restraint, real product UI, and browser finish checks.",
      quickCmd: "Use design-taste-frontend to polish this product landing page",
      principleTitle: "Visual Restraint",
      principleSummary:
        "Enforces one clear visual system, balanced screen pacing, real imagery, and zero generic gradient card clutter.",
      skillGroups: [
        {
          title: "Common Prompts",
          items: [
            {
              title: "Redesign Landing Page",
              code: "design-taste-frontend",
              cmd: "Use design-taste-frontend to refine the layout and copy of this landing page",
              desc: "Works across React, Next.js, Vue, Svelte, Astro, or static HTML.",
            },
          ],
        },
      ],
      tips: ["Combine with ui-ux-pro-max when designing dense admin dashboards."],
    },
    zh: {
      name: "高级感落地页设计 (design-taste-frontend)",
      summary:
        "专注打造无 AI 模板味的企业官网、产品落地页与软件展示站，强调克制版面、真实截图与浏览器验收。",
      quickCmd: "用 design-taste-frontend 重新打磨这个产品官网首页",
      principleTitle: "反模板化准则",
      principleSummary:
        "一屏聚焦一个核心表达、对齐边距与真实产品截图，杜绝千篇一律的紫蓝渐变卡片堆叠。",
      skillGroups: [
        {
          title: "常用指令",
          items: [
            {
              title: "重构官网或产品展示页",
              code: "design-taste-frontend",
              cmd: "用 design-taste-frontend 优化这个着陆页的质感与信息节奏",
              desc: "适用 React / Next.js / 静态 HTML 等前端项目。",
            },
          ],
        },
      ],
      tips: ["需要纯后台看板设计时可配合 ui-ux-pro-max 使用。"],
    },
  },
  "ui-ux-designer": {
    category: "ui_debug",
    en: {
      name: "UI/UX Wireframes & Systems (ui-ux-designer)",
      summary:
        "Plan information architecture, wireframes, accessibility criteria, and reusable component systems.",
      quickCmd: "Use ui-ux-designer to structure the layout and flow of this new page",
      principleTitle: "Design Process",
      principleSummary:
        "Maps primary user flows, empty/error states, and responsive breakpoints prior to visual implementation.",
      skillGroups: [
        {
          title: "Common Prompts",
          items: [
            {
              title: "Wireframe & Hierarchy Plan",
              code: "ui-ux-designer",
              cmd: "Use ui-ux-designer to outline wireframes and interaction states for this board",
              desc: "Covers navigation clarity, accessibility, and responsive behavior.",
            },
          ],
        },
      ],
      tips: ["Stored in ~/.agents/skills/ and shared across all three clients."],
    },
    zh: {
      name: "界面交互与线框设计 (ui-ux-designer)",
      summary:
        "协助梳理界面信息架构、线框布局、可用性标准与完整设计系统规范。",
      quickCmd: "用 ui-ux-designer 规划这个新页面的信息层级与交互流程",
      principleTitle: "设计流程",
      principleSummary:
        "从用户核心操作路径出发规划界面骨架、状态反馈与无障碍细节，再进入视觉细节打磨。",
      skillGroups: [
        {
          title: "常用指令",
          items: [
            {
              title: "输出交互方案与设计规范",
              code: "ui-ux-designer",
              cmd: "用 ui-ux-designer 给出这个工作台的交互线框与层级建议",
              desc: "覆盖导航逻辑、空态错误态与响应式布局。",
            },
          ],
        },
      ],
      tips: ["放在 ~/.agents/skills/ 下，三端均可直接调用。"],
    },
  },
  "aceternity-ui": {
    category: "ui_debug",
    en: {
      name: "Aceternity UI Components (aceternity-ui)",
      summary:
        "Guidance for integrating 100+ animated React/Next.js and Tailwind UI blocks including hero parallax and interactive cards.",
      quickCmd: "Use aceternity-ui to add a clean interactive hero showcase",
      principleTitle: "Component Integration",
      principleSummary:
        "Helps wire up animated components cleanly while resolving Tailwind v4 / shadcn CLI issues and keeping animation performance smooth.",
      skillGroups: [
        {
          title: "Common Prompts",
          items: [
            {
              title: "Integrate Animated Section",
              code: "aceternity-ui",
              cmd: "Use aceternity-ui to build an interactive feature highlight section",
              desc: "Best suited for marketing pages and interactive hero showcases.",
            },
          ],
        },
      ],
      tips: ["Keep operational dashboards calm and avoid stacking heavy full-screen effects."],
    },
    zh: {
      name: "炫酷动效组件库 (aceternity-ui)",
      summary:
        "提供 100+ React/Next.js 与 Tailwind 动态组件指南，覆盖首屏视差、3D 卡片与微交互动效排查。",
      quickCmd: "结合 aceternity-ui 给产品首屏加一个克制的交互展示区",
      principleTitle: "组件集成指南",
      principleSummary:
        "帮助正确引入动态组件并处理动画性能、依赖兼容及组件安装问题。",
      skillGroups: [
        {
          title: "常用指令",
          items: [
            {
              title: "动效组件集成与排错",
              code: "aceternity-ui",
              cmd: "参考 aceternity-ui 实现这个产品特性展示动效",
              desc: "适合科技类官网与产品首屏亮点展示。",
            },
          ],
        },
      ],
      tips: ["企业管理后台保持简洁，避免过度堆叠全屏动效。"],
    },
  },
  "3d-web-experience": {
    category: "ui_debug",
    en: {
      name: "Web 3D Experience (3d-web-experience)",
      summary:
        "Build and audit Three.js, React Three Fiber, or Spline 3D scenes covering asset budgets, camera controls, fallbacks, and FPS.",
      quickCmd: "Use 3d-web-experience to audit loading speed and fallbacks on this 3D scene",
      principleTitle: "3D Scene Engineering",
      principleSummary:
        "Audits mesh compression, texture sizes, orbit limits, low-end fallbacks, and GPU memory cleanup.",
      skillGroups: [
        {
          title: "Common Prompts",
          items: [
            {
              title: "Audit Web 3D Scene",
              code: "3d-web-experience",
              cmd: "Use 3d-web-experience to optimize model loading and fallback behavior",
              desc: "Ensures smooth frame rates and graceful degradation on weak devices.",
            },
          ],
        },
      ],
      tips: ["Always verify fallback posters and disposal of geometries/textures on unmount."],
    },
    zh: {
      name: "Web 3D 交互体验 (3d-web-experience)",
      summary:
        "构建或调试基于 Three.js、React Three Fiber 或 Spline 的网页 3D 场景、加载性能与降级方案。",
      quickCmd: "用 3d-web-experience 排查这个网页 3D 场景的加载卡顿",
      principleTitle: "3D 场景工程规范",
      principleSummary:
        "重点审核模型资源体积、贴图压缩、相机控制边界、移动端降级与帧率稳定性。",
      skillGroups: [
        {
          title: "常用指令",
          items: [
            {
              title: "搭建或审查 Web 3D 场景",
              code: "3d-web-experience",
              cmd: "用 3d-web-experience 检查当前 3D 展厅的模型加载与降级逻辑",
              desc: "确保弱网与低配设备下仍能平滑展示。",
            },
          ],
        },
      ],
      tips: ["3D 资源务必做首屏兜底占位图与内存释放检查。"],
    },
  },
  gcalendar: {
    category: "workspace_ops",
    en: {
      name: "Google Calendar (gcalendar)",
      summary:
        "Read, create, update, and check conflicts on Google Calendar events, focus blocks, and timezones.",
      quickCmd: "Check my Google Calendar schedule for today and tomorrow",
      principleTitle: "Calendar Integration",
      principleSummary:
        "Queries authorized calendars for events, free/busy slots, RSVPs, and ICS imports.",
      skillGroups: [
        {
          title: "Common Prompts",
          items: [
            {
              title: "Check Free Slots",
              code: "gcalendar",
              cmd: "Find a 1-hour open slot tomorrow afternoon on my Google Calendar",
              desc: "Checks conflicts across attendees and timezones automatically.",
            },
          ],
        },
      ],
      tips: ["Use Gmail or Chat tools for email threads and messages."],
    },
    zh: {
      name: "Google 日历助手 (gcalendar)",
      summary:
        "读取、创建与调整 Google Calendar 日程，排查时段冲突、专注时间块或参会人空档。",
      quickCmd: "查看我今天和明天在 Google Calendar 上的日程安排",
      principleTitle: "日历连接能力",
      principleSummary:
        "直接读写已授权账号的日程事件与忙闲状态，支持解析日程链接与导入 ICS 文件。",
      skillGroups: [
        {
          title: "常用指令",
          items: [
            {
              title: "查询日程与空档",
              code: "gcalendar",
              cmd: "帮我查一下明天下午有哪些空档可以安排 1 小时评审会",
              desc: "自动检查冲突并考虑时区差异。",
            },
          ],
        },
      ],
      tips: ["仅用于日历日程，邮件与群聊请改用对应邮箱或协作工具。"],
    },
  },
  gmail: {
    category: "workspace_ops",
    en: {
      name: "Gmail Assistant (gmail)",
      summary:
        "Search inbox messages, summarize long threads, manage labels, draft replies, and download attachments.",
      quickCmd: "Search my Gmail inbox for unread work emails from the past week",
      principleTitle: "Email Workflow",
      principleSummary:
        "Searches and reads threads, prepares reply drafts for human review, and extracts attachments.",
      skillGroups: [
        {
          title: "Common Prompts",
          items: [
            {
              title: "Summarize & Draft Reply",
              code: "gmail",
              cmd: "Summarize important emails received today and draft a confirmation reply",
              desc: "Creates a draft first so you can review before sending.",
            },
          ],
        },
      ],
      tips: ["Save external replies as drafts first for review before sending."],
    },
    zh: {
      name: "Gmail 邮件助手 (gmail)",
      summary:
        "检索收件箱、归纳长邮件往来、起草与发送邮件、管理标签及下载附件。",
      quickCmd: "在 Gmail 里检索最近一周未读的重要工作邮件",
      principleTitle: "邮件处理能力",
      principleSummary:
        "支持关键词搜索、线程阅读、草稿整理与附件提取，适合快速梳理收件箱积压信息。",
      skillGroups: [
        {
          title: "常用指令",
          items: [
            {
              title: "收件箱归纳与起草回复",
              code: "gmail",
              cmd: "总结今天收到的客户邮件并帮我起草一封确认回复草稿",
              desc: "先生成草稿确认后再发送，避免误发。",
            },
          ],
        },
      ],
      tips: ["发送对外邮件前建议先让助手保存为草稿供人工复核。"],
    },
  },
};

/**
 * 获取指定语言的内置速查卡条目。
 * @param {string} id
 * @param {"en" | "zh"} [lang]
 */
export function getBuiltinGuide(id, lang = "en") {
  const entry = BUILTIN_GUIDES[id];
  if (!entry) return null;
  const localized = entry[lang === "zh" ? "zh" : "en"] || entry.en;
  return {
    category: entry.category,
    repoUrl: entry.repoUrl || "",
    ...localized,
  };
}

/**
 * 根据资产标识与说明文本推断其所属的 4 个核心分类之一。
 * @param {string} id
 * @param {string} text
 * @returns {"design_review" | "workspace_ops" | "media_content" | "ui_debug"}
 */
export function inferCategory(id, text = "") {
  const hay = `${id} ${text}`.toLowerCase();
  if (
    /(design|ui|ux|frontend|css|html|browser|chrome|playwright|a11y|lcp|cookie|3d|figma|visual|tailwind|aceternity|web-apps|page)/.test(
      hay
    )
  ) {
    return "ui_debug";
  }
  if (
    /(video|director|storyboard|social|writing|media|shotcraft|demo|content|transcript|audience|creator|marketing|ppt|presentation|slides|image|hyperframes)/.test(
      hay
    )
  ) {
    return "media_content";
  }
  if (
    /(review|drift|plan|brainstorm|research|egm|doc-review|audit|architect|adversarial)/.test(hay)
  ) {
    return "design_review";
  }
  return "workspace_ops";
}
