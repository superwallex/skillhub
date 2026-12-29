# SkillHub

> [English](README.md) | Français | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md)

Un tableau de bord unifié et 100 % local d'**inventaire et d'aide-mémoire de skills & plugins** pour **Antigravity, Codex et Claude (Desktop & CLI)**.

Lorsque vous installez des dizaines de plugins et de skills sur plusieurs assistants IA, on oublie vite leur rôle, le prompt qui les déclenche et quels projets les utilisent. **SkillHub** indexe les trois clients dans un seul poste local et transforme vos fichiers `SKILL.md` et `plugin.json` dispersés en une interface claire avec prompts copiables et alertes d'écarts entre clients.

![Aperçu SkillHub](docs/screenshots/dashboard-overview.png)

---

## Fonctionnalités

- **Scan unifié sur trois clients** : indexe Antigravity (`~/.gemini/`), les skills partagés (`~/.agents/skills/`), Codex (`~/.codex/`), Claude (`~/.claude/`) ainsi que les configurations projet `.agents/skills/`, `AGENTS.md` et `CLAUDE.md`.
- **Fiches structurées & prompts copiables** : présente chaque plugin ou skill sous forme de carte synthétique avec sous-commandes groupées, prompts copiables en un clic et conseils pratiques.
- **Matrice de synchronisation multi-client** : indique si chaque capacité est active dans Antigravity, Codex et Claude, avec des commandes rapides pour combler les manques.
- **Suivi par projet & historique de sessions** : croise les configs statiques et les journaux locaux (Antigravity `transcript.jsonl` et Codex `sessions/*.jsonl`) pour montrer quels projets utilisent chaque actif.
- **Notes personnelles locales** : enregistre automatiquement vos options et rappels dans `~/.skillhub/user-data.json`.
- **Interface en 9 langues (anglais par défaut)** : prend en charge English, Français, Deutsch, Español, Português, 日本語, 한국어, 简体中文 et 繁體中文 via le sélecteur de langue en haut à droite.

<details>
<summary>Voir la capture d'écran du détail d'un actif et des commandes</summary>

![Détail SkillHub](docs/screenshots/asset-detail.png)

</details>

---

## Installation et utilisation

Requiert **Node.js `>= 20.0.0`** (Node 22+ recommandé), ou le paquet bureau `.mcpb` pour Claude Desktop. Le dépôt inclut un exécutable précompilé sans dépendance (`bundle/skillhub-mcp.mjs`), utilisable directement après clonage sans `npm install`.

| Client | Pris en charge | Installation recommandée | Option script local |
| :--- | :---: | :--- | :--- |
| **Antigravity** | ✅ | `git clone` + `node adapters/install.mjs --target antigravity` | `--target antigravity` |
| **Claude Code (CLI & IDE)** | ✅ | `/plugin marketplace add superwallex/skillhub` → `/plugin install skillhub@superwallex-skillhub` | `--target claude` |
| **Codex (Desktop & CLI)** | ✅ | `codex plugin marketplace add superwallex/skillhub` → `codex plugin add skillhub@superwallex-skillhub` | `--target codex` |
| **Claude Desktop** | ✅ | Double-cliquer sur `rocky-skillhub-mcp.mcpb` depuis Releases | — |

> **Tout installer d'un coup (après clonage)** : lancez `node adapters/install.mjs --dry-run` pour prévisualiser les chemins, puis `node adapters/install.mjs --target all` (crée automatiquement des sauvegardes `.bak-skillhub`).

### 1. Codex (Desktop & CLI)

Installez depuis le marketplace GitHub :

```bash
codex plugin marketplace add superwallex/skillhub
codex plugin add skillhub@superwallex-skillhub
```

**Utilisation** :
- Dans Codex Desktop ou CLI, demandez :
  - *"Open SkillHub to show all installed skills and plugins"*
  - *"Check cross-client sync gaps across Antigravity, Codex, and Claude"*
  - *"Export a Markdown cheat sheet via SkillHub"*

---

### 2. Claude Code (CLI & IDE)

Dans une session Claude Code :

```text
/plugin marketplace add superwallex/skillhub
/plugin install skillhub@superwallex-skillhub
```

Ou depuis votre terminal :

```bash
claude plugin marketplace add superwallex/skillhub
claude plugin install skillhub@superwallex-skillhub
```

**Utilisation** :
- Exécutez `/plugin` ou `claude mcp list` pour vérifier que `skillhub` est activé.
- Demandez dans la conversation :
  - *"Open SkillHub dashboard"*
  - *"List skills that need structured cheat-sheet guides"*
  - *"Which skills and plugins are used in this project?"*

---

### 3. Claude Desktop

1. Téléchargez **`rocky-skillhub-mcp.mcpb`** depuis [GitHub Releases](https://github.com/superwallex/skillhub/releases).
2. **Double-cliquez** sur le fichier `.mcpb` pour l'installer directement dans Claude Desktop.

---

### 4. Antigravity

Clonez le dépôt et lancez l'installeur :

```bash
git clone https://github.com/superwallex/skillhub.git
cd skillhub
node adapters/install.mjs --target antigravity
```

**Utilisation** :
- Ouvrez **SkillHub** depuis la barre latérale globale, le menu `+` du panneau droit, ou demandez *"Open SkillHub"* dans le chat.
- Dans l'historique d'utilisation d'un projet, cliquez sur **Ouvrir la session** pour retrouver la conversation Antigravity correspondante.

---

## Confidentialité et sécurité

SkillHub fonctionne **100 % en local** et accède aux configurations existantes en **lecture seule** :

1. **Zéro télémétrie réseau** : aucun code source, prompt, journal de session ou inventaire ne quitte votre machine.
2. **Lecture par liste blanche** : lit uniquement les drapeaux d'activation de plugins et chemins projet dans `~/.gemini/config/config.json`, `~/.codex/config.toml` et `~/.claude/settings.json`, en ignorant `env`, `apiKey`, `token`, `secret`, `password` et `credentials`.
3. **Masquage des secrets** : le texte Markdown extrait passe par des filtres de masquage avant affichage ou mise en cache.
4. **Stockage isolé** : vos notes et résumés sont stockés uniquement dans `~/.skillhub/`.
5. **Ouverture de dossier contrôlée** : l'ouverture dans l'explorateur est strictement limitée aux chemins indexés.

Voir [SECURITY.fr.md](SECURITY.fr.md) pour plus de détails.

---

## Développement local

```bash
npm install
npm run lint
npm run build        # Compile ui/app.html et le bundle serveur autonome
npm run build:mcpb   # Génère dist/rocky-skillhub-mcp.mcpb
npm test             # Exécute les tests unitaires et d'intégration
```

## Documentation

- [Architecture technique](docs/ARCHITECTURE.fr.md)
- [Adaptateurs clients & installeur local](adapters/README.fr.md)
- [Guide de contribution](CONTRIBUTING.fr.md)
- [Politique de sécurité](SECURITY.fr.md)

## Licence

Publié sous licence [MIT License](LICENSE).
