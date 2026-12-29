# SkillHub

> [English](README.md) | [Français](README.fr.md) | Deutsch | [Español](README.es.md) | [Português](README.pt.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md)

Ein lokales, zentrales **Inventar- und Kurzreferenz-Dashboard für Skills & Plugins** für **Antigravity, Codex und Claude (Desktop & CLI)**.

Wer dutzende Plugins und Skills über mehrere KI-Coding-Assistenten hinweg installiert, verliert leicht den Überblick über Zweck, Auslöse-Prompts und Projektverwendung. **SkillHub** indiziert alle drei Clients in einer lokalen Oberfläche und verwandelt verstreute `SKILL.md`- und `plugin.json`-Dateien in ein durchsuchbares Board mit kopierbaren Prompts und Sync-Lücken-Hinweisen.

![SkillHub Übersicht](docs/screenshots/dashboard-overview.png)

---

## Funktionen

- **Einheitlicher Drei-Client-Scan**: Indiziert Antigravity (`~/.gemini/`), geteilte Skills (`~/.agents/skills/`), Codex (`~/.codex/`), Claude (`~/.claude/`) sowie projektbezogene `.agents/skills/`-, `AGENTS.md`- und `CLAUDE.md`-Dateien.
- **Strukturierte Kurzreferenzen & kopierbare Prompts**: Bereitet Plugins und Skills als Übersichtskarten mit gruppierten Unterbefehlen, Ein-Klick-Prompts und Praxistipps auf.
- **Clientübergreifende Sync-Matrix**: Zeigt den Aktivierungsstatus in Antigravity, Codex und Claude samt Einzeiler-Hinweisen zum Nachziehen fehlender Clients.
- **Projektverwendung & Sitzungszuordnung**: Verbindet statische Projektkonfigurationen mit lokalen Sitzungsprotokollen (Antigravity `transcript.jsonl` und Codex `sessions/*.jsonl`).
- **Lokale persönliche Notizen**: Speichert eigene Flags, Grenzen und Erinnerungen automatisch in `~/.skillhub/user-data.json`.
- **9-sprachige Oberfläche (Standard Englisch)**: Unterstützt English, Français, Deutsch, Español, Português, 日本語, 한국어, 简体中文 und 繁體中文 über die Sprachauswahl in der Kopfzeile.

<details>
<summary>Detailansicht eines Assets mit Befehls-Kurzreferenz anzeigen</summary>

![SkillHub Detailansicht](docs/screenshots/asset-detail.png)

</details>

---

## Installation & Nutzung

Benötigt **Node.js `>= 20.0.0`** (Node 22+ empfohlen) oder das `.mcpb`-Desktop-Paket für Claude Desktop. Das Repository enthält ein vorgefertigtes, abhängigkeitsfreies Bundle (`bundle/skillhub-mcp.mjs`), sodass nach dem Klonen kein `npm install` nötig ist.

| Client | Unterstützt | Empfohlene Installation | Lokales Skript |
| :--- | :---: | :--- | :--- |
| **Antigravity** | ✅ | `git clone` + `node adapters/install.mjs --target antigravity` | `--target antigravity` |
| **Claude Code (CLI & IDE)** | ✅ | `/plugin marketplace add superwallex/skillhub` → `/plugin install skillhub@superwallex-skillhub` | `--target claude` |
| **Codex (Desktop & CLI)** | ✅ | `codex plugin marketplace add superwallex/skillhub` → `codex plugin add skillhub@superwallex-skillhub` | `--target codex` |
| **Claude Desktop** | ✅ | `rocky-skillhub-mcp.mcpb` aus den Releases doppelklicken | — |

> **Alle drei Clients auf einmal installieren (nach dem Klonen)**: erst `node adapters/install.mjs --dry-run` zur Vorschau ausführen, danach `node adapters/install.mjs --target all` (legt automatisch `.bak-skillhub`-Backups an).

### 1. Codex (Desktop & CLI)

Installation über den GitHub-Plugin-Marketplace:

```bash
codex plugin marketplace add superwallex/skillhub
codex plugin add skillhub@superwallex-skillhub
```

**Verwendung**:
- In Codex Desktop oder CLI fragen:
  - *"Open SkillHub to show all installed skills and plugins"*
  - *"Check cross-client sync gaps across Antigravity, Codex, and Claude"*
  - *"Export a Markdown cheat sheet via SkillHub"*

---

### 2. Claude Code (CLI & IDE)

In einer Claude-Code-Sitzung ausführen:

```text
/plugin marketplace add superwallex/skillhub
/plugin install skillhub@superwallex-skillhub
```

Oder im Terminal:

```bash
claude plugin marketplace add superwallex/skillhub
claude plugin install skillhub@superwallex-skillhub
```

**Verwendung**:
- Mit `/plugin` oder `claude mcp list` prüfen, ob `skillhub` aktiv ist.
- Im Chat fragen:
  - *"Open SkillHub dashboard"*
  - *"List skills that need structured cheat-sheet guides"*
  - *"Which skills and plugins are used in this project?"*

---

### 3. Claude Desktop

1. Lade **`rocky-skillhub-mcp.mcpb`** aus den [GitHub Releases](https://github.com/superwallex/skillhub/releases) herunter.
2. **Doppelklicke** die `.mcpb`-Datei, um sie direkt in Claude Desktop zu installieren.

---

### 4. Antigravity

Repository klonen und Installationsskript ausführen:

```bash
git clone https://github.com/superwallex/skillhub.git
cd skillhub
node adapters/install.mjs --target antigravity
```

**Verwendung**:
- **SkillHub** über die linke Seitenleiste, das `+`-Menü im rechten Seitenpanel oder per Chat (*"Open SkillHub"*) öffnen.
- In der Projektverwendung auf **Sitzung öffnen** klicken, um direkt zur passenden Antigravity-Sitzung zu springen.

---

## Datenschutz & Sicherheit

SkillHub läuft **zu 100 % lokal** und liest bestehende Client-Konfigurationen **ausschließlich schreibgeschützt**:

1. **Keine Netzwerk-Telemetrie**: Weder Quellcode noch Prompts, Sitzungslogs oder Bestandslisten verlassen dein Gerät.
2. **Allowlist-Konfigurationslesen**: Liest nur Plugin-Status und Projektpfade aus `~/.gemini/config/config.json`, `~/.codex/config.toml` und `~/.claude/settings.json` und ignoriert `env`, `apiKey`, `token`, `secret`, `password` und `credentials`.
3. **Automatische Secret-Maskierung**: Extrahierter Markdown-Text wird vor Anzeige oder Caching bereinigt.
4. **Isolierte Ablage**: Persönliche Notizen und Caches liegen ausschließlich unter `~/.skillhub/`.
5. **Geprüftes Ordneröffnen**: Das Öffnen lokaler Verzeichnisse ist strikt auf indizierte Pfade beschränkt.

Weitere Details stehen in [SECURITY.de.md](SECURITY.de.md).

---

## Lokale Entwicklung

```bash
npm install
npm run lint
npm run build        # Baut ui/app.html und das eigenständige Server-Bundle
npm run build:mcpb   # Erzeugt dist/rocky-skillhub-mcp.mcpb
npm test             # Führt Unit- und Integrationstests aus
```

## Dokumentation

- [Technische Architektur](docs/ARCHITECTURE.de.md)
- [Client-Adapter & lokaler Installer](adapters/README.de.md)
- [Mitwirken (Contributing)](CONTRIBUTING.de.md)
- [Sicherheitsrichtlinie](SECURITY.de.md)

## Lizenz

Veröffentlicht unter der [MIT License](LICENSE).
