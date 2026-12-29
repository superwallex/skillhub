# SkillHub

> English | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md)

A local-first, unified **skills & plugins inventory and cheat-sheet dashboard** for **Antigravity, Codex, and Claude (Desktop & CLI)**.

When you install dozens of plugins and skills across multiple AI coding assistants, it becomes easy to forget what each one does, which prompt triggers it, and which workspace uses it. **SkillHub** indexes all three clients from one local workbench and turns scattered `SKILL.md` and `plugin.json` files into a clean, searchable dashboard with copyable prompts and cross-client gap alerts.

![SkillHub Overview](docs/screenshots/dashboard-overview.png)

---

## Features

- **Unified Three-Client Scanning**: Indexes Antigravity (`~/.gemini/`), shared skills (`~/.agents/skills/`), Codex (`~/.codex/`), Claude (`~/.claude/`), and project-level `.agents/skills/`, `AGENTS.md`, and `CLAUDE.md` configs.
- **Structured Cheat Sheets & Copyable Prompts**: Organizes each plugin or skill into clear overview cards, grouped sub-commands, one-click copyable prompts, and practical usage tips.
- **Cross-Client Sync Matrix**: Shows whether each capability is enabled across Antigravity, Codex, and Claude, with one-line sync or shared-directory commands for missing clients.
- **Project Usage & Session Lookup**: Correlates static project configs and local session logs (Antigravity `transcript.jsonl` and Codex `sessions/*.jsonl`) to surface which projects use each asset.
- **Persistent Personal Notes**: Save custom flags, reminders, and workflow notes locally in `~/.skillhub/user-data.json` with auto-save.
- **9-Language UI (English Default)**: Supports English, Français, Deutsch, Español, Português, 日本語, 한국어, 简体中文, and 繁體中文 via the top-bar language selector (persisted locally).

<details>
<summary>View Asset Detail & Command Cheat-Sheet Screen</summary>

![SkillHub Asset Detail](docs/screenshots/asset-detail.png)

</details>

---

## Installation & Usage

Requires **Node.js `>= 20.0.0`** (Node 22+ recommended) on your machine, or use the `.mcpb` desktop bundle for Claude Desktop. The repository ships with a pre-built zero-dependency runtime (`bundle/skillhub-mcp.mjs`), so cloned installs work without running `npm install`.

| Client | Supported | Recommended Install | Local Script Option |
| :--- | :---: | :--- | :--- |
| **Antigravity** | ✅ | `git clone` + `node adapters/install.mjs --target antigravity` | `--target antigravity` |
| **Claude Code (CLI & IDE)** | ✅ | `/plugin marketplace add superwallex/skillhub` → `/plugin install skillhub@superwallex-skillhub` | `--target claude` |
| **Codex (Desktop & CLI)** | ✅ | `codex plugin marketplace add superwallex/skillhub` → `codex plugin add skillhub@superwallex-skillhub` | `--target codex` |
| **Claude Desktop** | ✅ | Double-click `rocky-skillhub-mcp.mcpb` from Releases | — |

> **Install all three at once (after cloning)**: run `node adapters/install.mjs --dry-run` to preview target paths, then `node adapters/install.mjs --target all` (automatically creates `.bak-skillhub` backups before editing existing configs).

### 1. Codex (Desktop & CLI)

Install from the GitHub plugin marketplace:

```bash
codex plugin marketplace add superwallex/skillhub
codex plugin add skillhub@superwallex-skillhub
```

**Usage**:
- In Codex Desktop or CLI, ask:
  - *"Open SkillHub to show all installed skills and plugins"*
  - *"Check cross-client sync gaps across Antigravity, Codex, and Claude"*
  - *"Export a Markdown cheat sheet via SkillHub"*

---

### 2. Claude Code (CLI & IDE)

Install inside a Claude Code session:

```text
/plugin marketplace add superwallex/skillhub
/plugin install skillhub@superwallex-skillhub
```

Or install from your terminal:

```bash
claude plugin marketplace add superwallex/skillhub
claude plugin install skillhub@superwallex-skillhub
```

**Usage**:
- Run `/plugin` or `claude mcp list` to verify `skillhub` is enabled.
- Ask in chat:
  - *"Open SkillHub dashboard"*
  - *"List skills that need structured cheat-sheet guides"*
  - *"Which skills and plugins are used in this project?"*

---

### 3. Claude Desktop

1. Download **`rocky-skillhub-mcp.mcpb`** from [GitHub Releases](https://github.com/superwallex/skillhub/releases).
2. **Double-click** the `.mcpb` file to install it directly in Claude Desktop.

---

### 4. Antigravity

Clone the repository and run the installer:

```bash
git clone https://github.com/superwallex/skillhub.git
cd skillhub
node adapters/install.mjs --target antigravity
```

**Usage**:
- Launch **SkillHub** from the left global sidebar or the right side-pane `+` menu, or ask *"Open SkillHub"* in chat.
- Inside any project usage record, click **"Open Session"** to locate the corresponding Antigravity conversation.

---

## Privacy & Security

SkillHub runs **100% locally** and treats existing assistant configurations as **read-only**:

1. **Zero Network Telemetry**: No source code, prompts, session logs, or asset lists leave your machine.
2. **Allowlist-Only Config Reading**: Reads only plugin enablement flags and project paths from `~/.gemini/config/config.json`, `~/.codex/config.toml`, and `~/.claude/settings.json`—ignoring `env`, `apiKey`, `token`, `secret`, `password`, and `credentials`.
3. **Secret Redaction**: Extracted Markdown text passes through secret-redaction patterns before rendering or caching.
4. **Isolated Storage**: Personal notes and distilled summaries are saved only under `~/.skillhub/`.
5. **Allowlisted Folder Reveal**: Opening local directories is restricted strictly to indexed asset and project paths.

See [SECURITY.md](SECURITY.md) for details.

---

## Local Development

```bash
npm install
npm run lint
npm run build        # Build ui/app.html and standalone server bundle
npm run build:mcpb   # Build dist/rocky-skillhub-mcp.mcpb
npm test             # Run unit and integration tests
```

## Documentation

- [Technical Architecture](docs/ARCHITECTURE.md)
- [Client Adapters & Local Installer](adapters/README.md)
- [Contributing Guide](CONTRIBUTING.md)
- [Security Policy](SECURITY.md)

## License

Released under the [MIT License](LICENSE).
