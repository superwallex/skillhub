# SkillHub

> [English](README.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | Español | [Português](README.pt.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md)

Un panel local y unificado de **inventario y guías rápidas de skills y plugins** para **Antigravity, Codex y Claude (Desktop y CLI)**.

Cuando instalas decenas de plugins y skills en varios asistentes de programación con IA, es fácil olvidar qué hace cada uno, qué prompt lo activa y en qué proyecto se usa. **SkillHub** indexa los tres clientes desde una sola vista local y convierte archivos `SKILL.md` y `plugin.json` dispersos en un tablero buscable con prompts copiables y alertas de sincronización.

![Vista general de SkillHub](docs/screenshots/dashboard-overview.png)

---

## Características

- **Escaneo unificado de tres clientes**: indexa Antigravity (`~/.gemini/`), skills compartidos (`~/.agents/skills/`), Codex (`~/.codex/`), Claude (`~/.claude/`) y configuraciones de proyecto `.agents/skills/`, `AGENTS.md` y `CLAUDE.md`.
- **Guías estructuradas y prompts copiables**: organiza cada plugin o skill en tarjetas claras con subcomandos agrupados, prompts copiables en un clic y consejos prácticos.
- **Matriz de sincronización multicliente**: muestra el estado de activación en Antigravity, Codex y Claude con comandos rápidos para cubrir brechas.
- **Uso por proyecto e historial de sesiones**: cruza configuraciones estáticas con registros locales (Antigravity `transcript.jsonl` y Codex `sessions/*.jsonl`) para mostrar qué proyectos usan cada recurso.
- **Notas personales locales**: guarda automáticamente tus parámetros y recordatorios en `~/.skillhub/user-data.json`.
- **Interfaz en 9 idiomas (inglés por defecto)**: admite English, Français, Deutsch, Español, Português, 日本語, 한국어, 简体中文 y 繁體中文 desde el selector de idioma superior.

<details>
<summary>Ver captura de detalle de activo y guía rápida de comandos</summary>

![Detalle de activo SkillHub](docs/screenshots/asset-detail.png)

</details>

---

## Instalación y uso

Requiere **Node.js `>= 20.0.0`** (recomendado Node 22+) o el paquete de escritorio `.mcpb` para Claude Desktop. El repositorio incluye un binario precompilado sin dependencias (`bundle/skillhub-mcp.mjs`), listo tras clonar sin ejecutar `npm install`.

| Cliente | Compatible | Instalación recomendada | Script local |
| :--- | :---: | :--- | :--- |
| **Antigravity** | ✅ | `git clone` + `node adapters/install.mjs --target antigravity` | `--target antigravity` |
| **Claude Code (CLI e IDE)** | ✅ | `/plugin marketplace add superwallex/skillhub` → `/plugin install skillhub@superwallex-skillhub` | `--target claude` |
| **Codex (Desktop y CLI)** | ✅ | `codex plugin marketplace add superwallex/skillhub` → `codex plugin add skillhub@superwallex-skillhub` | `--target codex` |
| **Claude Desktop** | ✅ | Doble clic en `rocky-skillhub-mcp.mcpb` desde Releases | — |

> **Instalar los tres a la vez (tras clonar)**: ejecuta `node adapters/install.mjs --dry-run` para previsualizar rutas y luego `node adapters/install.mjs --target all` (crea copias `.bak-skillhub` automáticamente).

### 1. Codex (Desktop y CLI)

Instala desde el marketplace de plugins en GitHub:

```bash
codex plugin marketplace add superwallex/skillhub
codex plugin add skillhub@superwallex-skillhub
```

**Uso**:
- En Codex Desktop o CLI, pide:
  - *"Open SkillHub to show all installed skills and plugins"*
  - *"Check cross-client sync gaps across Antigravity, Codex, and Claude"*
  - *"Export a Markdown cheat sheet via SkillHub"*

---

### 2. Claude Code (CLI e IDE)

Dentro de una sesión de Claude Code:

```text
/plugin marketplace add superwallex/skillhub
/plugin install skillhub@superwallex-skillhub
```

O desde la terminal:

```bash
claude plugin marketplace add superwallex/skillhub
claude plugin install skillhub@superwallex-skillhub
```

**Uso**:
- Ejecuta `/plugin` o `claude mcp list` para comprobar que `skillhub` está habilitado.
- Pide en el chat:
  - *"Open SkillHub dashboard"*
  - *"List skills that need structured cheat-sheet guides"*
  - *"Which skills and plugins are used in this project?"*

---

### 3. Claude Desktop

1. Descarga **`rocky-skillhub-mcp.mcpb`** desde [GitHub Releases](https://github.com/superwallex/skillhub/releases).
2. **Haz doble clic** en el archivo `.mcpb` para instalarlo directamente en Claude Desktop.

---

### 4. Antigravity

Clona el repositorio y ejecuta el instalador:

```bash
git clone https://github.com/superwallex/skillhub.git
cd skillhub
node adapters/install.mjs --target antigravity
```

**Uso**:
- Abre **SkillHub** desde la barra lateral global, el menú `+` del panel derecho o pidiendo *"Open SkillHub"* en el chat.
- En el historial de uso por proyecto, haz clic en **Abrir sesión** para localizar la conversación de Antigravity correspondiente.

---

## Privacidad y seguridad

SkillHub funciona **100 % en local** y trata las configuraciones existentes en modo **solo lectura**:

1. **Cero telemetría en red**: ningún código fuente, prompt, registro de sesión ni lista de activos sale de tu equipo.
2. **Lectura por lista blanca**: solo extrae estados de plugins y rutas de proyectos de `~/.gemini/config/config.json`, `~/.codex/config.toml` y `~/.claude/settings.json`, ignorando `env`, `apiKey`, `token`, `secret`, `password` y `credentials`.
3. **Ocultación de secretos**: el texto Markdown extraído pasa por filtros de redacción antes de mostrarse o guardarse en caché.
4. **Almacenamiento aislado**: notas personales y resúmenes se guardan únicamente en `~/.skillhub/`.
5. **Apertura controlada de carpetas**: abrir carpetas locales se restringe estrictamente a rutas indexadas.

Consulta [SECURITY.es.md](SECURITY.es.md) para más detalles.

---

## Desarrollo local

```bash
npm install
npm run lint
npm run build        # Compila ui/app.html y el bundle independiente del servidor
npm run build:mcpb   # Genera dist/rocky-skillhub-mcp.mcpb
npm test             # Ejecuta pruebas unitarias y de integración
```

## Documentación

- [Arquitectura técnica](docs/ARCHITECTURE.es.md)
- [Adaptadores de clientes e instalador local](adapters/README.es.md)
- [Guía de contribución](CONTRIBUTING.es.md)
- [Política de seguridad](SECURITY.es.md)

## Licencia

Publicado bajo [MIT License](LICENSE).
