# Sicherheitsrichtlinie

> [English](SECURITY.md) | [Français](SECURITY.fr.md) | Deutsch | [Español](SECURITY.es.md) | [Português](SECURITY.pt.md) | [日本語](SECURITY.ja.md) | [한국어](SECURITY.ko.md) | [简体中文](SECURITY.zh-CN.md) | [繁體中文](SECURITY.zh-TW.md)

## Grundsätze zur Datenverarbeitung

**SkillHub** ist ein zu 100 % lokal arbeitendes Desktop-Werkzeug:

1. **Vollständig lokales Scannen**: Plugin-Manifeste, Skill-Dateien und Sitzungsprotokolle werden ausschließlich auf Ihrem Rechner gelesen und indiziert. **Quellcode, Gesprächsverläufe, Token oder persönliche Notizen werden niemals an externe Server übertragen.**
2. **Isolation sensibler Daten**: Beim Lesen von Client-Konfigurationsdateien (wie `config.toml` und `settings.json`) nutzt SkillHub eine Allowlist, um nur installierte Plugin-/Skill-Kennungen und Workspace-Pfade auszulesen. API-Keys, geheime Umgebungsvariablen oder Zugangsdaten werden weder geparst noch angezeigt oder zwischengespeichert.
3. **Schreibgeschützte Sicherheitsgrenze**: Alle Assistenten-Verzeichnisse werden ausschließlich lesend gescannt. Persönliche Notizen und Zusammenfassungs-Caches werden nur im isolierten lokalen Speicherverzeichnis von SkillHub (`~/.skillhub/`) abgelegt.

## Sicherheitslücken melden

Wenn Sie ein potenzielles Sicherheitsrisiko oder einen möglichen Datenabfluss entdecken, veröffentlichen Sie dies bitte nicht in einem öffentlichen Issue. Melden Sie den Fund vertraulich über GitHub Security Advisories im Repository.
