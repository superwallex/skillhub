# SkillHub 技術架構設計

> [English](ARCHITECTURE.md) | [Français](ARCHITECTURE.fr.md) | [Deutsch](ARCHITECTURE.de.md) | [Español](ARCHITECTURE.es.md) | [Português](ARCHITECTURE.pt.md) | [日本語](ARCHITECTURE.ja.md) | [한국어](ARCHITECTURE.ko.md) | [简体中文](ARCHITECTURE.zh-CN.md) | 繁體中文

## 1. 核心決策：一套核心 + 三端同時掛載

為了避免為 Antigravity、Codex、Claude Code 分別開發與維護 3 套程式碼，SkillHub 採用 **MCP Apps（SEP-1865）** 開放標準，實現**唯一工程程式碼、三端同步生效**：

```text
SkillHub 唯一核心儲存庫
├── shared/          # 本機唯讀掃描器（三端目錄 + 對話日誌 + 摘要/備忘持久化）
├── ui/              # 前端看板單頁（亮色桌面工作台風格，透過 MCP Apps JSON-RPC 通訊）
├── server/          # 本機 MCP Server（註冊 ui:// 資源與工具，相容多端 _meta 擴充欄位）
└── adapters/        # Antigravity / Codex / Claude 桌面端指向同一 server 入口的掛載腳本
```

## 2. 用戶端相容與差異降級策略

1. **入口中繼資料相容**：
   - 統一使用 `mimeType: "text/html;profile=mcp-app"` 與 `ui://skillhub/board.html`；
   - 在工具 `_meta` 中同時宣告標準 `ui.resourceUri` 與 Antigravity 側邊欄入口 `"com.google.antigravity/ui"`（支援 `global` 全螢幕與 `aux_pane` 右側欄），以及相容 OpenAI 桌面端提示，互不干擾。
2. **用戶端能力降級**：
   - **Antigravity**：支援點擊側邊欄圖示直接啟動看板，並支援點擊專案歷史紀錄直跳當時對話；
   - **Codex 桌面版 / Claude 桌面版**：透過掛載本機同一份 `bundle/skillhub-mcp.mjs` 或 `server/index.mjs` 在對話或側邊面板中開啟完全一致的看板介面；對於跨用戶端對話跳轉按鈕，在非 Antigravity 宿主環境下自動切換為「複製對話 ID / 開啟專案目錄」，保證零報錯。
3. **窄螢幕與寬螢幕自適應**：
   - 主工作區依容器寬度自動在單欄（右側欄窄螢幕）與雙欄（全螢幕面板）之間切換。
