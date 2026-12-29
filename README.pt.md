# SkillHub

> [English](README.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | Português | [日本語](README.ja.md) | [한국어](README.ko.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md)

Um painel local e unificado de **inventário e guias rápidos de skills e plugins** para **Antigravity, Codex e Claude (Desktop e CLI)**.

Quando você instala dezenas de plugins e skills em vários assistentes de código com IA, fica fácil esquecer o que cada um faz, qual prompt o aciona e qual projeto o utiliza. O **SkillHub** indexa os três clientes em uma única interface local e transforma arquivos `SKILL.md` e `plugin.json` espalhados em um painel pesquisável com prompts copiáveis e alertas de lacunas entre clientes.

![Visão geral do SkillHub](docs/screenshots/dashboard-overview.png)

---

## Recursos

- **Varredura unificada dos três clientes**: indexa Antigravity (`~/.gemini/`), skills compartilhados (`~/.agents/skills/`), Codex (`~/.codex/`), Claude (`~/.claude/`) e configurações de projeto `.agents/skills/`, `AGENTS.md` e `CLAUDE.md`.
- **Guias estruturados e prompts copiáveis**: organiza cada plugin ou skill em cartões limpos com subcomandos agrupados, prompts com cópia em um clique e dicas práticas.
- **Matriz de sincronização multicliente**: mostra se cada recurso está ativo no Antigravity, Codex e Claude, com comandos prontos para corrigir lacunas.
- **Uso por projeto e histórico de sessões**: correlaciona configurações estáticas e logs locais (Antigravity `transcript.jsonl` e Codex `sessions/*.jsonl`) para exibir quais projetos usam cada item.
- **Notas pessoais locais**: salva automaticamente suas flags, restrições e lembretes em `~/.skillhub/user-data.json`.
- **Interface em 9 idiomas (inglês por padrão)**: suporta English, Français, Deutsch, Español, Português, 日本語, 한국어, 简体中文 e 繁體中文 pelo seletor no topo.

<details>
<summary>Ver captura da tela de detalhes e guia rápido de comandos</summary>

![Detalhes do ativo SkillHub](docs/screenshots/asset-detail.png)

</details>

---

## Instalação e uso

Requer **Node.js `>= 20.0.0`** (recomendado Node 22+) ou o pacote desktop `.mcpb` para o Claude Desktop. O repositório já traz um runtime pré-compilado sem dependências (`bundle/skillhub-mcp.mjs`), pronto após clonar sem precisar rodar `npm install`.

| Cliente | Suportado | Instalação recomendada | Script local |
| :--- | :---: | :--- | :--- |
| **Antigravity** | ✅ | `git clone` + `node adapters/install.mjs --target antigravity` | `--target antigravity` |
| **Claude Code (CLI e IDE)** | ✅ | `/plugin marketplace add superwallex/skillhub` → `/plugin install skillhub@superwallex-skillhub` | `--target claude` |
| **Codex (Desktop e CLI)** | ✅ | `codex plugin marketplace add superwallex/skillhub` → `codex plugin add skillhub@superwallex-skillhub` | `--target codex` |
| **Claude Desktop** | ✅ | Duplo clique em `rocky-skillhub-mcp.mcpb` em Releases | — |

> **Instalar nos três clientes de uma vez (após clonar)**: rode `node adapters/install.mjs --dry-run` para conferir os caminhos e depois `node adapters/install.mjs --target all` (cria backups `.bak-skillhub` automaticamente).

### 1. Codex (Desktop e CLI)

Instale pelo marketplace de plugins no GitHub:

```bash
codex plugin marketplace add superwallex/skillhub
codex plugin add skillhub@superwallex-skillhub
```

**Uso**:
- No Codex Desktop ou CLI, peça:
  - *"Open SkillHub to show all installed skills and plugins"*
  - *"Check cross-client sync gaps across Antigravity, Codex, and Claude"*
  - *"Export a Markdown cheat sheet via SkillHub"*

---

### 2. Claude Code (CLI e IDE)

Dentro de uma sessão do Claude Code:

```text
/plugin marketplace add superwallex/skillhub
/plugin install skillhub@superwallex-skillhub
```

Ou pelo terminal:

```bash
claude plugin marketplace add superwallex/skillhub
claude plugin install skillhub@superwallex-skillhub
```

**Uso**:
- Execute `/plugin` ou `claude mcp list` para confirmar que `skillhub` está ativo.
- Pergunte no chat:
  - *"Open SkillHub dashboard"*
  - *"List skills that need structured cheat-sheet guides"*
  - *"Which skills and plugins are used in this project?"*

---

### 3. Claude Desktop

1. Baixe **`rocky-skillhub-mcp.mcpb`** em [GitHub Releases](https://github.com/superwallex/skillhub/releases).
2. **Dê um duplo clique** no arquivo `.mcpb` para instalar diretamente no Claude Desktop.

---

### 4. Antigravity

Clone o repositório e execute o instalador:

```bash
git clone https://github.com/superwallex/skillhub.git
cd skillhub
node adapters/install.mjs --target antigravity
```

**Uso**:
- Abra o **SkillHub** pela barra lateral global, pelo menu `+` do painel direito ou pedindo *"Open SkillHub"* no chat.
- Em qualquer registro de uso por projeto, clique em **Abrir sessão** para localizar a conversa correspondente no Antigravity.

---

## Privacidade e segurança

O SkillHub roda **100% localmente** e trata as configurações existentes em modo **somente leitura**:

1. **Zero telemetria de rede**: nenhum código-fonte, prompt, log de sessão ou lista de ativos sai da sua máquina.
2. **Leitura por lista de permissão**: lê apenas sinalizadores de plugins e caminhos de projeto em `~/.gemini/config/config.json`, `~/.codex/config.toml` e `~/.claude/settings.json`, ignorando `env`, `apiKey`, `token`, `secret`, `password` e `credentials`.
3. **Ocultação de segredos**: o texto Markdown extraído passa por filtros de redação antes de ser exibido ou armazenado em cache.
4. **Armazenamento isolado**: notas pessoais e resumos ficam salvos exclusivamente em `~/.skillhub/`.
5. **Abertura controlada de pastas**: abrir pastas locais é restrito aos caminhos indexados.

Consulte [SECURITY.pt.md](SECURITY.pt.md) para detalhes.

---

## Desenvolvimento local

```bash
npm install
npm run lint
npm run build        # Gera ui/app.html e o bundle independente do servidor
npm run build:mcpb   # Gera dist/rocky-skillhub-mcp.mcpb
npm test             # Executa testes unitários e de integração
```

## Documentação

- [Arquitetura Técnica](docs/ARCHITECTURE.pt.md)
- [Adaptadores de Clientes e Instalador Local](adapters/README.pt.md)
- [Guia de Contribuição](CONTRIBUTING.pt.md)
- [Política de Segurança](SECURITY.pt.md)

## Licença

Distribuído sob a [MIT License](LICENSE).
