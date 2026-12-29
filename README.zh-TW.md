# SkillHub

> [English](README.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [简体中文](README.zh-CN.md) | 繁體中文

面向 **Antigravity、Codex 與 Claude（桌面端 & CLI）** 的純本機統一技能與外掛資產看板。

當同時使用多個 AI 程式助手並安裝大量外掛與技能後，很容易忘記各自的名稱、觸發口令以及哪些專案用過它們。**SkillHub** 透過單一本機工作台同時盤點三端資產，將零散的 `SKILL.md` 與 `plugin.json` 提純為結構化速查卡與可一鍵複製的觸發口令。

![SkillHub 看板總覽](docs/screenshots/dashboard-overview.png)

---

## 核心特性

- **三端統一掃描**：自動索引 Antigravity（`~/.gemini/`）、多端共享目錄（`~/.agents/skills/`）、Codex（`~/.codex/`）、Claude（`~/.claude/`）以及專案級 `.agents/skills/`、`AGENTS.md`、`CLAUDE.md` 設定。
- **結構化速查與口令複製**：清晰展示核心原理、分組子能力、可一鍵複製觸發口令及實用避坑貼士。
- **跨端同步缺口提醒**：直觀標註每個外掛/技能在 Antigravity、Codex、Claude 的啟用狀態，並為存在缺口的項目提供補裝或共享指令。
- **專案維度反查與對話跳轉**：結合靜態設定與本機對話紀錄統計各專案呼叫次數；在 Antigravity 內支援直跳當時對話，在 Codex / Claude 內自動降級為複製對話 ID 或開啟專案目錄。
- **個人備忘本機持久化**：常用參數與使用筆記自動儲存至 `~/.skillhub/user-data.json`。
- **9 國語言介面（預設英文）**：內建英、法、德、西、葡、日、韓、簡體中文與繁體中文，透過頂欄語言下拉選單一鍵切換並本機持久化。

<details>
<summary>檢視技能詳情與口令速查頁截圖</summary>

![SkillHub 詳情指南頁](docs/screenshots/asset-detail.png)

</details>

---

## 安裝與使用

本機執行需安裝 **Node.js `>= 20.0.0`**（推薦 Node 22+）；Claude Desktop 可直接使用 `.mcpb` 桌面擴充包安裝。儲存庫已內建預編譯零相依單檔 `bundle/skillhub-mcp.mjs`，複製後無需執行 `npm install` 即可直接安裝使用。

| 用戶端 | 是否支援 | 推薦安裝方式 | 本機腳本參數 |
| :--- | :---: | :--- | :--- |
| **Antigravity** | ✅ | `git clone` 後執行 `node adapters/install.mjs --target antigravity` | `--target antigravity` |
| **Claude Code（CLI & IDE）** | ✅ | `/plugin marketplace add superwallex/skillhub` → `/plugin install skillhub@superwallex-skillhub` | `--target claude` |
| **Codex（桌面端 & CLI）** | ✅ | `codex plugin marketplace add superwallex/skillhub` → `codex plugin add skillhub@superwallex-skillhub` | `--target codex` |
| **Claude Desktop** | ✅ | 從 Releases 下載 `rocky-skillhub-mcp.mcpb` 雙擊安裝 | — |

> **一次同時安裝三端（複製儲存庫後）**：先執行 `node adapters/install.mjs --dry-run` 預覽目標路徑，再執行 `node adapters/install.mjs --target all`（修改既有設定前會自動建立 `.bak-skillhub` 備份）。

### 1. Codex（桌面端 & CLI）

透過外掛市集直接安裝：

```bash
codex plugin marketplace add superwallex/skillhub
codex plugin add skillhub@superwallex-skillhub
```

**使用方式**：
- 在 Codex 桌面端或 CLI 對話中直接提問：
  - *"Open SkillHub to show all installed skills and plugins"*
  - *"Check cross-client sync gaps across Antigravity, Codex, and Claude"*
  - *"Export a Markdown cheat sheet via SkillHub"*

---

### 2. Claude Code（CLI & IDE）

在 Claude Code 對話內執行：

```text
/plugin marketplace add superwallex/skillhub
/plugin install skillhub@superwallex-skillhub
```

或在系統終端執行：

```bash
claude plugin marketplace add superwallex/skillhub
claude plugin install skillhub@superwallex-skillhub
```

**使用方式**：
- 執行 `/plugin` 或 `claude mcp list` 確認 `skillhub` 已啟用；
- 在對話中提問：*"Open SkillHub dashboard"* 或 *"檢視目前專案用到了哪些技能與外掛"*。

---

### 3. Claude 桌面端（Claude Desktop）

1. 前往 [GitHub Releases](https://github.com/superwallex/skillhub/releases) 下載 **`rocky-skillhub-mcp.mcpb`**。
2. **雙擊 `.mcpb` 檔案**，在彈窗中點擊安裝即可使用（無需手動編輯 `claude_desktop_config.json`）。

---

### 4. Antigravity

複製儲存庫並執行安裝腳本：

```bash
git clone https://github.com/superwallex/skillhub.git
cd skillhub
node adapters/install.mjs --target antigravity
```

**使用方式**：
- 從左側全域欄、右側邊欄 `+` 選單開啟 **SkillHub**，或在對話中直接輸入 *"Open SkillHub"*。
- 在詳情頁的專案使用紀錄中點擊 **Open Session**，即可定位回當時的 Antigravity 對話。

---

## 隱私與安全機制

SkillHub **100% 本機執行**，對現有用戶端設定保持**嚴格唯讀**：

1. **零雲端上傳**：絕不向外傳送原始碼、提示詞、對話日誌或資產清單。
2. **白名單讀取**：讀取 `~/.gemini/config/config.json`、`~/.codex/config.toml`、`~/.claude/settings.json` 時僅擷取外掛開關與專案路徑，自動忽略 `env`、`apiKey`、`token`、`secret`、`password` 等敏感欄位。
3. **金鑰正規脫敏**：解析 `SKILL.md` / `README.md` 時自動過濾常見金鑰與憑證格式。
4. **獨立資料儲存**：個人備忘與快取僅儲存在 `~/.skillhub/` 目錄下。
5. **受控目錄開啟**：開啟本機目錄操作僅允許存取已索引資產與專案路徑白名單。

更多說明請參閱 [SECURITY.zh-TW.md](SECURITY.zh-TW.md)。

---

## 本機開發

```bash
npm install
npm run lint
npm run build        # 建置 ui/app.html 與獨立服務端 bundle
npm run build:mcpb   # 產生 dist/rocky-skillhub-mcp.mcpb
npm test             # 執行單元測試與整合測試
```

## 相關文件

- [技術架構設計](docs/ARCHITECTURE.zh-TW.md)
- [用戶端掛載適配器說明](adapters/README.zh-TW.md)
- [參與貢獻指南](CONTRIBUTING.zh-TW.md)
- [安全與隱私政策](SECURITY.zh-TW.md)

## 授權條款

基於 [MIT License](LICENSE) 開源發布。
