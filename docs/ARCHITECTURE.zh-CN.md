# SkillHub 技术架构设计

> [English](ARCHITECTURE.md) | [Français](ARCHITECTURE.fr.md) | [Deutsch](ARCHITECTURE.de.md) | [Español](ARCHITECTURE.es.md) | [Português](ARCHITECTURE.pt.md) | [日本語](ARCHITECTURE.ja.md) | [한국어](ARCHITECTURE.ko.md) | 简体中文 | [繁體中文](ARCHITECTURE.zh-TW.md)

## 1. 核心决策：一套内核 + 三端同时挂载

为了避免为 Antigravity、Codex、Claude Code 分别开发和维护 3 套代码，SkillHub 采用 **MCP Apps（SEP-1865）** 开放标准，实现**唯一工程代码、三端同步生效**：

```text
SkillHub 唯一核心仓库
├── shared/          # 本地只读扫描器（三端目录 + 会话日志 + 摘要/备忘持久化）
├── ui/              # 前端看板单页（亮色桌面工作台风格，通过 MCP Apps JSON-RPC 通信）
├── server/          # 本地 MCP Server（注册 ui:// 资源与工具，兼容多端 _meta 扩展字段）
└── adapters/        # Antigravity / Codex / Claude 桌面端指向同一 server 入口的挂载脚本
```

## 2. 客户端兼容与差异降级策略

1. **入口元数据兼容**：
   - 统一使用 `mimeType: "text/html;profile=mcp-app"` 与 `ui://skillhub/board.html`；
   - 在工具 `_meta` 中同时声明标准 `ui.resourceUri` 与 Antigravity 侧边栏入口 `"com.google.antigravity/ui"`（支持 `global` 全屏与 `aux_pane` 右侧栏），以及兼容 OpenAI 桌面端提示，互不干扰。
2. **客户端能力降级**：
   - **Antigravity**：支持点击侧边栏图标直接启动看板，并支持点击项目历史记录直跳当时会话；
   - **Codex 桌面版 / Claude 桌面版**：通过挂载本地同一份 `bundle/skillhub-mcp.mjs` 或 `server/index.mjs` 在对话或旁侧面板中打开完全一致的看板界面；对于跨客户端会话跳转按钮，在非 Antigravity 宿主环境下自动切换为「复制会话 ID / 打开项目目录」，保证零报错。
3. **窄屏与宽屏自适应**：
   - 主工作区基于容器宽度自动在单列（右侧栏窄屏）与双列（全屏面板）之间切换。
