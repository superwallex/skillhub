/**
 * 21 built-in plugin & skill guides: Spanish (es)
 */
export const GUIDES_ES = {
  egm: {
    name: "Elephant-Goldfish Model (EGM)",
    summary:
      "Redacta especificaciones con todo el contexto de la sesión y lanza subagentes revisores sin historial para detectar huecos lógicos y desfase entre código y docs.",
    quickCmd: "Ejecuta una comprobación de desfase EGM en los documentos del proyecto actual",
    principleTitle: "Principio clave: Elefante vs. Pez dorado",
    principleSummary:
      "El Elefante (sesión principal) conserva contexto y decisiones de negocio; los revisores Pez dorado parten de cero para auditar diseño y código sin sesgos.",
    skillGroups: [
      {
        title: "1. Flujo completo de diseño",
        items: [
          {
            title: "Lluvia de ideas",
            code: "egm-brainstorm",
            cmd: "/egm:egm-brainstorm <descripción de la función>",
            desc: "Alinea alcance y compromisos, reuniendo críticas independientes en concepts_brief.md.",
          },
          {
            title: "Redactar documento de diseño",
            code: "egm-draft",
            cmd: "/egm:egm-draft",
            desc: "Redacta design_draft.md sección por sección con puntos de control.",
          },
          {
            title: "Revisión multi-perspectiva",
            code: "egm-review",
            cmd: "/egm:egm-review docs/designs/xxx.md",
            desc: "Invoca revisores independientes en arquitectura, minimalismo, preparación y estilo.",
          },
          {
            title: "Resolver hallazgos",
            code: "egm-resolve",
            cmd: "/egm:egm-resolve",
            desc: "Evalúa cada crítica, decide qué corregir o aceptar y cierra el diseño antes de programar.",
          },
        ],
      },
      {
        title: "2. Utilidades para repositorios existentes",
        items: [
          {
            title: "Informe de desfase",
            code: "egm-drift-report",
            cmd: "Usa EGM para revisar el desfase entre documentación y código en este repo",
            desc: "Compara la documentación del repositorio con la implementación real para detectar textos desactualizados.",
          },
          {
            title: "Generar READMEs de directorios",
            code: "egm-bootstrap",
            cmd: "/egm:egm-bootstrap",
            desc: "Escanea subdirectorios de forma recursiva y genera READMEs por módulo.",
          },
          {
            title: "Ciclo de revisión",
            code: "egm-review-loop",
            cmd: "/egm:egm-review-loop",
            desc: "Ejecuta revisiones configurables en varias rondas sobre cualquier especificación o política.",
          },
        ],
      },
    ],
    tips: [
      "Si un comando slash no se activa en la interfaz de escritorio, usa lenguaje natural como «Usa EGM para revisar desfase en docs/».",
      "Añade «clasificar en P1/P2/P3, aprobar P3, máximo 2 rondas» para evitar bucles por detalles menores.",
      "Define 'EGM artifact directory: .dev/docs' en AGENTS.md para compartir resultados entre clientes.",
    ],
  },
  "project-progress": {
    name: "Progreso de proyectos (project-progress)",
    summary:
      "Sigue el estado de entrega de paquetes de trabajo en tus repos locales, sincronizado con commits de Git main y tareas en segundo plano.",
    quickCmd: "Abre el panel lateral de progreso de proyectos",
    principleTitle: "Flujo y sincronización",
    principleSummary:
      "Analiza tablas de hitos del proyecto, las contrasta con la rama main y tareas de fondo, y enlaza sesiones históricas.",
    skillGroups: [
      {
        title: "Acciones principales",
        items: [
          {
            title: "Abrir tablero de progreso",
            code: "open_project_progress",
            cmd: "Abre el panel lateral de progreso de proyectos",
            desc: "Explora paquetes y subtareas agrupados por fase en todos tus proyectos.",
          },
          {
            title: "Conciliar fusiones pendientes",
            code: "reconcile",
            cmd: "Comprueba qué paquetes revisados esperan fusionarse en main",
            desc: "Destaca entregas revisadas sin fusionar y discrepancias de estado.",
          },
        ],
      },
    ],
    tips: [
      "Requiere una tabla Markdown de hitos en el repo o estar registrado en ~/.agent-autoloop/devloop/projects.json.",
    ],
  },
  "quota-dashboard": {
    name: "Panel de cuotas y uso (quota-dashboard)",
    summary:
      "Analiza el consumo de tokens semanal y en ventanas de 5 horas, desglose por modelo, tasa de caché y sesiones costosas.",
    quickCmd: "Abre el panel global de cuotas y consumo",
    principleTitle: "Diagnóstico de costes y caché",
    principleSummary:
      "Agrega marcas temporales por paso y lecturas de caché para localizar bucles largos o modelos pesados innecesarios.",
    skillGroups: [
      {
        title: "Acciones principales",
        items: [
          {
            title: "Abrir panel de cuotas",
            code: "open_quota_dashboard",
            cmd: "Abre el panel global de cuotas y consumo",
            desc: "Inspecciona tendencias semanales, diarias y de 5h por proyecto y modelo.",
          },
          {
            title: "Exportar informe semanal",
            code: "export_quota_report",
            cmd: "Exporta el informe semanal de consumo de cuota de IA",
            desc: "Genera un resumen Markdown para revisión semanal del presupuesto.",
          },
        ],
      },
    ],
    tips: ["Revisa el desglose por canal y asigna builds o pruebas rutinarias a modelos ligeros."],
  },
  "xiaoma-director": {
    name: "Storyboard y dirección de vídeo (xiaoma-director)",
    summary:
      "Genera storyboards plano a plano con códigos de tiempo, cámara y locución en 17 formatos de vídeo, exportando un tablero HTML autónomo.",
    quickCmd: "Usa xiaoma-director para planificar un storyboard de lanzamiento de 45s",
    principleTitle: "Flujo de producción",
    principleSummary:
      "Identifica el formato de vídeo, redacta una lista de planos con ritmo, audita la cadencia antes de generar imágenes y exporta un HTML compartible.",
    skillGroups: [
      {
        title: "Prompts frecuentes",
        items: [
          {
            title: "Planificar storyboard",
            code: "storyboard",
            cmd: "Usa xiaoma-director para crear un storyboard promocional de 45s",
            desc: "Admite 17 formatos: anuncios, demos, tutoriales, vídeos verticales y motion graphics.",
          },
          {
            title: "Auditoría de ritmo y HTML",
            code: "render-board",
            cmd: "Revisa el ritmo del storyboard actual y exporta un tablero HTML independiente",
            desc: "Genera viñetas por plano y, con modelo de vídeo, clips con control de calidad de 7 puntos.",
          },
        ],
      },
    ],
    tips: [
      "Usa ai-storyboard si solo necesitas un prompt de cuadrícula 3×3.",
      "Guardado en ~/.agents/skills/ para funcionar en Antigravity, Codex y Claude.",
    ],
  },
  "social-writing": {
    name: "Redacción para redes (social-writing)",
    summary:
      "Convierte changelogs o artículos en hilos de X y publicaciones de alto alcance con arco narrativo y filtro anti-clichés de IA.",
    quickCmd: "Usa social-writing para convertir este changelog de lanzamiento en un hilo de X",
    principleTitle: "Narrativa y control de calidad",
    principleSummary:
      "Define un hilo conductor antes de redactar, adapta el tono al canal y aplica una revisión de 5 puntos contra clichés.",
    skillGroups: [
      {
        title: "Prompts frecuentes",
        items: [
          {
            title: "Notas de versión a hilo de X",
            code: "social-rewrite",
            cmd: "Usa social-writing para reescribir las últimas notas de versión en un hilo de X atractivo",
            desc: "Mejora el gancho inicial y elimina relleno genérico.",
          },
          {
            title: "Pulir borrador",
            code: "copy-review",
            cmd: "Revisa este borrador de anuncio y quita frases rígidas con tono de IA",
            desc: "Conserva detalles concretos y valor real para el usuario.",
          },
        ],
      },
    ],
    tips: ["Pensado para anuncios externos y redes sociales, no para documentación interna de ingeniería."],
  },
  "ui-ux-pro-max": {
    name: "Inteligencia de diseño UI/UX (ui-ux-pro-max)",
    summary:
      "Biblioteca local con 80 estilos visuales, 192 paletas y 120 pautas de UX para definir sistemas de diseño antes de programar.",
    quickCmd: "Usa ui-ux-pro-max para definir la paleta y tipografía de esta interfaz",
    principleTitle: "Referencia local de diseño",
    principleSummary:
      "Consulta paletas curadas, pares de fuentes y reglas de contraste según el dominio para evitar interfaces genéricas.",
    skillGroups: [
      {
        title: "Uso típico",
        items: [
          {
            title: "Definir sistema de diseño",
            code: "--design-system",
            cmd: "Usa ui-ux-pro-max para definir paleta, jerarquía tipográfica y espaciados",
            desc: "Genera tokens coherentes antes de escribir hojas de estilo.",
          },
          {
            title: "Auditoría UX y contraste",
            code: "ux-audit",
            cmd: "Audita la interfaz actual frente a las reglas de contraste y ruido visual de ui-ux-pro-max",
            desc: "Comprueba accesibilidad, áreas táctiles y coherencia visual.",
          },
        ],
      },
    ],
    tips: ["Muévelo a ~/.agents/skills/ para compartirlo automáticamente en Antigravity, Codex y Claude."],
  },
  "chrome-devtools": {
    name: "Suite Chrome DevTools (chrome-devtools)",
    summary:
      "Inspecciona páginas activas para diagnosticar cookies/auth, cuellos de botella LCP, fugas de memoria y accesibilidad.",
    quickCmd: "Usa cookie-debugging para inspeccionar redirecciones de auth y cookies en esta página",
    principleTitle: "Diagnóstico en tiempo de ejecución",
    principleSummary:
      "Se conecta al navegador real para analizar bucles 401/403, tiempos de carga y memoria cuando el análisis estático no basta.",
    skillGroups: [
      {
        title: "Skills incluidos",
        items: [
          {
            title: "Depuración de cookies y auth",
            code: "cookie-debugging",
            cmd: "Usa cookie-debugging para rastrear redirecciones 401/403 y cabeceras Set-Cookie",
            desc: "Revisa SameSite, cookies Partitioned y estado de sesión.",
          },
          {
            title: "Optimizar LCP",
            code: "debug-optimize-lcp",
            cmd: "Usa debug-optimize-lcp para encontrar qué frena el renderizado inicial",
            desc: "Perfilado de scripts bloqueantes y Largest Contentful Paint.",
          },
          {
            title: "Diagnóstico de fugas de memoria",
            code: "memory-leak-debugging",
            cmd: "Usa memory-leak-debugging para comparar capturas del heap y detectar objetos retenidos",
            desc: "Detecta nodos DOM desconectados y listeners acumulados.",
          },
          {
            title: "Auditoría de accesibilidad",
            code: "a11y-debugging",
            cmd: "Usa a11y-debugging para revisar navegación por teclado y semántica ARIA",
            desc: "Verifica landmarks semánticos, foco y contraste.",
          },
        ],
      },
    ],
    tips: ["Usa el skill troubleshooting si falla la conexión o navegación del navegador."],
  },
  "frontend-design": {
    name: "Guía de diseño frontend (frontend-design)",
    summary:
      "Aporta dirección estética intencionada, disciplina tipográfica y pautas anti-plantilla para interfaces web.",
    quickCmd: "Usa frontend-design para pulir la tipografía y composición de esta página",
    principleTitle: "Filosofía de diseño",
    principleSummary:
      "Define tono visual, ritmo de márgenes y jerarquía clara antes de escribir componentes o estilos.",
    skillGroups: [
      {
        title: "Uso",
        items: [
          {
            title: "Refinar estética visual",
            code: "frontend-design",
            cmd: "Usa frontend-design para rediseñar este panel con una paleta de escritorio limpia",
            desc: "Ideal para páginas de producto, paneles o mejorar prototipos iniciales.",
          },
        ],
      },
    ],
    tips: ["Combínalo con ui-ux-pro-max cuando necesites paletas estructuradas y listas de verificación UX."],
  },
  "agent-autoloop": {
    name: "Orquestador Agent Autoloop (agent-autoloop)",
    summary:
      "Configura reglas de automatización en segundo plano, comandos de verificación, canales de aprobación y enrutado multi-agente.",
    quickCmd: "Revisa o añade una regla de automatización agent-autoloop para este proyecto",
    principleTitle: "Orquestación en segundo plano",
    principleSummary:
      "Centraliza disparadores de eventos, hooks de prueba y canales de aprobación para flujos desatendidos.",
    skillGroups: [
      {
        title: "Prompts frecuentes",
        items: [
          {
            title: "Configurar regla de proyecto",
            code: "agent-autoloop",
            cmd: "Usa agent-autoloop para añadir una comprobación programada o disparador en este repo",
            desc: "Configura disparadores, manuales, canales de aprobación y ejecutor.",
          },
        ],
      },
    ],
    tips: ["Disponible en los tres clientes y lee proyectos desde projects.json."],
  },
  "dev-loop-handoff": {
    name: "Entrega a desarrollo en segundo plano (dev-loop-handoff)",
    summary:
      "Transfiere especificaciones y criterios de aceptación cerrados a ejecutores de fondo para implementar, comprobar y revisar.",
    quickCmd: "Entrega la especificación acordada a dev-loop en segundo plano para desarrollo y revisión",
    principleTitle: "Flujo asíncrono",
    principleSummary:
      "Empaqueta requisitos cerrados en una rama aislada con codificación, pruebas y revisión automatizadas.",
    skillGroups: [
      {
        title: "Prompts frecuentes",
        items: [
          {
            title: "Despachar desarrollo y revisión",
            code: "dev-loop-handoff",
            cmd: "Envía esta funcionalidad a dev-loop: implementa Codex, revisa Claude",
            desc: "Asigna roles de desarrollo y revisión con verificación automática.",
          },
        ],
      },
    ],
    tips: ["Confirma los criterios de aceptación y los comandos de prueba antes de transferir."],
  },
  "doc-review-handoff": {
    name: "Revisión asíncrona de docs (doc-review-handoff)",
    summary:
      "Envía documentos de diseño o ADRs confirmados a una revisión independiente en segundo plano con Claude, Codex o Antigravity.",
    quickCmd: "Envía este documento de diseño a revisión asíncrona con Codex",
    principleTitle: "Pipeline de revisión asíncrona",
    principleSummary:
      "Lanza un revisor independiente en segundo plano y guarda las observaciones estructuradas en el repositorio.",
    skillGroups: [
      {
        title: "Prompts frecuentes",
        items: [
          {
            title: "Solicitar revisión de documento",
            code: "doc-review-handoff",
            cmd: "Solicita una revisión asíncrona de Codex para docs/designs/xxx.md",
            desc: "Guarda el informe en el directorio de artefactos configurado.",
          },
        ],
      },
    ],
    tips: ["Usa dev-loop-handoff para código y doc-review-handoff para revisión documental."],
  },
  "deep-research": {
    name: "Investigación profunda multi-ángulo (deep-research)",
    summary:
      "Descompone temas complejos en investigaciones paralelas, cruza evidencias y sintetiza comparativas estructuradas.",
    quickCmd: "Usa deep-research para comparar pros y contras de estas opciones técnicas",
    principleTitle: "Síntesis paralela",
    principleSummary:
      "Divide investigaciones amplias en ángulos independientes y resuelve contradicciones en un informe respaldado.",
    skillGroups: [
      {
        title: "Prompts frecuentes",
        items: [
          {
            title: "Estudio comparativo técnico",
            code: "deep-research",
            cmd: "Usa deep-research para comparar coste y riesgos de estos 3 enfoques",
            desc: "Ideal para decisiones de arquitectura, estudios de mercado y auditorías.",
          },
        ],
      },
    ],
    tips: ["Omite deep-research para consultas factuales simples."],
  },
  "product-demo-video": {
    name: "Edición de vídeo demo (product-demo-video)",
    summary:
      "Planifica, edita y entrega vídeos demo de lanzamiento o grabaciones de pantalla con intro animada, capítulos, locución y música.",
    quickCmd: "Usa product-demo-video para montar una demo de lanzamiento con estas grabaciones",
    principleTitle: "Pipeline de entrega",
    principleSummary:
      "Organiza grabaciones en intro, separadores de capítulo, narración, música de fondo y cierre de marca.",
    skillGroups: [
      {
        title: "Prompts frecuentes",
        items: [
          {
            title: "Montar vídeo demo",
            code: "product-demo-video",
            cmd: "Usa product-demo-video para editar estas capturas en una demo narrada",
            desc: "Sirve tanto para vídeos nuevos como para pulir montajes existentes.",
          },
        ],
      },
    ],
    tips: ["Prepara de antemano puntos clave concisos y grabaciones limpias."],
  },
  "video-shotcraft": {
    name: "Vídeo promocional cinematográfico (video-shotcraft)",
    summary:
      "Crea vídeos promocionales con tarjetas de plano, capturas reales de UI, movimientos 2.5D y cortes al ritmo de la música.",
    quickCmd: "Usa video-shotcraft para convertir esta web app en un vídeo promo de 30s",
    principleTitle: "Animación por recetas de plano",
    principleSummary:
      "Captura la interfaz real en alta resolución y anima movimientos 2.5D sincronizados al pulso musical con Remotion.",
    skillGroups: [
      {
        title: "Prompts frecuentes",
        items: [
          {
            title: "Página web a vídeo promo",
            code: "video-shotcraft",
            cmd: "Usa video-shotcraft para generar una presentación de producto de 30s desde este frontend",
            desc: "Reutiliza plantillas validadas como Ink Press y tarjetas de plano individuales.",
          },
        ],
      },
    ],
    tips: ["Inicia primero tu servidor local para lograr capturas de alta definición limpias."],
  },
  "modern-web-guidance": {
    name: "Guía de estándares Web modernos (modern-web-guidance)",
    summary:
      "Consulta buenas prácticas actuales del navegador para diálogos, popovers, formularios, CSS, accesibilidad y Core Web Vitals.",
    quickCmd: "Revisa modern-web-guidance antes de crear este popover o botón de copiar",
    principleTitle: "Consulta de estándares vivos",
    principleSummary:
      "Busca patrones nativos con soporte Baseline y estrategias de respaldo antes de escribir CSS o JS obsoleto.",
    skillGroups: [
      {
        title: "Uso típico",
        items: [
          {
            title: "Consultar patrón Web nativo",
            code: "modern-web-guidance",
            cmd: "Consulta modern-web-guidance para desplegables accesibles y botones de copiado",
            desc: "Cubre diálogos, formularios, autocompletado, anchor positioning, seguridad y CWV.",
          },
        ],
      },
    ],
    tips: ["No invocar para SQL de backend, herramientas CLI ni tareas de infraestructura."],
  },
  "design-taste-frontend": {
    name: "Diseño frontend sin clichés (design-taste-frontend)",
    summary:
      "Construye sitios web corporativos, SaaS y de producto con sobriedad visual, UI real y verificación final en navegador.",
    quickCmd: "Usa design-taste-frontend para pulir esta landing page de producto",
    principleTitle: "Moderación visual",
    principleSummary:
      "Aplica un único sistema visual, ritmo equilibrado, imágenes reales y cero sobrecarga de tarjetas genéricas.",
    skillGroups: [
      {
        title: "Prompts frecuentes",
        items: [
          {
            title: "Rediseñar landing page",
            code: "design-taste-frontend",
            cmd: "Usa design-taste-frontend para afinar diseño y textos de esta landing page",
            desc: "Funciona con React, Next.js, Vue, Svelte, Astro o HTML estático.",
          },
        ],
      },
    ],
    tips: ["Combínalo con ui-ux-pro-max al diseñar paneles administrativos densos."],
  },
  "ui-ux-designer": {
    name: "Wireframes y sistemas UI/UX (ui-ux-designer)",
    summary:
      "Planifica arquitectura de información, wireframes, criterios de accesibilidad y sistemas de componentes reutilizables.",
    quickCmd: "Usa ui-ux-designer para estructurar el diseño y flujo de esta nueva vista",
    principleTitle: "Proceso de diseño",
    principleSummary:
      "Traza flujos principales, estados vacíos o de error y puntos de ruptura antes de pasar al diseño visual.",
    skillGroups: [
      {
        title: "Prompts frecuentes",
        items: [
          {
            title: "Plan de wireframe y jerarquía",
            code: "ui-ux-designer",
            cmd: "Usa ui-ux-designer para definir wireframes y estados de interacción de este tablero",
            desc: "Cubre claridad de navegación, accesibilidad y comportamiento adaptable.",
          },
        ],
      },
    ],
    tips: ["Ubicado en ~/.agents/skills/ y compartido entre los tres clientes."],
  },
  "aceternity-ui": {
    name: "Componentes Aceternity UI (aceternity-ui)",
    summary:
      "Guía para integrar más de 100 bloques animados de React/Next.js y Tailwind como paralaje hero y tarjetas interactivas.",
    quickCmd: "Usa aceternity-ui para añadir un escaparate hero interactivo y sobrio",
    principleTitle: "Integración de componentes",
    principleSummary:
      "Ayuda a integrar componentes animados resolviendo conflictos de Tailwind v4 / shadcn CLI y cuidando el rendimiento.",
    skillGroups: [
      {
        title: "Prompts frecuentes",
        items: [
          {
            title: "Integrar sección animada",
            code: "aceternity-ui",
            cmd: "Usa aceternity-ui para construir una sección interactiva de funcionalidades",
            desc: "Ideal para páginas de marketing y cabeceras de producto.",
          },
        ],
      },
    ],
    tips: ["Mantén los paneles operativos sobrios y evita apilar efectos pesados a pantalla completa."],
  },
  "3d-web-experience": {
    name: "Experiencia Web 3D (3d-web-experience)",
    summary:
      "Construye y audita escenas 3D en Three.js, React Three Fiber o Spline: peso de assets, cámara, respaldos y FPS.",
    quickCmd: "Usa 3d-web-experience para auditar velocidad de carga y respaldos de esta escena 3D",
    principleTitle: "Ingeniería de escenas 3D",
    principleSummary:
      "Audita compresión de mallas, tamaño de texturas, límites de cámara, degradación móvil y limpieza de GPU.",
    skillGroups: [
      {
        title: "Prompts frecuentes",
        items: [
          {
            title: "Auditar escena Web 3D",
            code: "3d-web-experience",
            cmd: "Usa 3d-web-experience para optimizar la carga de modelos y el comportamiento de respaldo",
            desc: "Garantiza fluidez y degradación elegante en dispositivos modestos.",
          },
        ],
      },
    ],
    tips: ["Verifica siempre póster de respaldo y liberación de geometrías/texturas al desmontar."],
  },
  gcalendar: {
    name: "Google Calendar (gcalendar)",
    summary:
      "Lee, crea, actualiza y comprueba conflictos en eventos de Google Calendar, bloques de enfoque y zonas horarias.",
    quickCmd: "Revisa mi agenda de Google Calendar para hoy y mañana",
    principleTitle: "Integración de calendario",
    principleSummary:
      "Consulta calendarios autorizados para eventos, huecos libres, confirmaciones RSVP e importación ICS.",
    skillGroups: [
      {
        title: "Prompts frecuentes",
        items: [
          {
            title: "Buscar huecos libres",
            code: "gcalendar",
            cmd: "Encuentra un hueco libre de 1 hora mañana por la tarde en mi Google Calendar",
            desc: "Comprueba automáticamente conflictos entre asistentes y zonas horarias.",
          },
        ],
      },
    ],
    tips: ["Usa Gmail o herramientas de chat para correos y mensajes."],
  },
  gmail: {
    name: "Asistente de Gmail (gmail)",
    summary:
      "Busca en la bandeja de entrada, resume hilos largos, gestiona etiquetas, redacta borradores y descarga adjuntos.",
    quickCmd: "Busca en mi Gmail los correos laborales sin leer de la última semana",
    principleTitle: "Flujo de correo",
    principleSummary:
      "Busca y lee hilos, prepara borradores de respuesta para revisión humana y extrae archivos adjuntos.",
    skillGroups: [
      {
        title: "Prompts frecuentes",
        items: [
          {
            title: "Resumir y redactar borrador",
            code: "gmail",
            cmd: "Resume los correos importantes de hoy y prepara un borrador de confirmación",
            desc: "Crea primero un borrador para que lo revises antes de enviar.",
          },
        ],
      },
    ],
    tips: ["Guarda primero las respuestas externas como borrador antes de enviarlas."],
  },
};
