# 參與貢獻 (Contributing)

> [English](CONTRIBUTING.md) | [Français](CONTRIBUTING.fr.md) | [Deutsch](CONTRIBUTING.de.md) | [Español](CONTRIBUTING.es.md) | [Português](CONTRIBUTING.pt.md) | [日本語](CONTRIBUTING.ja.md) | [한국어](CONTRIBUTING.ko.md) | [简体中文](CONTRIBUTING.zh-CN.md) | 繁體中文

感謝關注與支持 **SkillHub**！歡迎提交 Issue、新用戶端目錄適配或互動體驗改進。

## 開發原則

1. **保持核心與端側解耦**：跨用戶端掃描、解析、快取邏輯統一放在 `shared/` 與 `ui/`；用戶端特有差異（如側邊欄入口、對話跳轉協定）僅在 `server/` 或 `adapters/` 中做輕量適配。
2. **嚴格唯讀，絕不破壞原用戶端設定**：本工具定位為唯讀資產速查與專案關聯看板，請勿跨軟體直接改寫 Antigravity / Codex / Claude 的啟用或安裝設定檔。
3. **資訊純度與介面克制**：面向使用者展示清晰的業務文案與實用口令，避免暴露冗餘底層協定術語。

## 提交流程

1. Fork 本儲存庫並從 `main` 建立特性分支（如 `feat/codex-session-parser`）。
2. 完成程式碼後請確保本機型別檢查、建置與測試全部通過（`npm run lint && npm run build && npm test`）。
3. 依照 PR 範本說明變更目的、影響範圍與驗證結果後提交 Pull Request。
