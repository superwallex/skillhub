# Architecture technique de SkillHub

> [English](ARCHITECTURE.md) | Français | [Deutsch](ARCHITECTURE.de.md) | [Español](ARCHITECTURE.es.md) | [Português](ARCHITECTURE.pt.md) | [日本語](ARCHITECTURE.ja.md) | [한국어](ARCHITECTURE.ko.md) | [简体中文](ARCHITECTURE.zh-CN.md) | [繁體中文](ARCHITECTURE.zh-TW.md)

## 1. Décision centrale : un seul cœur monté sur trois clients

Pour éviter de développer et maintenir trois bases de code distinctes pour Antigravity, Codex et Claude Code, SkillHub s'appuie sur le standard ouvert **MCP Apps (SEP-1865)** afin qu'un **unique dépôt alimente simultanément les trois clients** :

```text
Dépôt principal SkillHub
├── shared/          # Scanner local en lecture seule (3 clients + journaux de session + cache notes/résumés)
├── ui/              # Interface tableau de bord monopage (style poste desktop via MCP Apps JSON-RPC)
├── server/          # Serveur MCP local (enregistre la ressource ui:// et les outils avec métadonnées hôtes)
└── adapters/        # Scripts d'installation et manifestes montant le même serveur sur chaque client
```

## 2. Compatibilité clients et dégradation progressive

1. **Métadonnées unifiées de ressource et d'entrée** :
   - Expose `ui://skillhub/board.html` avec `mimeType: "text/html;profile=mcp-app"`.
   - Déclare dans `_meta` le standard `ui.resourceUri`, les entrées latérales Antigravity (`com.google.antigravity/ui` pour `global` et `aux_pane`) ainsi que les indications de widget OpenAI sans interférence.
2. **Adaptation aux capacités de l'hôte** :
   - **Antigravity** : s'ouvre depuis l'icône de barre latérale et permet de rouvrir directement la session historique d'un projet.
   - **Codex / Claude (Desktop & CLI)** : monte le même exécutable local (`bundle/skillhub-mcp.mjs` ou `server/index.mjs`) pour afficher la même interface ; hors environnement Antigravity, les actions de session basculent proprement vers la copie de l'ID de session ou l'ouverture du dossier projet.
3. **Mise en page adaptative** :
   - L'espace de travail passe automatiquement d'une colonne (panneau latéral étroit) à deux colonnes (vue large) selon la largeur du conteneur.
