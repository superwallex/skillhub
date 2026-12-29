# Mitwirken (Contributing)

> [English](CONTRIBUTING.md) | [Français](CONTRIBUTING.fr.md) | Deutsch | [Español](CONTRIBUTING.es.md) | [Português](CONTRIBUTING.pt.md) | [日本語](CONTRIBUTING.ja.md) | [한국어](CONTRIBUTING.ko.md) | [简体中文](CONTRIBUTING.zh-CN.md) | [繁體中文](CONTRIBUTING.zh-TW.md)

Vielen Dank für Ihr Interesse an **SkillHub**! Issues, neue Client-Adapter und Verbesserungen der Benutzerführung sind herzlich willkommen.

## Entwicklungsprinzipien

1. **Kernlogik von Client-Adaptern trennen**: Clientübergreifendes Scannen, Parsen und Caching gehören in `shared/` und `ui/`. Host-spezifische Unterschiede (wie Sidebar-Einstiege oder Sitzungssprünge) bleiben auf `server/` oder `adapters/` beschränkt.
2. **Strikt schreibgeschützt für bestehende Assistenten-Configs**: SkillHub ist ein schreibgeschütztes Inventar- und Kurzreferenz-Board. Ändern Sie niemals Aktivierungs- oder Installationsdateien von Antigravity, Codex oder Claude direkt aus dem Dashboard.
3. **Klare Texte & ruhige Oberfläche**: Verwenden Sie verständliche Formulierungen und praktische Prompts statt internem Protokolljargon.

## Pull-Request-Ablauf

1. Forken Sie das Repository und erstellen Sie einen Feature-Branch von `main` (z. B. `feat/codex-session-parser`).
2. Stellen Sie sicher, dass Typprüfung, Build und Tests lokal bestehen (`npm run lint && npm run build && npm test`).
3. Beschreiben Sie Zweck, Umfang und Testergebnisse gemäß der PR-Vorlage.
