# Technische Architektur von SkillHub

> [English](ARCHITECTURE.md) | [Français](ARCHITECTURE.fr.md) | Deutsch | [Español](ARCHITECTURE.es.md) | [Português](ARCHITECTURE.pt.md) | [日本語](ARCHITECTURE.ja.md) | [한국어](ARCHITECTURE.ko.md) | [简体中文](ARCHITECTURE.zh-CN.md) | [繁體中文](ARCHITECTURE.zh-TW.md)

## 1. Kernentscheidung: Ein Kern für drei Clients

Anstatt drei getrennte Codebasen für Antigravity, Codex und Claude Code zu pflegen, nutzt SkillHub den offenen **MCP Apps (SEP-1865)**-Standard, sodass **eine einzige Codebasis alle drei Clients abdeckt**:

```text
SkillHub-Kernrepository
├── shared/          # Schreibgeschützter lokaler Scanner (3-Client-Ordner + Sitzungslogs + Cache)
├── ui/              # Single-Page-Dashboard (Desktop-Workbench-Stil über MCP Apps JSON-RPC)
├── server/          # Lokaler MCP-Server (registriert ui://-Ressource & Tools mit Host-Metadaten)
└── adapters/        # Installationsskripte & Manifeste für denselben Server-Einstiegspunkt
```

## 2. Client-Kompatibilität & kontrolliertes Fallback

1. **Einheitliche Ressourcen- und Einstiegs-Metadaten**:
   - Stellt `ui://skillhub/board.html` mit `mimeType: "text/html;profile=mcp-app"` bereit.
   - Deklariert konfliktfrei `ui.resourceUri`, Antigravity-Sidebar-Einstiege (`com.google.antigravity/ui` für `global` und `aux_pane`) sowie OpenAI-Widget-Hinweise in `_meta`.
2. **Anpassung an Host-Fähigkeiten**:
   - **Antigravity**: Startet über das Sidebar-Symbol und ermöglicht den direkten Sprung zurück in vergangene Projekt-Sitzungen.
   - **Codex / Claude (Desktop & CLI)**: Bindet dieselbe lokale Laufzeit (`bundle/skillhub-mcp.mjs` oder `server/index.mjs`) für ein identisches Dashboard ein; fehlt die Host-Nachrichtenbrücke, schalten Sitzungsaktionen sauber auf das Kopieren der Sitzungs-ID oder das Öffnen des Projektordners um.
3. **Responsives Layout**:
   - Der Arbeitsbereich wechselt je nach Containerbreite automatisch zwischen einspaltiger (schmales Seitenpanel) und zweispaltiger Darstellung (Vollansicht).
