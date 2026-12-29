# Security Policy

> English | [Français](SECURITY.fr.md) | [Deutsch](SECURITY.de.md) | [Español](SECURITY.es.md) | [Português](SECURITY.pt.md) | [日本語](SECURITY.ja.md) | [한국어](SECURITY.ko.md) | [简体中文](SECURITY.zh-CN.md) | [繁體中文](SECURITY.zh-TW.md)

## Data Handling Principles

**SkillHub** is a 100% local-first desktop companion tool:

1. **Full Local Scanning**: Plugin manifests, skill files, and project session logs are read and indexed strictly on your machine. **No source code, conversation history, tokens, or personal notes are ever sent to any external server.**
2. **Sensitive Data Isolation**: When scanning client configuration files (such as `config.toml` and `settings.json`), SkillHub uses an allowlist to extract only installed plugin/skill identifiers and workspace paths. It never parses, displays, or caches API keys, environment variable secrets, or account credentials.
3. **Read-Only Safety Boundary**: All assistant directories are scanned read-only. Personal notes and summary caches are written exclusively to SkillHub's own isolated local storage directory (`~/.skillhub/`).

## Reporting a Vulnerability

If you discover a potential security risk or sensitive data exposure path, please do not disclose it in a public Issue. Report it privately via GitHub Security Advisories on the repository so the maintainers can investigate and address it promptly.
