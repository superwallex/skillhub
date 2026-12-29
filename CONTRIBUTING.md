# Contributing

> English | [Français](CONTRIBUTING.fr.md) | [Deutsch](CONTRIBUTING.de.md) | [Español](CONTRIBUTING.es.md) | [Português](CONTRIBUTING.pt.md) | [日本語](CONTRIBUTING.ja.md) | [한국어](CONTRIBUTING.ko.md) | [简体中文](CONTRIBUTING.zh-CN.md) | [繁體中文](CONTRIBUTING.zh-TW.md)

Thank you for your interest in **SkillHub**! Issues, new client directory adapters, and UX improvements are always welcome.

## Development Principles

1. **Keep core logic decoupled from client adapters**: Put cross-client scanning, parsing, and caching in `shared/` and `ui/`. Keep host-specific differences (such as sidebar entrypoints or session jump protocols) strictly inside `server/` or `adapters/`.
2. **Strictly read-only on existing assistant configs**: SkillHub is a read-only asset cheat-sheet and project correlation board. Never modify Antigravity, Codex, or Claude enablement or installation configs from the dashboard.
3. **Clear copy and restrained UI**: Present plain, practical wording and actionable prompts to users instead of exposing internal protocol jargon.

## Pull Request Workflow

1. Fork the repository and create a feature branch from `main` (e.g., `feat/codex-session-parser`).
2. Ensure type checks, builds, and tests pass locally (`npm run lint && npm run build && npm test`).
3. Describe the change motivation, affected scope, and verification results in your Pull Request using the PR template.
