# Arquitetura Técnica do SkillHub

> [English](ARCHITECTURE.md) | [Français](ARCHITECTURE.fr.md) | [Deutsch](ARCHITECTURE.de.md) | [Español](ARCHITECTURE.es.md) | Português | [日本語](ARCHITECTURE.ja.md) | [한국어](ARCHITECTURE.ko.md) | [简体中文](ARCHITECTURE.zh-CN.md) | [繁體中文](ARCHITECTURE.zh-TW.md)

## 1. Decisão Central: Um Único Núcleo para Três Clientes

Para evitar desenvolver e manter três bases de código separadas para Antigravity, Codex e Claude Code, o SkillHub adota o padrão aberto **MCP Apps (SEP-1865)**, fazendo com que **um único repositório atenda aos três clientes**:

```text
Repositório Principal do SkillHub
├── shared/          # Scanner local somente leitura (3 clientes + logs de sessão + cache)
├── ui/              # Painel SPA (estilo desktop workbench via MCP Apps JSON-RPC)
├── server/          # Servidor MCP local (registra recurso ui:// e ferramentas com metadados)
└── adapters/        # Scripts de instalação e manifestos apontando para o mesmo servidor
```

## 2. Compatibilidade e Degradação Graciosa

1. **Metadados unificados de recurso e entrada**:
   - Expõe `ui://skillhub/board.html` com `mimeType: "text/html;profile=mcp-app"`.
   - Declara no `_meta` o padrão `ui.resourceUri`, as entradas laterais do Antigravity (`com.google.antigravity/ui` para `global` e `aux_pane`) e dicas de widget da OpenAI sem conflitos.
2. **Adaptação às capacidades do host**:
   - **Antigravity**: abre pelo ícone da barra lateral e permite ir direto para a sessão histórica de cada projeto.
   - **Codex / Claude (Desktop e CLI)**: monta o mesmo runtime local (`bundle/skillhub-mcp.mjs` ou `server/index.mjs`) exibindo o mesmo painel; sem suporte a salto de conversa, o botão alterna automaticamente para copiar o ID da sessão ou abrir a pasta do projeto.
3. **Layout responsivo**:
   - A área de trabalho alterna automaticamente entre coluna única (painel estreito) e duas colunas (tela cheia) conforme a largura do contêiner.
