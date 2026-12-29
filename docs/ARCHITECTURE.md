# SkillHub Technical Architecture

> English | [Français](ARCHITECTURE.fr.md) | [Deutsch](ARCHITECTURE.de.md) | [Español](ARCHITECTURE.es.md) | [Português](ARCHITECTURE.pt.md) | [日本語](ARCHITECTURE.ja.md) | [한국어](ARCHITECTURE.ko.md) | [简体中文](ARCHITECTURE.zh-CN.md) | [繁體中文](ARCHITECTURE.zh-TW.md)

## 1. Core Decision: One Core + Three-Client Mounting

Instead of building and maintaining three separate codebases for Antigravity, Codex, and Claude Code, SkillHub adopts the open **MCP Apps (SEP-1865)** standard so a **single codebase serves all three clients**:

```text
SkillHub Core Repository
├── shared/          # Read-only local scanner (3-client directories + session logs + note/summary cache)
├── ui/              # Single-page dashboard UI (desktop workbench style over MCP Apps JSON-RPC)
├── server/          # Local MCP Server (registers ui:// resource & tools with host metadata)
└── adapters/        # Install scripts & manifests mounting the same server entrypoint across clients
```

## 2. Client Compatibility & Graceful Degradation

1. **Unified Resource & Entrypoint Metadata**:
   - Serves `ui://skillhub/board.html` with `mimeType: "text/html;profile=mcp-app"`.
   - Declares standard `ui.resourceUri` alongside Antigravity sidebar entrypoints (`com.google.antigravity/ui` supporting `global` and `aux_pane`) and OpenAI widget hints in tool `_meta` without conflicts.
2. **Host Capability Fallbacks**:
   - **Antigravity**: Launches directly from the sidebar icon and supports jumping straight back to historical sessions from project usage rows.
   - **Codex / Claude (Desktop & CLI)**: Mounts the same local runtime (`bundle/skillhub-mcp.mjs` or `server/index.mjs`) to render the identical dashboard; when host messaging is unavailable, session actions fall back cleanly to copying the session ID or revealing the project folder.
3. **Responsive Layout Adaptation**:
   - The main workspace automatically switches between a single-column layout (narrow side pane) and a two-column layout (full-width panel) based on container width.
