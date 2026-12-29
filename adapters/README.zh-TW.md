# SkillHub 用戶端掛載適配器

> [English](README.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [简体中文](README.zh-CN.md) | 繁體中文

SkillHub 內建預編譯零相依單檔執行檔（`bundle/skillhub-mcp.mjs`），並為 **Antigravity**、**Codex** 與 **Claude** 提供統一的市集外掛清單。

## 市集與安裝包安裝（推薦）

- **Codex**：`codex plugin marketplace add superwallex/skillhub` -> `codex plugin add skillhub@superwallex-skillhub`
- **Claude Code**：`/plugin marketplace add superwallex/skillhub` -> `/plugin install skillhub@superwallex-skillhub`
- **Claude Desktop**：前往 GitHub Releases 下載 `rocky-skillhub-mcp.mcpb` 雙擊安裝。

## 本機安裝腳本（`adapters/install.mjs`）

適用於複製儲存庫後的本機掛載：

```bash
# 僅預覽目標路徑，不寫入磁碟
node adapters/install.mjs --dry-run

# 一次同時安裝三端（修改原設定前自動建立 .bak-skillhub 備份）
node adapters/install.mjs --target all

# 或僅安裝單一用戶端
node adapters/install.mjs --target antigravity
node adapters/install.mjs --target codex
node adapters/install.mjs --target claude
```
