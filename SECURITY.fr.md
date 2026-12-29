# Politique de sécurité

> [English](SECURITY.md) | Français | [Deutsch](SECURITY.de.md) | [Español](SECURITY.es.md) | [Português](SECURITY.pt.md) | [日本語](SECURITY.ja.md) | [한국어](SECURITY.ko.md) | [简体中文](SECURITY.zh-CN.md) | [繁體中文](SECURITY.zh-TW.md)

## Principes de traitement des données

**SkillHub** est un outil compagnon de bureau fonctionnant à 100 % en local :

1. **Analyse entièrement locale** : les manifestes de plugins, fichiers de skills et journaux de session sont lus et indexés uniquement sur votre machine. **Aucun code source, historique de conversation, jeton ou note personnelle n'est jamais transmis à un serveur externe.**
2. **Isolation des données sensibles** : lors de l'analyse des fichiers de configuration clients (comme `config.toml` et `settings.json`), SkillHub utilise une liste blanche pour n'extraire que les identifiants de plugins/skills et les chemins d'espace de travail, sans jamais lire, afficher ni mettre en cache les clés API, variables d'environnement secrètes ou identifiants.
3. **Périmètre en lecture seule** : tous les répertoires des assistants sont scannés en lecture seule. Vos notes personnelles et caches de résumés sont enregistrés exclusivement dans le répertoire local isolé de SkillHub (`~/.skillhub/`).

## Signaler une vulnérabilité

Si vous découvrez un risque de sécurité potentiel ou une fuite possible d'informations sensibles, ne l'ouvrez pas dans une Issue publique. Signalez-le en privé via les GitHub Security Advisories du dépôt afin que les mainteneurs puissent l'examiner rapidement.
