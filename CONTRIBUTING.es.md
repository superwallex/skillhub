# Contribuir

> [English](CONTRIBUTING.md) | [Français](CONTRIBUTING.fr.md) | [Deutsch](CONTRIBUTING.de.md) | Español | [Português](CONTRIBUTING.pt.md) | [日本語](CONTRIBUTING.ja.md) | [한국어](CONTRIBUTING.ko.md) | [简体中文](CONTRIBUTING.zh-CN.md) | [繁體中文](CONTRIBUTING.zh-TW.md)

¡Gracias por tu interés en **SkillHub**! Siempre son bienvenidos los Issues, nuevos adaptadores de directorios de clientes y mejoras de experiencia de usuario.

## Principios de desarrollo

1. **Mantener el núcleo desacoplado de los adaptadores**: ubica el escaneo, análisis y caché multicliente en `shared/` y `ui/`; deja las diferencias propias de cada entorno (como entradas laterales o salto de sesión) únicamente en `server/` o `adapters/`.
2. **Modo estricto de solo lectura sobre configs existentes**: SkillHub es un panel de inventario y consulta de solo lectura. No modifiques nunca los archivos de activación o instalación de Antigravity, Codex o Claude desde el tablero.
3. **Textos claros e interfaz sobria**: ofrece redacción directa y prompts útiles en lugar de exponer jerga interna de protocolos.

## Flujo de Pull Request

1. Haz un fork del repositorio y crea una rama desde `main` (p. ej. `feat/codex-session-parser`).
2. Asegúrate de que las comprobaciones de tipos, la compilación y las pruebas pasen en local (`npm run lint && npm run build && npm test`).
3. Explica el propósito, el alcance y los resultados de verificación usando la plantilla de Pull Request.
