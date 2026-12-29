# SkillHub クライアントアダプター

> [English](README.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | 日本語 | [한국어](README.ko.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md)

SkillHub は依存不要のビルド済みランタイム（`bundle/skillhub-mcp.mjs`）と、**Antigravity**・**Codex**・**Claude** 向けのマーケットプレイスマニフェストを備えています。

## マーケットプレイス / パッケージ導入（推奨）

- **Codex**: `codex plugin marketplace add superwallex/skillhub` -> `codex plugin add skillhub@superwallex-skillhub`
- **Claude Code**: `/plugin marketplace add superwallex/skillhub` -> `/plugin install skillhub@superwallex-skillhub`
- **Claude Desktop**: GitHub Releases から `rocky-skillhub-mcp.mcpb` をダウンロードし、ダブルクリックで導入します。

## ローカルインストーラー (`adapters/install.mjs`)

クローンしたローカル環境向け：

```bash
# ファイルを書き込まずに対象パスをプレビュー
node adapters/install.mjs --dry-run

# 3 クライアントすべてに導入（.bak-skillhub バックアップを自動作成）
node adapters/install.mjs --target all

# または特定のクライアントのみ導入
node adapters/install.mjs --target antigravity
node adapters/install.mjs --target codex
node adapters/install.mjs --target claude
```
