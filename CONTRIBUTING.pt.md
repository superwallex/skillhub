# Contribuir

> [English](CONTRIBUTING.md) | [Français](CONTRIBUTING.fr.md) | [Deutsch](CONTRIBUTING.de.md) | [Español](CONTRIBUTING.es.md) | Português | [日本語](CONTRIBUTING.ja.md) | [한국어](CONTRIBUTING.ko.md) | [简体中文](CONTRIBUTING.zh-CN.md) | [繁體中文](CONTRIBUTING.zh-TW.md)

Obrigado pelo interesse no **SkillHub**! Issues, novos adaptadores de diretórios de clientes e melhorias de usabilidade são muito bem-vindos.

## Princípios de Desenvolvimento

1. **Manter o núcleo desacoplado dos adaptadores**: coloque varredura, parsing e cache multicliente em `shared/` e `ui/`; mantenha particularidades de cada host (como entradas na barra lateral ou salto de sessão) apenas em `server/` ou `adapters/`.
2. **Somente leitura estrita nas configurações existentes**: o SkillHub é um painel somente leitura de consulta e inventário. Nunca altere arquivos de habilitação ou instalação do Antigravity, Codex ou Claude pelo dashboard.
3. **Texto claro e interface contida**: entregue instruções práticas e prompts úteis aos usuários, evitando jargão interno de protocolos.

## Fluxo de Pull Request

1. Faça um fork do repositório e crie uma branch a partir da `main` (ex.: `feat/codex-session-parser`).
2. Garanta que checagem de tipos, build e testes passem localmente (`npm run lint && npm run build && npm test`).
3. Descreva o objetivo, o escopo alterado e os resultados da verificação no template de Pull Request.
