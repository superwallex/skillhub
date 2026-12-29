# Política de Segurança

> [English](SECURITY.md) | [Français](SECURITY.fr.md) | [Deutsch](SECURITY.de.md) | [Español](SECURITY.es.md) | Português | [日本語](SECURITY.ja.md) | [한국어](SECURITY.ko.md) | [简体中文](SECURITY.zh-CN.md) | [繁體中文](SECURITY.zh-TW.md)

## Princípios de Tratamento de Dados

O **SkillHub** é uma ferramenta desktop que funciona 100% localmente:

1. **Varredura totalmente local**: manifestos de plugins, arquivos de skills e registros de sessão são lidos e indexados apenas na sua máquina. **Nenhum código-fonte, histórico de conversas, token ou nota pessoal é enviado a servidores externos.**
2. **Isolamento de dados sensíveis**: ao ler arquivos de configuração dos clientes (como `config.toml` e `settings.json`), o SkillHub utiliza uma lista de permissão para extrair somente identificadores de plugins/skills e caminhos de workspace, sem jamais processar, exibir ou armazenar chaves de API, segredos de ambiente ou credenciais.
3. **Fronteira somente leitura**: todos os diretórios dos assistentes são lidos apenas em modo somente leitura. Notas pessoais e caches de resumos são gravados exclusivamente no armazenamento local isolado do SkillHub (`~/.skillhub/`).

## Relatar uma Vulnerabilidade

Se identificar um possível risco de segurança ou vazamento de dados sensíveis, não o divulgue em uma Issue pública. Reporte de forma privada pelo canal GitHub Security Advisories do repositório.
