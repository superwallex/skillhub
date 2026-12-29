# 安全與隱私政策 (Security Policy)

> [English](SECURITY.md) | [Français](SECURITY.fr.md) | [Deutsch](SECURITY.de.md) | [Español](SECURITY.es.md) | [Português](SECURITY.pt.md) | [日本語](SECURITY.ja.md) | [한국어](SECURITY.ko.md) | [简体中文](SECURITY.zh-CN.md) | 繁體中文

## 資料處理原則

**SkillHub** 是一款純本機執行的桌面級輔助工具：

1. **全本機掃描**：外掛清單、技能檔案與專案對話紀錄皆僅於本機讀取與索引，**絕不向任何外部伺服器回傳使用者原始碼、對話歷史、Token 或個人筆記**。
2. **敏感資訊隔離**：掃描各類用戶端設定檔（如 `config.toml`、`settings.json`）時，採用白名單機制僅擷取已安裝外掛/技能識別碼與工作區路徑，絕不解析、顯示或快取 API Key、環境變數金鑰或帳號憑證。
3. **唯讀安全邊界**：預設對所有用戶端目錄執行唯讀掃描，使用者個人備忘與摘要快取僅寫入 SkillHub 自有的獨立本機儲存目錄（`~/.skillhub/`）。

## 漏洞回報

如發現潛在安全風險或敏感資訊外洩途徑，請勿公開提交至一般 Issue，請透過儲存庫安全通報管道（GitHub Security Advisories）私下聯繫維護者處理。
