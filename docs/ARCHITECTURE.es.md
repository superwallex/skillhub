# Arquitectura técnica de SkillHub

> [English](ARCHITECTURE.md) | [Français](ARCHITECTURE.fr.md) | [Deutsch](ARCHITECTURE.de.md) | Español | [Português](ARCHITECTURE.pt.md) | [日本語](ARCHITECTURE.ja.md) | [한국어](ARCHITECTURE.ko.md) | [简体中文](ARCHITECTURE.zh-CN.md) | [繁體中文](ARCHITECTURE.zh-TW.md)

## 1. Decisión central: un único núcleo para tres clientes

Para evitar desarrollar y mantener tres bases de código distintas para Antigravity, Codex y Claude Code, SkillHub adopta el estándar abierto **MCP Apps (SEP-1865)** y logra que **un solo repositorio funcione en los tres clientes**:

```text
Repositorio principal de SkillHub
├── shared/          # Escáner local de solo lectura (3 clientes + registros de sesión + caché)
├── ui/              # Interfaz de tablero en una sola página (vía MCP Apps JSON-RPC)
├── server/          # Servidor MCP local (registra el recurso ui:// y herramientas con metadatos)
└── adapters/        # Scripts de instalación y manifiestos que montan el mismo servidor
```

## 2. Compatibilidad entre clientes y degradación elegante

1. **Metadatos unificados de recurso y entrada**:
   - Sirve `ui://skillhub/board.html` con `mimeType: "text/html;profile=mcp-app"`.
   - Declara en `_meta` el estándar `ui.resourceUri`, las entradas laterales de Antigravity (`com.google.antigravity/ui` para `global` y `aux_pane`) y sugerencias de widget de OpenAI sin conflictos.
2. **Degradación según capacidades del entorno**:
   - **Antigravity**: se inicia desde el icono lateral y permite saltar directamente a la sesión histórica de cada proyecto.
   - **Codex / Claude (Desktop y CLI)**: monta exactamente el mismo binario local (`bundle/skillhub-mcp.mjs` o `server/index.mjs`) para mostrar la misma interfaz; fuera de Antigravity, las acciones de sesión pasan limpiamente a copiar el ID de sesión o abrir la carpeta del proyecto.
3. **Diseño adaptable**:
   - El área principal cambia automáticamente entre una columna (panel lateral estrecho) y dos columnas (vista completa) según el ancho disponible.
