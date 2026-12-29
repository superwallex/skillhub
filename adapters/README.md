# SkillHub Client Adapters

> English | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md)

SkillHub provides pre-built zero-dependency runtime (`bundle/skillhub-mcp.mjs`) and repository marketplace manifests across **Antigravity**, **Codex**, and **Claude**.

## Marketplace & Bundle Installs (Recommended)

- **Codex**: `codex plugin marketplace add superwallex/skillhub` -> `codex plugin add skillhub@superwallex-skillhub`
- **Claude Code**: `/plugin marketplace add superwallex/skillhub` -> `/plugin install skillhub@superwallex-skillhub`
- **Claude Desktop**: Download `rocky-skillhub-mcp.mcpb` from GitHub Releases and double-click to install.

## Local Installer (`adapters/install.mjs`)

For local cloned checkouts:

```bash
# Preview target paths without writing files
node adapters/install.mjs --dry-run

# Install for all three clients (creates .bak-skillhub backups)
node adapters/install.mjs --target all

# Or install for a single client
node adapters/install.mjs --target antigravity
node adapters/install.mjs --target codex
node adapters/install.mjs --target claude
```
