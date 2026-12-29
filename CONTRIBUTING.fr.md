# Contribuer

> [English](CONTRIBUTING.md) | Français | [Deutsch](CONTRIBUTING.de.md) | [Español](CONTRIBUTING.es.md) | [Português](CONTRIBUTING.pt.md) | [日本語](CONTRIBUTING.ja.md) | [한국어](CONTRIBUTING.ko.md) | [简体中文](CONTRIBUTING.zh-CN.md) | [繁體中文](CONTRIBUTING.zh-TW.md)

Merci de votre intérêt pour **SkillHub** ! Les Issues, nouveaux adaptateurs de répertoires clients et améliorations UX sont les bienvenus.

## Principes de développement

1. **Garder le cœur découplé des clients** : placez le scan, le parsing et la mise en cache multi-clients dans `shared/` et `ui/` ; limitez les spécificités hôtes (entrées de barre latérale, saut de session) à `server/` ou `adapters/`.
2. **Lecture seule stricte sur les configurations existantes** : SkillHub est un tableau d'inventaire et d'aide-mémoire en lecture seule. Ne modifiez jamais les fichiers d'activation ou d'installation d'Antigravity, Codex ou Claude depuis le tableau de bord.
3. **Clarté des textes et sobriété visuelle** : privilégiez un langage direct et des prompts utiles plutôt que du jargon technique interne.

## Processus de contribution

1. Forkez le dépôt et créez une branche depuis `main` (ex. `feat/codex-session-parser`).
2. Vérifiez que le typage, la compilation et les tests passent localement (`npm run lint && npm run build && npm test`).
3. Décrivez l'objectif, le périmètre et les résultats de vérification dans votre Pull Request.
