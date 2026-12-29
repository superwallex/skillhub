/**
 * 21 built-in plugin & skill guides: German (de)
 */
export const GUIDES_DE = {
  egm: {
    name: "Elephant-Goldfish Model (EGM)",
    summary:
      "Spezifikationen mit vollem Sitzungskontext entwerfen und anschließend durch unabhängige Subagenten ohne Verlauf auf Logiklücken und Doku-Drift prüfen lassen.",
    quickCmd: "Führe eine EGM-Drift-Prüfung für die aktuellen Projektdokumente aus",
    principleTitle: "Grundprinzip: Elefant vs. Goldfisch",
    principleSummary:
      "Der Elefant (Hauptsitzung) behält Geschäftskontext und Abwägungen; Goldfisch-Prüfer starten ohne Vorwissen und auditen Design sowie Code ohne blinde Flecken.",
    skillGroups: [
      {
        title: "1. Durchgängiger Design-Workflow",
        items: [
          {
            title: "Brainstorming",
            code: "egm-brainstorm",
            cmd: "/egm:egm-brainstorm <Feature-Beschreibung>",
            desc: "Grenzt Umfang und Abwägungen ein und sammelt unabhängiges Feedback in concepts_brief.md.",
          },
          {
            title: "Design-Dokument entwerfen",
            code: "egm-draft",
            cmd: "/egm:egm-draft",
            desc: "Erstellt design_draft.md abschnittsweise mit Kontrollpunkten.",
          },
          {
            title: "Multi-Perspektiven-Review",
            code: "egm-review",
            cmd: "/egm:egm-review docs/designs/xxx.md",
            desc: "Startet unabhängige Prüfer für Architektur, Minimalismus, Umsetzungsreife und Stil.",
          },
          {
            title: "Befunde klären",
            code: "egm-resolve",
            cmd: "/egm:egm-resolve",
            desc: "Bewertet jede Kritik, entscheidet über Änderungen und finalisiert vor der Implementierung.",
          },
        ],
      },
      {
        title: "2. Werkzeuge für bestehende Codebasen",
        items: [
          {
            title: "Drift-Bericht",
            code: "egm-drift-report",
            cmd: "Nutze EGM, um Doku-Code-Drift in diesem Repository zu prüfen",
            desc: "Vergleicht Repository-Dokumente mit der aktuellen Implementierung und markiert veraltete Stellen.",
          },
          {
            title: "Verzeichnis-READMEs generieren",
            code: "egm-bootstrap",
            cmd: "/egm:egm-bootstrap",
            desc: "Durchsucht Unterverzeichnisse rekursiv und erstellt Modul-READMEs.",
          },
          {
            title: "Review-Schleife",
            code: "egm-review-loop",
            cmd: "/egm:egm-review-loop",
            desc: "Führt anpassbare Mehrrunden-Reviews für beliebige Spezifikationen oder Richtlinien aus.",
          },
        ],
      },
    ],
    tips: [
      "Falls Slash-Befehle in der Desktop-UI nicht direkt auslösen, funktioniert Alltagssprache wie „Prüfe mit EGM die Doku-Drift in docs/“ zuverlässig.",
      "Ergänze „in P1/P2/P3 einstufen, P3 durchwinken, maximal 2 Runden“, um Detail-Schleifen zu vermeiden.",
      "Trage 'EGM artifact directory: .dev/docs' in AGENTS.md ein, um Ausgaben clientübergreifend zu teilen.",
    ],
  },
  "project-progress": {
    name: "Projektfortschritt (project-progress)",
    summary:
      "Verfolgt den Lieferstatus von Arbeitspaketen über lokale Repositories, abgeglichen mit Git-main-Commits und Hintergrundaufgaben.",
    quickCmd: "Öffne das Seitenpanel für den Projektfortschritt",
    principleTitle: "Ablauf & Synchronisation",
    principleSummary:
      "Liest Meilenstein-Tabellen, gleicht sie mit dem Git-main-Verlauf sowie Hintergrundaufgaben ab und verknüpft frühere Sitzungen.",
    skillGroups: [
      {
        title: "Hauptaktionen",
        items: [
          {
            title: "Fortschrittsboard öffnen",
            code: "open_project_progress",
            cmd: "Öffne das Seitenpanel für den Projektfortschritt",
            desc: "Zeigt Arbeitspakete und Unterpunkte nach Phase über alle Projekte.",
          },
          {
            title: "Ausstehende Merges prüfen",
            code: "reconcile",
            cmd: "Prüfe, welche freigegebenen Pakete noch auf den Merge in main warten",
            desc: "Markiert geprüfte, noch nicht gemergte Pakete und Statusabweichungen.",
          },
        ],
      },
    ],
    tips: [
      "Benötigt eine Meilenstein-Markdown-Tabelle im Repo oder einen Eintrag in ~/.agent-autoloop/devloop/projects.json.",
    ],
  },
  "quota-dashboard": {
    name: "Kontingent- & Nutzungsboard (quota-dashboard)",
    summary:
      "Analysiert Wochen-/5-Stunden-Tokenverbrauch, Modellverteilung, Cache-Trefferquoten und teure Sitzungen.",
    quickCmd: "Öffne das globale Kontingent- und Nutzungs-Dashboard",
    principleTitle: "Kosten- & Cache-Diagnose",
    principleSummary:
      "Aggregiert Schritt-Zeitstempel und Cache-Leseraten, um aufgeblähte Denkschleifen oder falsch geroutete Großmodelle zu erkennen.",
    skillGroups: [
      {
        title: "Hauptaktionen",
        items: [
          {
            title: "Kontingent-Dashboard öffnen",
            code: "open_quota_dashboard",
            cmd: "Öffne das globale Kontingent- und Nutzungs-Dashboard",
            desc: "Zeigt Wochen-, Tages- und 5-Stunden-Trends nach Projekt und Modell.",
          },
          {
            title: "Wochenbericht exportieren",
            code: "export_quota_report",
            cmd: "Exportiere den KI-Kontingentbericht dieser Woche",
            desc: "Erstellt eine Markdown-Übersicht für die wöchentliche Budgetprüfung.",
          },
        ],
      },
    ],
    tips: ["Prüfe die Kanalverteilung regelmäßig und weise Routine-Builds/Tests leichtgewichtigen Modellen zu."],
  },
  "xiaoma-director": {
    name: "Storyboard & Videoregie (xiaoma-director)",
    summary:
      "Erstellt bildgenaue Storyboards mit Timecodes, Kamerafahrten und Sprechertext für 17 Videoformate und exportiert ein einzelnes HTML-Board.",
    quickCmd: "Nutze xiaoma-director für ein 45-Sekunden-Produktlaunch-Storyboard",
    principleTitle: "Produktions-Pipeline",
    principleSummary:
      "Bestimmt das Videoformat, schreibt eine getaktete Shot-List, prüft das Tempo vor der Bildgenerierung und exportiert ein teilbares HTML-Storyboard.",
    skillGroups: [
      {
        title: "Häufige Prompts",
        items: [
          {
            title: "Storyboard planen",
            code: "storyboard",
            cmd: "Nutze xiaoma-director für ein 45s-Produktpromo-Storyboard",
            desc: "Unterstützt 17 Formate wie Werbespot, Produktpromo, Tutorial und Motion Graphics.",
          },
          {
            title: "Tempo-Audit & HTML-Export",
            code: "render-board",
            cmd: "Prüfe das Tempo des aktuellen Storyboards und exportiere eine einzelne HTML-Datei",
            desc: "Erzeugt Frame-Bilder und optional Videoclips mit 7-Punkte-Qualitätsprüfung.",
          },
        ],
      },
    ],
    tips: [
      "Nutze ai-storyboard, wenn du nur einen einzelnen 3×3-Raster-Prompt brauchst.",
      "Liegt in ~/.agents/skills/ und funktioniert in Antigravity, Codex und Claude.",
    ],
  },
  "social-writing": {
    name: "Social-Media-Texter (social-writing)",
    summary:
      "Verwandelt Changelogs oder Artikel in starke X-Threads und Beiträge mit klarer Dramaturgie und Anti-KI-Floskel-Check.",
    quickCmd: "Nutze social-writing, um dieses Release-Changelog in einen X-Thread umzuschreiben",
    principleTitle: "Erzählbogen & Qualitäts-Gate",
    principleSummary:
      "Legt vor dem Entwurf eine klare Storyline fest, passt den Ton an die Plattform an und prüft mit einem 5-Punkte-Stilcheck.",
    skillGroups: [
      {
        title: "Häufige Prompts",
        items: [
          {
            title: "Release-Notes als X-Thread",
            code: "social-rewrite",
            cmd: "Nutze social-writing, um unsere neuesten Release-Notes in einen prägnanten X-Thread umzuschreiben",
            desc: "Schärft den Einstieg und streicht generische Füllsätze.",
          },
          {
            title: "Textentwurf glätten",
            code: "copy-review",
            cmd: "Prüfe diesen Produktankündigungs-Entwurf und entferne steife KI-Formulierungen",
            desc: "Bewahrt konkrete Details und echten Nutzwert.",
          },
        ],
      },
    ],
    tips: ["Gedacht für externe Produktkommunikation und Social Media, nicht für interne Technikdoku."],
  },
  "ui-ux-pro-max": {
    name: "UI/UX-Design-Wissensbasis (ui-ux-pro-max)",
    summary:
      "Integrierte Bibliothek mit 80 visuellen Stilen, 192 Farbpaletten und 120 UX-Regeln zum Definieren eines Designsystems vor dem Code.",
    quickCmd: "Nutze ui-ux-pro-max, um Farbpalette und Typografie-Tokens für diese UI festzulegen",
    principleTitle: "Lokale Designsystem-Referenz",
    principleSummary:
      "Sucht domänengerechte Paletten, Schriftpaare und Kontrastregeln heraus, um austauschbare Standard-Oberflächen zu vermeiden.",
    skillGroups: [
      {
        title: "Typische Anwendung",
        items: [
          {
            title: "Designsystem definieren",
            code: "--design-system",
            cmd: "Nutze ui-ux-pro-max für Palette, Schrift-Hierarchie und Abstandsregeln",
            desc: "Erzeugt konsistente Design-Tokens vor dem Stylesheet.",
          },
          {
            title: "UX- & Kontrast-Audit",
            code: "ux-audit",
            cmd: "Prüfe die aktuelle Oberfläche anhand der ui-ux-pro-max Kontrast- und Klarheitsregeln",
            desc: "Kontrolliert Barrierefreiheit, Klickziele und visuelle Konsistenz.",
          },
        ],
      },
    ],
    tips: ["Nach ~/.agents/skills/ verschieben, um den Skill zwischen Antigravity, Codex und Claude zu teilen."],
  },
  "chrome-devtools": {
    name: "Browser-DevTools-Suite (chrome-devtools)",
    summary:
      "Untersucht laufende Browser-Seiten auf Cookie-/Auth-Weiterleitungen, LCP-Engpässe, Speicherlecks und Barrierefreiheit.",
    quickCmd: "Nutze cookie-debugging, um Auth-Redirects und Session-Cookies auf dieser Seite zu prüfen",
    principleTitle: "Laufzeit-Browserdiagnose",
    principleSummary:
      "Verbindet sich mit einer aktiven Browser-Sitzung, wenn statische Codeanalyse 401/403-Schleifen, Timing oder Heap-Probleme nicht zeigt.",
    skillGroups: [
      {
        title: "Enthaltene Skills",
        items: [
          {
            title: "Cookie- & Auth-Debugging",
            code: "cookie-debugging",
            cmd: "Nutze cookie-debugging, um 401/403-Redirects und Set-Cookie-Header nachzuverfolgen",
            desc: "Prüft SameSite, Partitioned-Cookies und Sitzungsstatus.",
          },
          {
            title: "LCP optimieren",
            code: "debug-optimize-lcp",
            cmd: "Nutze debug-optimize-lcp, um die Ursache für langsames Erst-Rendering zu finden",
            desc: "Analysiert blockierende Skripte und Largest Contentful Paint.",
          },
          {
            title: "Speicherleck-Diagnose",
            code: "memory-leak-debugging",
            cmd: "Nutze memory-leak-debugging, um Heap-Snapshots auf festgehaltene Objekte zu vergleichen",
            desc: "Erkennt abgekoppelte DOM-Knoten und wachsende Listener.",
          },
          {
            title: "Barrierefreiheits-Audit",
            code: "a11y-debugging",
            cmd: "Nutze a11y-debugging, um Tastaturnavigation und ARIA-Semantik zu prüfen",
            desc: "Kontrolliert semantische Bereiche, Fokus-Zustände und Kontrast.",
          },
        ],
      },
    ],
    tips: ["Nutze den Skill troubleshooting, falls die Browser-Verbindung fehlschlägt."],
  },
  "frontend-design": {
    name: "Frontend-Design-Leitfaden (frontend-design)",
    summary:
      "Liefert eine bewusste visuelle Richtung, Typografie-Disziplin und Leitplanken gegen austauschbare Standard-Layouts.",
    quickCmd: "Nutze frontend-design, um Typografie und Layout dieser Seite zu verfeinern",
    principleTitle: "Design-Philosophie",
    principleSummary:
      "Legt Farbklima, Abstandsrhythmus und klare Hierarchie fest, bevor Komponenten oder CSS geschrieben werden.",
    skillGroups: [
      {
        title: "Anwendung",
        items: [
          {
            title: "Seiten-Ästhetik überarbeiten",
            code: "frontend-design",
            cmd: "Nutze frontend-design, um dieses Dashboard in einer klaren Desktop-Palette neu zu gestalten",
            desc: "Ideal für Landingpages, Dashboards oder das Veredeln von Prototypen.",
          },
        ],
      },
    ],
    tips: ["Bei Bedarf an strukturierten Paletten und UX-Checklisten mit ui-ux-pro-max kombinieren."],
  },
  "agent-autoloop": {
    name: "Agent-Autoloop-Orchestrator (agent-autoloop)",
    summary:
      "Konfiguriert Hintergrund-Automatisierungsregeln, Prüfkommandos, Freigabekanäle und Multi-Agent-Routing.",
    quickCmd: "Prüfe oder ergänze eine agent-autoloop-Regel für dieses Projekt",
    principleTitle: "Hintergrund-Orchestrierung",
    principleSummary:
      "Bündelt Event-Trigger, Test-Hooks und Freigabekanäle für unbeaufsichtigte Entwicklungs- und Prüfprozesse.",
    skillGroups: [
      {
        title: "Häufige Prompts",
        items: [
          {
            title: "Projektregel konfigurieren",
            code: "agent-autoloop",
            cmd: "Nutze agent-autoloop, um eine geplante Prüfung oder einen Event-Trigger hinzuzufügen",
            desc: "Konfiguriert Auslöser, Playbooks, Freigabekanäle und Ziel-Runner.",
          },
        ],
      },
    ],
    tips: ["In allen drei Clients eingerichtet und liest Projektdefinitionen aus projects.json."],
  },
  "dev-loop-handoff": {
    name: "Hintergrund-Dev-Übergabe (dev-loop-handoff)",
    summary:
      "Übergibt abgestimmte Spezifikationen und Akzeptanzkriterien an Hintergrund-Runner für Implementierung, Checks und Review.",
    quickCmd: "Übergib die abgestimmte Spezifikation an dev-loop für Umsetzung und Review",
    principleTitle: "Asynchroner Ablauf",
    principleSummary:
      "Verpackt abgestimmte Anforderungen in eine isolierte Branch-Pipeline mit automatischer Implementierung und Prüfung.",
    skillGroups: [
      {
        title: "Häufige Prompts",
        items: [
          {
            title: "Build & Review starten",
            code: "dev-loop-handoff",
            cmd: "Übergib dieses Feature an dev-loop: Implementierung mit Codex, Review mit Claude",
            desc: "Weist Entwickler- und Prüferrollen samt Testprüfung zu.",
          },
        ],
      },
    ],
    tips: ["Vor der Übergabe Akzeptanzkriterien und Testkommandos eindeutig festlegen."],
  },
  "doc-review-handoff": {
    name: "Asynchrones Doku-Review (doc-review-handoff)",
    summary:
      "Reicht committete Design-Dokumente oder ADRs für unabhängiges Hintergrund-Review durch Claude, Codex oder Antigravity ein.",
    quickCmd: "Sende dieses Design-Dokument zum asynchronen Codex-Review",
    principleTitle: "Asynchrone Review-Pipeline",
    principleSummary:
      "Startet einen unabhängigen Prüfer im Hintergrund und legt strukturierte Anmerkungen direkt im Repository ab.",
    skillGroups: [
      {
        title: "Häufige Prompts",
        items: [
          {
            title: "Hintergrund-Review anfordern",
            code: "doc-review-handoff",
            cmd: "Fordere ein asynchrones Codex-Review für docs/designs/xxx.md an",
            desc: "Speichert die Befunde im konfigurierten Artefakt-Ordner des Repos.",
          },
        ],
      },
    ],
    tips: ["Nutze dev-loop-handoff für Code-Aufgaben und doc-review-handoff für Dokument-Reviews."],
  },
  "deep-research": {
    name: "Multi-Angle Deep Research (deep-research)",
    summary:
      "Zerlegt komplexe Themen in parallele Subagenten-Recherchen, prüft Quellen gegeneinander und erstellt strukturierte Vergleiche.",
    quickCmd: "Nutze deep-research, um die Abwägungen dieser technischen Optionen zu vergleichen",
    principleTitle: "Parallele Synthese",
    principleSummary:
      "Verteilt Recherchen auf unabhängige Blickwinkel und fasst Widersprüche in einem belegten Bericht zusammen.",
    skillGroups: [
      {
        title: "Häufige Prompts",
        items: [
          {
            title: "Technischer Variantenvergleich",
            code: "deep-research",
            cmd: "Nutze deep-research, um Aufwand und Risiken dieser 3 Ansätze zu vergleichen",
            desc: "Optimal für Architekturwahl, Marktanalysen und tiefgehende Audits.",
          },
        ],
      },
    ],
    tips: ["Für einfache Einzelfakten-Abfragen nicht nötig."],
  },
  "product-demo-video": {
    name: "Produktdemo-Videoschnitt (product-demo-video)",
    summary:
      "Plant, schneidet und liefert Produktlaunch- oder Screencast-Demos mit animiertem Intro, Kapiteln, Voiceover und Musik.",
    quickCmd: "Nutze product-demo-video, um aus diesen Aufnahmen eine Launch-Demo zu schneiden",
    principleTitle: "Liefer-Pipeline",
    principleSummary:
      "Strukturiert Rohaufnahmen in Intro, Kapitelkarten, Sprechertext, Hintergrundmusik und gebrandetes Outro.",
    skillGroups: [
      {
        title: "Häufige Prompts",
        items: [
          {
            title: "Demovideo montieren",
            code: "product-demo-video",
            cmd: "Nutze product-demo-video, um diese Bildschirmaufnahmen zu einer vertonten Demo zu schneiden",
            desc: "Unterstützt neue Launch-Videos ebenso wie die Überarbeitung bestehender Schnitte.",
          },
        ],
      },
    ],
    tips: ["Vorab knappe Kernbotschaften und saubere Bildschirmaufnahmen bereitlegen."],
  },
  "video-shotcraft": {
    name: "Cinematisches Produktvideo (video-shotcraft)",
    summary:
      "Erstellt filmische Produktpromos aus Shot-Rezeptkarten, echten Seiten-Screenshots, 2.5D-Kamerafahrten und taktgenauem Audio.",
    quickCmd: "Nutze video-shotcraft, um diese Web-App in ein 30s-Promovideo zu verwandeln",
    principleTitle: "Rezeptgesteuertes Motion-Design",
    principleSummary:
      "Nimmt hochauflösende Screenshots echter UIs auf und animiert beat-synchrone 2.5D-Kamerabewegungen mit Remotion.",
    skillGroups: [
      {
        title: "Häufige Prompts",
        items: [
          {
            title: "Webseite als Promovideo",
            code: "video-shotcraft",
            cmd: "Nutze video-shotcraft für einen 30s-Produkt-Showcase dieses Frontends",
            desc: "Nutzt geprüfte Shot-Karten und Vorlagen wie Ink Press.",
          },
        ],
      },
    ],
    tips: ["Starte zuerst den lokalen Dev-Server, damit hochauflösende UI-Aufnahmen sauber gelingen."],
  },
  "modern-web-guidance": {
    name: "Moderne Web-Standards (modern-web-guidance)",
    summary:
      "Ruft aktuelle Browser-Best-Practices für Dialoge, Popovers, Formulare, CSS-Layout, Barrierefreiheit und Core Web Vitals ab.",
    quickCmd: "Prüfe modern-web-guidance, bevor du dieses Popover oder den Kopieren-Button baust",
    principleTitle: "Aktuelle Standard-Abfrage",
    principleSummary:
      "Recherchiert native Web-APIs samt Baseline-Support und Fallback-Strategien statt veralteter Patterns.",
    skillGroups: [
      {
        title: "Typische Anwendung",
        items: [
          {
            title: "Natives Web-Pattern nachschlagen",
            code: "modern-web-guidance",
            cmd: "Frage modern-web-guidance nach barrierefreien Dropdowns und Kopier-Buttons ab",
            desc: "Deckt Dialoge, Formulare, Autofill, Anchor Positioning, Sicherheit und CWV ab.",
          },
        ],
      },
    ],
    tips: ["Nicht für Backend-SQL, CLI-Tools oder Infrastrukturaufgaben einsetzen."],
  },
  "design-taste-frontend": {
    name: "Anti-Slop-Frontend-Design (design-taste-frontend)",
    summary:
      "Gestaltet klare Unternehmens-, SaaS- und Produktseiten mit visueller Zurückhaltung, echter Produkt-UI und Browser-Endabnahme.",
    quickCmd: "Nutze design-taste-frontend, um diese Produkt-Landingpage zu veredeln",
    principleTitle: "Visuelle Zurückhaltung",
    principleSummary:
      "Erzwingt ein konsistentes System, ruhiges Screen-Pacing, echte Bilder und vermeidet überladene Verlaufskarten.",
    skillGroups: [
      {
        title: "Häufige Prompts",
        items: [
          {
            title: "Landingpage überarbeiten",
            code: "design-taste-frontend",
            cmd: "Nutze design-taste-frontend, um Layout und Texte dieser Landingpage zu verfeinern",
            desc: "Funktioniert mit React, Next.js, Vue, Svelte, Astro oder statischem HTML.",
          },
        ],
      },
    ],
    tips: ["Für dichte Admin-Dashboards mit ui-ux-pro-max kombinieren."],
  },
  "ui-ux-designer": {
    name: "UI/UX-Wireframes & Systeme (ui-ux-designer)",
    summary:
      "Plant Informationsarchitektur, Wireframes, Barrierefreiheits-Kriterien und wiederverwendbare Komponentensysteme.",
    quickCmd: "Nutze ui-ux-designer, um Layout und Ablauf dieser neuen Ansicht zu strukturieren",
    principleTitle: "Designprozess",
    principleSummary:
      "Skizziert Kernabläufe, Leer-/Fehlerzustände und Breakpoints vor der visuellen Ausarbeitung.",
    skillGroups: [
      {
        title: "Häufige Prompts",
        items: [
          {
            title: "Wireframe- & Hierarchieplan",
            code: "ui-ux-designer",
            cmd: "Nutze ui-ux-designer für Wireframes und Interaktionszustände dieses Boards",
            desc: "Umfasst Navigationsklarheit, Zugänglichkeit und Responsive-Verhalten.",
          },
        ],
      },
    ],
    tips: ["Liegt in ~/.agents/skills/ und steht allen drei Clients zur Verfügung."],
  },
  "aceternity-ui": {
    name: "Aceternity-UI-Komponenten (aceternity-ui)",
    summary:
      "Leitfaden zur Integration von 100+ animierten React/Next.js- und Tailwind-UI-Blöcken inkl. Hero-Parallaxe und Karten.",
    quickCmd: "Nutze aceternity-ui für einen ruhigen, interaktiven Hero-Showcase",
    principleTitle: "Komponenten-Integration",
    principleSummary:
      "Hilft beim sauberen Einbinden animierter Komponenten, löst Tailwind-v4-/shadcn-CLI-Probleme und wahrt flüssige FPS.",
    skillGroups: [
      {
        title: "Häufige Prompts",
        items: [
          {
            title: "Animierten Bereich integrieren",
            code: "aceternity-ui",
            cmd: "Nutze aceternity-ui für einen interaktiven Feature-Highlight-Bereich",
            desc: "Bestens geeignet für Marketingseiten und Produkt-Showcases.",
          },
        ],
      },
    ],
    tips: ["Operative Dashboards ruhig halten und keine schweren Vollbild-Effekte stapeln."],
  },
  "3d-web-experience": {
    name: "Web-3D-Erlebnis (3d-web-experience)",
    summary:
      "Erstellt und prüft Three.js-, React-Three-Fiber- oder Spline-3D-Szenen zu Asset-Budget, Kamerasteuerung, Fallbacks und FPS.",
    quickCmd: "Nutze 3d-web-experience, um Ladezeit und Fallbacks dieser 3D-Szene zu prüfen",
    principleTitle: "3D-Szenen-Engineering",
    principleSummary:
      "Prüft Mesh-Kompression, Texturgrößen, Orbit-Grenzen, Low-End-Fallbacks und GPU-Speicherfreigabe.",
    skillGroups: [
      {
        title: "Häufige Prompts",
        items: [
          {
            title: "Web-3D-Szene prüfen",
            code: "3d-web-experience",
            cmd: "Nutze 3d-web-experience, um Modell-Laden und Fallback-Verhalten zu optimieren",
            desc: "Sichert flüssige Bildraten und saubere Degradation auf schwächeren Geräten.",
          },
        ],
      },
    ],
    tips: ["Immer Fallback-Poster und Freigabe von Geometrien/Texturen beim Unmount verifizieren."],
  },
  gcalendar: {
    name: "Google Kalender (gcalendar)",
    summary:
      "Liest, erstellt, aktualisiert und prüft Terminkonflikte in Google Calendar, Fokusblöcke und Zeitzonen.",
    quickCmd: "Prüfe meinen Google-Kalender für heute und morgen",
    principleTitle: "Kalender-Integration",
    principleSummary:
      "Fragt autorisierte Kalender für Termine, freie Zeitfenster, Zusagen und ICS-Importe ab.",
    skillGroups: [
      {
        title: "Häufige Prompts",
        items: [
          {
            title: "Freie Zeitfenster finden",
            code: "gcalendar",
            cmd: "Finde morgen Nachmittag einen freien 1-Stunden-Slot in meinem Google Kalender",
            desc: "Prüft automatisch Konflikte über Teilnehmer und Zeitzonen hinweg.",
          },
        ],
      },
    ],
    tips: ["Für E-Mails und Chats stattdessen Gmail oder Messaging-Tools nutzen."],
  },
  gmail: {
    name: "Gmail-Assistent (gmail)",
    summary:
      "Durchsucht den Posteingang, fasst lange Threads zusammen, verwaltet Labels, entwirft Antworten und lädt Anhänge.",
    quickCmd: "Suche in meinem Gmail-Posteingang nach ungelesenen Arbeits-E-Mails der letzten Woche",
    principleTitle: "E-Mail-Workflow",
    principleSummary:
      "Sucht und liest Konversationen, erstellt Antwortentwürfe zur Prüfung und extrahiert Anhänge.",
    skillGroups: [
      {
        title: "Häufige Prompts",
        items: [
          {
            title: "Zusammenfassen & Antwort entwerfen",
            code: "gmail",
            cmd: "Fasse wichtige heute eingegangene E-Mails zusammen und erstelle einen Antwortentwurf",
            desc: "Legt zuerst einen Entwurf an, damit vor dem Versand geprüft werden kann.",
          },
        ],
      },
    ],
    tips: ["Externe Antworten vor dem Versand immer zuerst als Entwurf speichern."],
  },
};
