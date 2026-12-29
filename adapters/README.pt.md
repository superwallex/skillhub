# Adaptadores de Clientes do SkillHub

> [English](README.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | Português | [日本語](README.ja.md) | [한국어](README.ko.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md)

O SkillHub oferece um runtime pré-compilado sem dependências (`bundle/skillhub-mcp.mjs`) e manifestos de marketplace para **Antigravity**, **Codex** e **Claude**.

## Instalação via Marketplace ou pacote (Recomendado)

- **Codex**: `codex plugin marketplace add superwallex/skillhub` -> `codex plugin add skillhub@superwallex-skillhub`
- **Claude Code**: `/plugin marketplace add superwallex/skillhub` -> `/plugin install skillhub@superwallex-skillhub`
- **Claude Desktop**: baixe `rocky-skillhub-mcp.mcpb` em GitHub Releases e dê um duplo clique para instalar.

## Instalador Local (`adapters/install.mjs`)

Para repositórios clonados localmente:

```bash
# Visualizar caminhos de destino sem gravar arquivos
node adapters/install.mjs --dry-run

# Instalar para os três clientes (cria backups .bak-skillhub)
node adapters/install.mjs --target all

# Ou instalar para apenas um cliente
node adapters/install.mjs --target antigravity
node adapters/install.mjs --target codex
node adapters/install.mjs --target claude
```
