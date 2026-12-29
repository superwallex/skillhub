/**
 * 21 built-in plugin & skill guides: French (fr)
 */
export const GUIDES_FR = {
  egm: {
    name: "Elephant-Goldfish Model (EGM)",
    summary:
      "Rédigez vos specs avec tout le contexte de session, puis déléguez l'audit à des sous-agents sans historique pour détecter les angles morts et la dérive doc-code.",
    quickCmd: "Lance un contrôle de dérive EGM sur la documentation du projet actuel",
    principleTitle: "Principe clé : Éléphant vs Poisson rouge",
    principleSummary:
      "L'Éléphant (session principale) conserve les arbitrages métier ; les Poissons rouges (relecteurs isolés) repartent de zéro pour auditer design et code sans biais.",
    skillGroups: [
      {
        title: "1. Flux de conception complet",
        items: [
          {
            title: "Brainstorming",
            code: "egm-brainstorm",
            cmd: "/egm:egm-brainstorm <description de la fonctionnalité>",
            desc: "Aligne le périmètre et synthétise les critiques indépendantes dans concepts_brief.md.",
          },
          {
            title: "Rédaction de spec",
            code: "egm-draft",
            cmd: "/egm:egm-draft",
            desc: "Rédige design_draft.md section par section avec jalons de validation.",
          },
          {
            title: "Revue multi-angles",
            code: "egm-review",
            cmd: "/egm:egm-review docs/designs/xxx.md",
            desc: "Lance des relecteurs indépendants (architecture, minimalisme, préparation, style).",
          },
          {
            title: "Traitement des retours",
            code: "egm-resolve",
            cmd: "/egm:egm-resolve",
            desc: "Trie chaque critique, arbitre ce qui doit être corrigé et finalise avant de coder.",
          },
        ],
      },
      {
        title: "2. Outils pour bases de code existantes",
        items: [
          {
            title: "Rapport de dérive",
            code: "egm-drift-report",
            cmd: "Utilise EGM pour vérifier la dérive doc-code de ce dépôt",
            desc: "Compare la documentation du dépôt à l'implémentation actuelle pour repérer les docs obsolètes.",
          },
          {
            title: "Documentation de répertoires",
            code: "egm-bootstrap",
            cmd: "/egm:egm-bootstrap",
            desc: "Analyse récursivement les sous-dossiers pour générer les README de modules.",
          },
          {
            title: "Boucle de revue",
            code: "egm-review-loop",
            cmd: "/egm:egm-review-loop",
            desc: "Exécute une revue multi-tours personnalisable sur toute spec ou charte.",
          },
        ],
      },
    ],
    tips: [
      "Si une commande slash ne se déclenche pas dans l'interface, demandez en langage naturel : « Utilise EGM pour vérifier la dérive dans docs/ ».",
      "Précisez « classer en P1/P2/P3, valider les P3, 2 tours max » pour éviter les boucles de détails.",
      "Ajoutez 'EGM artifact directory: .dev/docs' dans AGENTS.md pour partager les sorties entre clients.",
    ],
  },
  "project-progress": {
    name: "Suivi de projet (project-progress)",
    summary:
      "Suit l'avancement des lots de travail sur vos dépôts locaux, synchronisé avec les commits Git main et les tâches en arrière-plan.",
    quickCmd: "Ouvre le panneau latéral de suivi de projet",
    principleTitle: "Logique de synchronisation",
    principleSummary:
      "Analyse les tableaux de jalons, les confronte à la branche main et aux tâches d'arrière-plan, et relie les sessions passées.",
    skillGroups: [
      {
        title: "Actions principales",
        items: [
          {
            title: "Ouvrir le tableau de suivi",
            code: "open_project_progress",
            cmd: "Ouvre le panneau latéral de suivi de projet",
            desc: "Affiche les lots et sous-tâches par étape sur tous vos projets.",
          },
          {
            title: "Vérifier les fusions en attente",
            code: "reconcile",
            cmd: "Vérifie quels lots validés attendent une fusion dans main",
            desc: "Met en évidence les éléments revus non fusionnés et les écarts d'état.",
          },
        ],
      },
    ],
    tips: [
      "Nécessite un tableau de jalons Markdown dans le dépôt ou une entrée dans ~/.agent-autoloop/devloop/projects.json.",
    ],
  },
  "quota-dashboard": {
    name: "Tableau des quotas (quota-dashboard)",
    summary:
      "Analyse la consommation de jetons par semaine/5h, la répartition par modèle, le taux de cache et les sessions coûteuses.",
    quickCmd: "Ouvre le tableau global des quotas et de l'utilisation",
    principleTitle: "Diagnostic coûts et cache",
    principleSummary:
      "Agrège les horodatages de jetons et lectures de cache pour repérer les boucles coûteuses ou les modèles trop lourds.",
    skillGroups: [
      {
        title: "Actions principales",
        items: [
          {
            title: "Ouvrir le tableau des quotas",
            code: "open_quota_dashboard",
            cmd: "Ouvre le tableau global des quotas et de l'utilisation",
            desc: "Consultez les tendances hebdomadaires, quotidiennes et 5h par projet et modèle.",
          },
          {
            title: "Exporter le rapport hebdo",
            code: "export_quota_report",
            cmd: "Exporte le rapport hebdomadaire d'utilisation des quotas IA",
            desc: "Génère un résumé Markdown pour le suivi budgétaire.",
          },
        ],
      },
    ],
    tips: ["Vérifiez la répartition des canaux et confiez builds/tests courants à des modèles légers."],
  },
  "xiaoma-director": {
    name: "Storyboard & réalisation vidéo (xiaoma-director)",
    summary:
      "Crée des storyboards plan par plan (timecodes, cadrage, voix off) pour 17 formats vidéo et exporte une planche HTML autonome.",
    quickCmd: "Utilise xiaoma-director pour concevoir un storyboard produit de 45s",
    principleTitle: "Pipeline de production",
    principleSummary:
      "Identifie le format vidéo, rédige un découpage rythmé, exécute un audit de rythme avant rendu visuel et exporte une planche HTML partageable.",
    skillGroups: [
      {
        title: "Prompts courants",
        items: [
          {
            title: "Planifier un storyboard",
            code: "storyboard",
            cmd: "Utilise xiaoma-director pour créer un storyboard promo produit de 45s",
            desc: "Prend en charge 17 formats : spot pub, démo produit, tutoriel, motion design, etc.",
          },
          {
            title: "Audit de rythme & export HTML",
            code: "render-board",
            cmd: "Vérifie le rythme du storyboard actuel et exporte une planche HTML autonome",
            desc: "Génère les vignettes et, avec un modèle vidéo, produit les clips avec contrôle qualité en 7 points.",
          },
        ],
      },
    ],
    tips: [
      "Utilisez ai-storyboard si vous voulez uniquement un prompt de grille 3×3.",
      "Stocké dans ~/.agents/skills/ pour fonctionner sur Antigravity, Codex et Claude.",
    ],
  },
  "social-writing": {
    name: "Rédaction sociale (social-writing)",
    summary:
      "Transforme notes de version ou articles en threads X et publications percutantes avec structure narrative et filtre anti-clichés IA.",
    quickCmd: "Utilise social-writing pour transformer ce changelog en thread X",
    principleTitle: "Narration et contrôle qualité",
    principleSummary:
      "Définit un fil conducteur unique avant rédaction, adapte le ton à la plateforme puis applique un passage qualité en 5 points.",
    skillGroups: [
      {
        title: "Prompts courants",
        items: [
          {
            title: "Changelog vers thread X",
            code: "social-rewrite",
            cmd: "Utilise social-writing pour réécrire nos dernières notes de version en thread X engageant",
            desc: "Affûte l'accroche et supprime les formules génériques.",
          },
          {
            title: "Polir un brouillon",
            code: "copy-review",
            cmd: "Relis ce brouillon d'annonce produit et enlève les tournures IA rigides",
            desc: "Préserve les détails concrets et la valeur utilisateur.",
          },
        ],
      },
    ],
    tips: ["Destiné aux annonces produit et réseaux sociaux, pas à la documentation interne."],
  },
  "ui-ux-pro-max": {
    name: "Intelligence design UI/UX (ui-ux-pro-max)",
    summary:
      "Bibliothèque locale de 80 styles visuels, 192 palettes et 120 règles UX pour bâtir un design system avant de coder.",
    quickCmd: "Utilise ui-ux-pro-max pour définir la palette et la typographie de cette interface",
    principleTitle: "Référentiel design local",
    principleSummary:
      "Interroge palettes, paires typographiques et règles de contraste selon le domaine produit pour éviter les interfaces génériques.",
    skillGroups: [
      {
        title: "Usages types",
        items: [
          {
            title: "Définir le design system",
            code: "--design-system",
            cmd: "Utilise ui-ux-pro-max pour définir palette, hiérarchie typographique et espacements",
            desc: "Produit des tokens cohérents avant d'écrire le CSS.",
          },
          {
            title: "Audit UX & contraste",
            code: "ux-audit",
            cmd: "Audite l'interface actuelle selon les règles de contraste et de sobriété ui-ux-pro-max",
            desc: "Vérifie accessibilité, zones tactiles et cohérence visuelle.",
          },
        ],
      },
    ],
    tips: ["Déplacez-le dans ~/.agents/skills/ pour le partager entre Antigravity, Codex et Claude."],
  },
  "chrome-devtools": {
    name: "Suite Chrome DevTools (chrome-devtools)",
    summary:
      "Inspecte des pages réelles pour diagnostiquer cookies/auth, lenteurs LCP, fuites mémoire et défauts d'accessibilité.",
    quickCmd: "Utilise cookie-debugging pour inspecter les redirections auth et cookies de cette page",
    principleTitle: "Diagnostic navigateur temps réel",
    principleSummary:
      "Se connecte à un navigateur actif pour analyser boucles 401/403, temps de rendu et instantanés mémoire invisibles en statique.",
    skillGroups: [
      {
        title: "Skills inclus",
        items: [
          {
            title: "Débogage cookies & auth",
            code: "cookie-debugging",
            cmd: "Utilise cookie-debugging pour tracer les redirections 401/403 et en-têtes Set-Cookie",
            desc: "Vérifie SameSite, cookies Partitioned et état de session.",
          },
          {
            title: "Optimiser le LCP",
            code: "debug-optimize-lcp",
            cmd: "Utilise debug-optimize-lcp pour identifier ce qui ralentit le premier rendu",
            desc: "Profile les scripts bloquants et le plus grand élément visible.",
          },
          {
            title: "Fuites mémoire",
            code: "memory-leak-debugging",
            cmd: "Utilise memory-leak-debugging pour comparer des snapshots heap et repérer les objets retenus",
            desc: "Détecte les nœuds DOM détachés et écouteurs non libérés.",
          },
          {
            title: "Audit accessibilité",
            code: "a11y-debugging",
            cmd: "Utilise a11y-debugging pour vérifier navigation clavier et sémantique ARIA",
            desc: "Contrôle repères sémantiques, focus et contrastes.",
          },
        ],
      },
    ],
    tips: ["Utilisez le skill troubleshooting si la connexion au navigateur échoue."],
  },
  "frontend-design": {
    name: "Guide design frontend (frontend-design)",
    summary:
      "Fournit une direction esthétique intentionnelle, une rigueur typographique et des garde-fous anti-modèles génériques.",
    quickCmd: "Utilise frontend-design pour affiner la typographie et la mise en page de cette vue",
    principleTitle: "Philosophie visuelle",
    principleSummary:
      "Pose une tonalité cohérente, un rythme d'espacement et une hiérarchie nette avant d'écrire les composants.",
    skillGroups: [
      {
        title: "Utilisation",
        items: [
          {
            title: "Refonte esthétique",
            code: "frontend-design",
            cmd: "Utilise frontend-design pour repenser ce tableau de bord avec une palette desktop épurée",
            desc: "Idéal pour pages d'accueil, tableaux de bord ou prototypes à polir.",
          },
        ],
      },
    ],
    tips: ["Combinez avec ui-ux-pro-max pour les palettes et listes de contrôle UX."],
  },
  "agent-autoloop": {
    name: "Orchestrateur Agent Autoloop (agent-autoloop)",
    summary:
      "Configure règles d'automatisation, commandes de vérification, canaux d'approbation et routage multi-agents en arrière-plan.",
    quickCmd: "Consulte ou ajoute une règle d'automatisation agent-autoloop pour ce projet",
    principleTitle: "Orchestration en arrière-plan",
    principleSummary:
      "Centralise déclencheurs d'événements, hooks de test et canaux de validation pour automatiser les cycles longs.",
    skillGroups: [
      {
        title: "Prompts courants",
        items: [
          {
            title: "Configurer une règle projet",
            code: "agent-autoloop",
            cmd: "Utilise agent-autoloop pour ajouter un contrôle planifié ou un déclencheur sur ce dépôt",
            desc: "Paramètre conditions, playbooks, canaux d'approbation et exécuteur cible.",
          },
        ],
      },
    ],
    tips: ["Disponible sur les trois clients et lit les projets depuis projects.json."],
  },
  "dev-loop-handoff": {
    name: "Passage dev en arrière-plan (dev-loop-handoff)",
    summary:
      "Transfère les specs et critères d'acceptation validés vers des exécuteurs d'arrière-plan pour coder, tester et relire.",
    quickCmd: "Transfère la spec validée vers dev-loop en arrière-plan pour implémentation et revue",
    principleTitle: "Exécution asynchrone",
    principleSummary:
      "Une fois le besoin verrouillé en discussion, empaquette la tâche sur une branche isolée avec tests et revue automatique.",
    skillGroups: [
      {
        title: "Prompts courants",
        items: [
          {
            title: "Lancer dev & revue",
            code: "dev-loop-handoff",
            cmd: "Confie cette fonctionnalité à dev-loop : implémentation Codex, revue Claude",
            desc: "Assigne les rôles développeur/relecteur avec validation automatique.",
          },
        ],
      },
    ],
    tips: ["Confirmez les critères d'acceptation et les commandes de test avant le transfert."],
  },
  "doc-review-handoff": {
    name: "Revue de doc asynchrone (doc-review-handoff)",
    summary:
      "Soumet vos specs ou ADR engagés à une revue indépendante en arrière-plan par Claude, Codex ou Antigravity.",
    quickCmd: "Envoie ce document de conception en revue asynchrone à Codex",
    principleTitle: "Pipeline de revue asynchrone",
    principleSummary:
      "Déclenche un relecteur indépendant en arrière-plan et enregistre ses remarques structurées dans le dépôt.",
    skillGroups: [
      {
        title: "Prompts courants",
        items: [
          {
            title: "Demander une revue de doc",
            code: "doc-review-handoff",
            cmd: "Demande une revue asynchrone Codex pour docs/designs/xxx.md",
            desc: "Écrit le rapport dans le dossier d'artefacts configuré du dépôt.",
          },
        ],
      },
    ],
    tips: ["Utilisez dev-loop-handoff pour le code et doc-review-handoff pour la documentation."],
  },
  "deep-research": {
    name: "Recherche approfondie multi-angles (deep-research)",
    summary:
      "Décompose un sujet complexe en enquêtes parallèles, recoupe les sources et synthétise un comparatif structuré.",
    quickCmd: "Utilise deep-research pour comparer les compromis de ces options techniques",
    principleTitle: "Synthèse parallèle",
    principleSummary:
      "Répartit l'investigation sur plusieurs angles indépendants puis réconcilie les contradictions dans un rapport sourcé.",
    skillGroups: [
      {
        title: "Prompts courants",
        items: [
          {
            title: "Étude comparative technique",
            code: "deep-research",
            cmd: "Utilise deep-research pour comparer coûts et risques de ces 3 approches",
            desc: "Idéal pour choix d'architecture, veilles marché et audits approfondis.",
          },
        ],
      },
    ],
    tips: ["Inutile pour une simple recherche factuelle ponctuelle."],
  },
  "product-demo-video": {
    name: "Montage vidéo démo produit (product-demo-video)",
    summary:
      "Planifie, monte et livre des vidéos de lancement ou captures d'écran avec intro animée, chapitres, voix off et musique.",
    quickCmd: "Utilise product-demo-video pour monter une démo de lancement à partir de ces captures",
    principleTitle: "Pipeline de livraison",
    principleSummary:
      "Structure vos enregistrements en intro, intertitres, narration vocale, piste musicale et outro de marque.",
    skillGroups: [
      {
        title: "Prompts courants",
        items: [
          {
            title: "Monter une vidéo démo",
            code: "product-demo-video",
            cmd: "Utilise product-demo-video pour monter ces captures en démo narrée",
            desc: "Gère autant une création complète que l'ajustement d'un montage existant.",
          },
        ],
      },
    ],
    tips: ["Préparez des points clés concis et des captures d'écran propres en amont."],
  },
  "video-shotcraft": {
    name: "Vidéo produit cinématique (video-shotcraft)",
    summary:
      "Crée des vidéos promo à partir de fiches de plans, captures UI réelles, mouvements caméra 2.5D et coupes calées sur le rythme.",
    quickCmd: "Utilise video-shotcraft pour transformer cette app web en vidéo promo de 30s",
    principleTitle: "Motion piloté par fiches",
    principleSummary:
      "Capture l'interface réelle en haute résolution et anime des mouvements 2.5D synchronisés au tempo via Remotion.",
    skillGroups: [
      {
        title: "Prompts courants",
        items: [
          {
            title: "Page web vers vidéo promo",
            code: "video-shotcraft",
            cmd: "Utilise video-shotcraft pour créer une présentation produit de 30s depuis ce frontend",
            desc: "Réutilise des modèles validés comme Ink Press et des fiches de plans unitaires.",
          },
        ],
      },
    ],
    tips: ["Démarrez d'abord votre serveur local pour obtenir des captures haute définition."],
  },
  "modern-web-guidance": {
    name: "Guide standards Web modernes (modern-web-guidance)",
    summary:
      "Consulte les meilleures pratiques navigateur à jour pour dialogues, popovers, formulaires, CSS, accessibilité et Core Web Vitals.",
    quickCmd: "Vérifie modern-web-guidance avant d'implémenter ce popover ou bouton copier",
    principleTitle: "Référence standards à jour",
    principleSummary:
      "Recherche les API web natives avec leur niveau de support et stratégies de repli avant d'écrire du code obsolète.",
    skillGroups: [
      {
        title: "Usages types",
        items: [
          {
            title: "Chercher un motif Web natif",
            code: "modern-web-guidance",
            cmd: "Consulte modern-web-guidance pour des menus déroulants accessibles et boutons de copie",
            desc: "Couvre dialogues, formulaires, autofill, anchor positioning, sécurité et CWV.",
          },
        ],
      },
    ],
    tips: ["Ne pas invoquer pour du SQL backend, des outils CLI ou de l'infrastructure."],
  },
  "design-taste-frontend": {
    name: "Design frontend anti-clichés (design-taste-frontend)",
    summary:
      "Conçoit des sites vitrine, SaaS et produit soignés avec retenue visuelle, vraies captures UI et contrôle final dans le navigateur.",
    quickCmd: "Utilise design-taste-frontend pour polir cette page d'atterrissage produit",
    principleTitle: "Sobriété visuelle",
    principleSummary:
      "Impose un système cohérent, un rythme équilibré, de vrais visuels et élimine l'empilement générique de cartes.",
    skillGroups: [
      {
        title: "Prompts courants",
        items: [
          {
            title: "Refaire une landing page",
            code: "design-taste-frontend",
            cmd: "Utilise design-taste-frontend pour affiner mise en page et textes de cette landing page",
            desc: "Compatible React, Next.js, Vue, Svelte, Astro ou HTML statique.",
          },
        ],
      },
    ],
    tips: ["Associez-le à ui-ux-pro-max pour les tableaux de bord denses."],
  },
  "ui-ux-designer": {
    name: "Wireframes & systèmes UI/UX (ui-ux-designer)",
    summary:
      "Structure l'architecture d'information, les wireframes, critères d'accessibilité et systèmes de composants réutilisables.",
    quickCmd: "Utilise ui-ux-designer pour structurer la mise en page et le flux de cette nouvelle vue",
    principleTitle: "Démarche de conception",
    principleSummary:
      "Cartographie parcours utilisateurs, états vides/erreur et points de rupture avant le design visuel.",
    skillGroups: [
      {
        title: "Prompts courants",
        items: [
          {
            title: "Plan de wireframe et hiérarchie",
            code: "ui-ux-designer",
            cmd: "Utilise ui-ux-designer pour esquisser wireframes et états d'interaction de ce tableau",
            desc: "Couvre clarté de navigation, accessibilité et comportement responsive.",
          },
        ],
      },
    ],
    tips: ["Stocké dans ~/.agents/skills/ et partagé entre les trois clients."],
  },
  "aceternity-ui": {
    name: "Composants Aceternity UI (aceternity-ui)",
    summary:
      "Guide l'intégration de 100+ blocs animés React/Next.js et Tailwind (parallaxe hero, cartes interactives) sans friction.",
    quickCmd: "Utilise aceternity-ui pour ajouter une section hero interactive sobre",
    principleTitle: "Intégration de composants",
    principleSummary:
      "Aide à câbler les composants animés, résoudre les conflits Tailwind v4 / shadcn CLI et garder des animations fluides.",
    skillGroups: [
      {
        title: "Prompts courants",
        items: [
          {
            title: "Intégrer une section animée",
            code: "aceternity-ui",
            cmd: "Utilise aceternity-ui pour créer une section interactive de mise en avant produit",
            desc: "Adapté aux pages marketing et vitrines produit.",
          },
        ],
      },
    ],
    tips: ["Gardez les tableaux de bord opérationnels sobres et évitez les effets lourds plein écran."],
  },
  "3d-web-experience": {
    name: "Expérience Web 3D (3d-web-experience)",
    summary:
      "Construit et audite des scènes 3D Three.js, React Three Fiber ou Spline : poids des assets, caméra, replis et FPS.",
    quickCmd: "Utilise 3d-web-experience pour auditer la vitesse de chargement et les replis de cette scène 3D",
    principleTitle: "Ingénierie 3D Web",
    principleSummary:
      "Vérifie compression des maillages, taille des textures, limites de caméra, repli mobile et libération GPU.",
    skillGroups: [
      {
        title: "Prompts courants",
        items: [
          {
            title: "Auditer une scène 3D Web",
            code: "3d-web-experience",
            cmd: "Utilise 3d-web-experience pour optimiser le chargement des modèles et le mode dégradé",
            desc: "Assure une cadence fluide sur appareils modestes.",
          },
        ],
      },
    ],
    tips: ["Vérifiez toujours l'image de repli et la libération des géométries/textures au démontage."],
  },
  gcalendar: {
    name: "Google Agenda (gcalendar)",
    summary:
      "Lit, crée, met à jour et vérifie les conflits d'événements Google Calendar, blocs focus et fuseaux horaires.",
    quickCmd: "Vérifie mon emploi du temps Google Calendar pour aujourd'hui et demain",
    principleTitle: "Intégration calendrier",
    principleSummary:
      "Interroge vos agendas autorisés pour événements, créneaux libres, réponses RSVP et imports ICS.",
    skillGroups: [
      {
        title: "Prompts courants",
        items: [
          {
            title: "Trouver un créneau libre",
            code: "gcalendar",
            cmd: "Trouve un créneau libre d'une heure demain après-midi sur mon Google Calendar",
            desc: "Vérifie automatiquement les conflits et fuseaux des participants.",
          },
        ],
      },
    ],
    tips: ["Utilisez Gmail ou les outils de messagerie pour les e-mails et discussions."],
  },
  gmail: {
    name: "Assistant Gmail (gmail)",
    summary:
      "Recherche dans la boîte de réception, résume les longs fils, gère les libellés, prépare des brouillons et télécharge les pièces jointes.",
    quickCmd: "Recherche dans Gmail les e-mails professionnels non lus de la semaine dernière",
    principleTitle: "Flux e-mail",
    principleSummary:
      "Recherche et lit les conversations, prépare des brouillons de réponse à relire et extrait les pièces jointes.",
    skillGroups: [
      {
        title: "Prompts courants",
        items: [
          {
            title: "Résumer et préparer une réponse",
            code: "gmail",
            cmd: "Résume les e-mails importants reçus aujourd'hui et prépare un brouillon de confirmation",
            desc: "Crée d'abord un brouillon pour relecture avant envoi.",
          },
        ],
      },
    ],
    tips: ["Enregistrez toujours les réponses externes en brouillon avant de les envoyer."],
  },
};
