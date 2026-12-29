# Adaptateurs clients SkillHub

> [English](README.md) | Français | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md)

SkillHub fournit un runtime précompilé sans dépendance (`bundle/skillhub-mcp.mjs`) et les manifestes de marketplace pour **Antigravity**, **Codex** et **Claude**.

## Installation via Marketplace ou paquet (recommandé)

- **Codex** : `codex plugin marketplace add superwallex/skillhub` -> `codex plugin add skillhub@superwallex-skillhub`
- **Claude Code** : `/plugin marketplace add superwallex/skillhub` -> `/plugin install skillhub@superwallex-skillhub`
- **Claude Desktop** : téléchargez `rocky-skillhub-mcp.mcpb` depuis GitHub Releases et double-cliquez pour installer.

## Installeur local (`adapters/install.mjs`)

Pour un dépôt cloné localement :

```bash
# Prévisualiser les chemins cibles sans modifier de fichiers
node adapters/install.mjs --dry-run

# Installer pour les trois clients (crée des sauvegardes .bak-skillhub)
node adapters/install.mjs --target all

# Ou installer pour un seul client
node adapters/install.mjs --target antigravity
node adapters/install.mjs --target codex
node adapters/install.mjs --target claude
```
