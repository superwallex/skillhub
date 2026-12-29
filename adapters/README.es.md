# Adaptadores de clientes de SkillHub

> [English](README.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | Español | [Português](README.pt.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md)

SkillHub incluye un binario precompilado sin dependencias (`bundle/skillhub-mcp.mjs`) y manifiestos de marketplace para **Antigravity**, **Codex** y **Claude**.

## Instalación vía Marketplace o paquete (Recomendado)

- **Codex**: `codex plugin marketplace add superwallex/skillhub` -> `codex plugin add skillhub@superwallex-skillhub`
- **Claude Code**: `/plugin marketplace add superwallex/skillhub` -> `/plugin install skillhub@superwallex-skillhub`
- **Claude Desktop**: descarga `rocky-skillhub-mcp.mcpb` desde GitHub Releases y haz doble clic para instalar.

## Instalador local (`adapters/install.mjs`)

Para copias clonadas localmente:

```bash
# Previsualizar rutas destino sin escribir archivos
node adapters/install.mjs --dry-run

# Instalar en los tres clientes (crea copias .bak-skillhub)
node adapters/install.mjs --target all

# O instalar en un solo cliente
node adapters/install.mjs --target antigravity
node adapters/install.mjs --target codex
node adapters/install.mjs --target claude
```
