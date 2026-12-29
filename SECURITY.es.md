# Política de seguridad

> [English](SECURITY.md) | [Français](SECURITY.fr.md) | [Deutsch](SECURITY.de.md) | Español | [Português](SECURITY.pt.md) | [日本語](SECURITY.ja.md) | [한국어](SECURITY.ko.md) | [简体中文](SECURITY.zh-CN.md) | [繁體中文](SECURITY.zh-TW.md)

## Principios de tratamiento de datos

**SkillHub** es una herramienta de escritorio que funciona 100 % en local:

1. **Escaneo totalmente local**: los manifiestos de plugins, archivos de skills y registros de sesión se leen e indexan únicamente en tu equipo. **Nunca se envía código fuente, historial de conversaciones, tokens ni notas personales a ningún servidor externo.**
2. **Aislamiento de información sensible**: al leer archivos de configuración de clientes (como `config.toml` y `settings.json`), SkillHub aplica una lista blanca para extraer solo identificadores de plugins/skills y rutas de proyectos, sin analizar, mostrar ni almacenar claves API, secretos de entorno ni credenciales.
3. **Límite de solo lectura**: todos los directorios de los asistentes se escanean en modo de solo lectura. Las notas personales y cachés de resúmenes se guardan exclusivamente en el almacenamiento local aislado de SkillHub (`~/.skillhub/`).

## Reportar una vulnerabilidad

Si detectas un posible riesgo de seguridad o fuga de datos sensibles, no lo publiques en un Issue abierto. Repórtalo de forma privada mediante GitHub Security Advisories en el repositorio para que los mantenedores puedan atenderlo con prontitud.
