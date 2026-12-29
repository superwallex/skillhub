# SkillHub Client-Adapter

> [English](README.md) | [Français](README.fr.md) | Deutsch | [Español](README.es.md) | [Português](README.pt.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md)

SkillHub liefert eine vorgefertigte, abhängigkeitsfreie Laufzeit (`bundle/skillhub-mcp.mjs`) sowie Marketplace-Manifeste für **Antigravity**, **Codex** und **Claude**.

## Marketplace- & Paket-Installation (Empfohlen)

- **Codex**: `codex plugin marketplace add superwallex/skillhub` -> `codex plugin add skillhub@superwallex-skillhub`
- **Claude Code**: `/plugin marketplace add superwallex/skillhub` -> `/plugin install skillhub@superwallex-skillhub`
- **Claude Desktop**: `rocky-skillhub-mcp.mcpb` aus GitHub Releases herunterladen und per Doppelklick installieren.

## Lokaler Installer (`adapters/install.mjs`)

Für lokal geklonte Repositories:

```bash
# Zielpfade ohne Schreiben von Dateien prüfen
node adapters/install.mjs --dry-run

# Für alle drei Clients installieren (legt .bak-skillhub-Backups an)
node adapters/install.mjs --target all

# Oder nur für einen einzelnen Client installieren
node adapters/install.mjs --target antigravity
node adapters/install.mjs --target codex
node adapters/install.mjs --target claude
```
