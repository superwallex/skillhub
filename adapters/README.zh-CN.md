# SkillHub 客户端挂载适配器

> [English](README.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | 简体中文 | [繁體中文](README.zh-TW.md)

SkillHub 内置预构建零依赖单文件运行时（`bundle/skillhub-mcp.mjs`），并为 **Antigravity**、**Codex** 与 **Claude** 提供统一的市场插件清单。

## 市场与安装包安装（推荐）

- **Codex**：`codex plugin marketplace add superwallex/skillhub` -> `codex plugin add skillhub@superwallex-skillhub`
- **Claude Code**：`/plugin marketplace add superwallex/skillhub` -> `/plugin install skillhub@superwallex-skillhub`
- **Claude Desktop**：前往 GitHub Releases 下载 `rocky-skillhub-mcp.mcpb` 双击安装。

## 本地安装脚本（`adapters/install.mjs`）

适用于克隆仓库后的本地挂载：

```bash
# 仅预览目标路径，不写入磁盘
node adapters/install.mjs --dry-run

# 一次同时安装三端（修改原配置前自动生成 .bak-skillhub 备份）
node adapters/install.mjs --target all

# 或仅安装单个客户端
node adapters/install.mjs --target antigravity
node adapters/install.mjs --target codex
node adapters/install.mjs --target claude
```
