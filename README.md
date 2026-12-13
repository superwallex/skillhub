# SkillHub (`rocky-skillhub-mcp`)

> English | [简体中文](README.zh-CN.md)

A local-first, unified **skills & plugins inventory and cheat-sheet dashboard** for **Antigravity, Codex, and Claude (Desktop & CLI)**.

When you install dozens of plugins and skills across multiple AI coding assistants, it becomes easy to forget what each one does, which prompt triggers it, and which workspace actually uses it. **SkillHub** indexes all three clients from a single local codebase and turns scattered `SKILL.md` / `plugin.json` files into a clean, searchable desktop dashboard with copyable prompts and cross-client gap alerts.

---

## Key Features

- **Unified Three-Client Scanning**: Automatically indexes Antigravity (`~/.gemini/`), shared skills (`~/.agents/skills/`), Codex (`~/.codex/`), Claude (`~/.claude/`), and project-level `.agents/skills/` / `AGENTS.md` / `CLAUDE.md` configs.
- **Structured Cheat Sheets & Copyable Prompts**: Distills raw Markdown docs into concise overview cards, grouped sub-capabilities, one-click copyable trigger prompts, and practical tips.
- **Cross-Client Sync Matrix**: Highlights whether each skill or plugin is enabled in Antigravity, Codex, or Claude, and suggests one-line sync or shared-directory commands when gaps exist.
- **Project Usage & Session Lookup**: Correlates static project config and local session logs (Antigravity `transcript.jsonl` and Codex `sessions/*.jsonl`) to show which projects use each asset, with session jump in Antigravity and graceful fallback in Codex/Claude.
- **Persistent Personal Notes**: Save custom flags, reminders, and workflow notes locally in `~/.skillhub/user-data.json` with auto-save.
- **Bilingual UI (English Default)**: Ships in English by default and supports one-click switching between `EN` and `中文`.
- **Zero-Dependency Bundle**: Pre-bundled into a self-contained single file (`bundle/skillhub-mcp.mjs`), so marketplace installs run immediately without `npm install` or build steps.

---

## Quick Install (Zero Build Needed)

### 1. Codex (Desktop & CLI) — GitHub Plugin Marketplace

```bash
codex plugin marketplace add superwallex/skillhub
codex plugin add skillhub@superwallex-skillhub
```

*(Once published to npm as `rocky-skillhub-mcp`, you can also use: `codex mcp add skillhub -- npx -y rocky-skillhub-mcp`.)*

**How to use in Codex**:
- Ask in Codex Desktop or CLI:
  - *"Open SkillHub to show all installed skills and plugins"*
  - *"Check cross-client sync gaps across Antigravity, Codex, and Claude"*
  - *"Export a Markdown cheat sheet via SkillHub"*

---

### 2. Claude Code (CLI & IDE) — GitHub Plugin Marketplace

Inside a Claude Code session:

```text
/plugin marketplace add superwallex/skillhub
/plugin install skillhub@superwallex-skillhub
```

Or from your terminal:

```bash
claude plugin marketplace add superwallex/skillhub
claude plugin install skillhub@superwallex-skillhub
```

*(Once published to npm as `rocky-skillhub-mcp`, you can also run: `claude mcp add skillhub --scope user -- npx -y rocky-skillhub-mcp`.)*

**How to use in Claude Code**:
- Run `claude mcp list` or `/plugin` to verify `skillhub` is active.
- Ask: *"Open SkillHub dashboard"* or *"List skills needing structured cheat-sheet guides"*.

---

### 3. Claude Desktop — One-Click `.mcpb` Bundle

1. Download **`rocky-skillhub-mcp.mcpb`** from [GitHub Releases](https://github.com/superwallex/skillhub/releases).
2. **Double-click** the `.mcpb` file to install it directly in Claude Desktop (no JSON editing required).

*(Or build it locally anytime with `npm run build && npm run build:mcpb` -> `dist/rocky-skillhub-mcp.mcpb`.)*

---

### 4. Antigravity

Because `bundle/skillhub-mcp.mjs` is pre-built in the repo, no `npm install` is required for end users:

```bash
git clone https://github.com/superwallex/skillhub.git
cd skillhub
node adapters/install.mjs --target antigravity
```

Launch **SkillHub** from the left sidebar or side-pane `+` menu, or type *"Open SkillHub"* in chat.

---

## Privacy & Security

SkillHub is **100% local and read-only** toward your existing assistant configurations:

1. **Zero Cloud Telemetry**: No source code, prompts, session logs, or asset lists ever leave your machine.
2. **Allowlist-Only Config Reading**: When reading `~/.gemini/config/config.json`, `~/.codex/config.toml`, or `~/.claude/settings.json`, SkillHub extracts only plugin enablement flags and project paths—ignoring `env`, `apiKey`, `token`, `secret`, `password`, and `credentials`.
3. **Regex Redaction**: Text extracted from `SKILL.md` / `README.md` passes through secret-redaction patterns before rendering or caching.
4. **Isolated Local Storage**: User notes and distilled summaries are stored strictly under `~/.skillhub/` (`user-data.json`, `summaries-cache.json`, `session-index-cache.json`), never modifying Antigravity, Codex, or Claude config files.
5. **Allowlisted Folder Reveal**: The `open_local_path` action only opens directories present in the scanned asset or project allowlist.

See [SECURITY.md](SECURITY.md) for more details.

---

## Repository Structure

```text
SkillHub/
├── .agents/plugins/          # Codex GitHub marketplace manifest
├── .claude-plugin/           # Claude Code plugin & marketplace manifests
├── .codex-plugin/            # Codex plugin & local MCP server manifests
├── .github/workflows/        # CI checks & automated .mcpb GitHub Release
├── assets/                   # Shared plugin icon
├── bundle/                   # Pre-built zero-dependency server bundle (skillhub-mcp.mjs)
├── skills/                   # Shared SkillHub SKILL.md
├── shared/                   # Scanners, TOML/Markdown parsers, redaction & cache
├── server/                   # MCP server source & tool registrations
├── ui/                       # Dashboard TypeScript source & built HTML
├── scripts/                  # UI, single-file server, and .mcpb packagers
├── adapters/                 # Cross-client local installer script & templates
├── tests/                    # Unit tests & MCP stdio E2E tests
└── docs/                     # Product specification, architecture & prototype
```

---

## Development & Publishing

Requires **Node.js `>= 20.0.0`** (Node 22+ recommended).

```bash
npm install
npm run lint
npm run build        # Rebuilds ui/app.html and bundle/skillhub-mcp.mjs
npm run build:mcpb   # Generates dist/rocky-skillhub-mcp.mcpb
npm test             # Runs unit + stdio E2E tests
```

To publish to npm in the future (package name `rocky-skillhub-mcp`):

```bash
npm login
npm publish --access public
```

## License

Released under the [MIT License](LICENSE).
