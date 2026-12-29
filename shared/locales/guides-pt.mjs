/**
 * 21 built-in plugin & skill guides: Portuguese (pt)
 */
export const GUIDES_PT = {
  egm: {
    name: "Elephant-Goldfish Model (EGM)",
    summary:
      "Redija especificações com todo o contexto da conversa e acione subagentes revisores sem histórico para detectar lacunas lógicas e desvio entre código e documentação.",
    quickCmd: "Execute uma verificação de desvio EGM nos documentos do projeto atual",
    principleTitle: "Princípio central: Elefante vs. Peixe-dourado",
    principleSummary:
      "O Elefante (sessão principal) mantém contexto e decisões de negócio; revisores Peixe-dourado partem do zero para auditar design e código sem pontos cegos.",
    skillGroups: [
      {
        title: "1. Fluxo completo de design",
        items: [
          {
            title: "Brainstorm",
            code: "egm-brainstorm",
            cmd: "/egm:egm-brainstorm <descrição do recurso>",
            desc: "Alinha escopo e trade-offs, consolidando críticas independentes em concepts_brief.md.",
          },
          {
            title: "Rascunhar documento de design",
            code: "egm-draft",
            cmd: "/egm:egm-draft",
            desc: "Redige design_draft.md seção por seção com pontos de revisão.",
          },
          {
            title: "Revisão multiperspectiva",
            code: "egm-review",
            cmd: "/egm:egm-review docs/designs/xxx.md",
            desc: "Invoca revisores independentes em arquitetura, minimalismo, prontidão e estilo.",
          },
          {
            title: "Resolver apontamentos",
            code: "egm-resolve",
            cmd: "/egm:egm-resolve",
            desc: "Triagem de cada crítica para decidir o que ajustar ou aceitar antes de codificar.",
          },
        ],
      },
      {
        title: "2. Utilitários para bases existentes",
        items: [
          {
            title: "Relatório de desvio",
            code: "egm-drift-report",
            cmd: "Use o EGM para verificar desvio entre documentação e código neste repositório",
            desc: "Compara a documentação com a implementação atual para expor especificações obsoletas.",
          },
          {
            title: "Gerar READMEs de diretórios",
            code: "egm-bootstrap",
            cmd: "/egm:egm-bootstrap",
            desc: "Varre subdiretórios recursivamente e gera READMEs por módulo.",
          },
          {
            title: "Loop de revisão",
            code: "egm-review-loop",
            cmd: "/egm:egm-review-loop",
            desc: "Executa rodadas configuráveis de revisão sobre qualquer especificação ou política.",
          },
        ],
      },
    ],
    tips: [
      "Se comandos slash não dispararem direto na interface desktop, peça em linguagem natural: «Use EGM para verificar desvio em docs/».",
      "Inclua «classificar em P1/P2/P3, aprovar P3, máx. 2 rodadas» para evitar ciclos excessivos.",
      "Defina 'EGM artifact directory: .dev/docs' no AGENTS.md para compartilhar saídas entre clientes.",
    ],
  },
  "project-progress": {
    name: "Progresso de Projetos (project-progress)",
    summary:
      "Acompanha o status de pacotes de trabalho em repositórios locais, sincronizado com commits no Git main e tarefas em segundo plano.",
    quickCmd: "Abra o painel lateral de progresso de projetos",
    principleTitle: "Fluxo e sincronização",
    principleSummary:
      "Lê tabelas de marcos, concilia com o histórico da branch main e tarefas em segundo plano, e conecta sessões anteriores.",
    skillGroups: [
      {
        title: "Ações principais",
        items: [
          {
            title: "Abrir painel de progresso",
            code: "open_project_progress",
            cmd: "Abra o painel lateral de progresso de projetos",
            desc: "Navegue por pacotes e subitens organizados por etapa em todos os projetos.",
          },
          {
            title: "Conciliar merges pendentes",
            code: "reconcile",
            cmd: "Verifique quais pacotes revisados ainda aguardam merge na main",
            desc: "Destaca entregas aprovadas ainda não mescladas e divergências de status.",
          },
        ],
      },
    ],
    tips: [
      "Requer uma tabela Markdown de marcos no repo ou registro em ~/.agent-autoloop/devloop/projects.json.",
    ],
  },
  "quota-dashboard": {
    name: "Painel de Cotas e Uso (quota-dashboard)",
    summary:
      "Analisa consumo semanal e em janelas de 5h de tokens, divisão por modelo, taxa de cache e sessões mais custosas.",
    quickCmd: "Abra o painel global de cotas e uso",
    principleTitle: "Diagnóstico de custos e cache",
    principleSummary:
      "Agrega timestamps por etapa e taxas de leitura de cache para identificar loops pesados ou modelos superdimensionados.",
    skillGroups: [
      {
        title: "Ações principais",
        items: [
          {
            title: "Abrir painel de cotas",
            code: "open_quota_dashboard",
            cmd: "Abra o painel global de cotas e uso",
            desc: "Acompanhe tendências semanais, diárias e de 5h por projeto e modelo.",
          },
          {
            title: "Exportar relatório semanal",
            code: "export_quota_report",
            cmd: "Exporte o relatório semanal de consumo de cota de IA",
            desc: "Gera um resumo em Markdown para revisão semanal de orçamento.",
          },
        ],
      },
    ],
    tips: ["Revise o detalhamento por canal e direcione builds/testes rotineiros para modelos leves."],
  },
  "xiaoma-director": {
    name: "Storyboard e Direção de Vídeo (xiaoma-director)",
    summary:
      "Gera storyboards plano a plano com timecodes, movimentos de câmera e locução para 17 formatos de vídeo, exportando um painel HTML autônomo.",
    quickCmd: "Use xiaoma-director para planejar um storyboard de lançamento de 45s",
    principleTitle: "Pipeline de produção",
    principleSummary:
      "Identifica o formato de vídeo, escreve a lista de planos com ritmo, audita a cadência antes das imagens e exporta um HTML compartilhável.",
    skillGroups: [
      {
        title: "Prompts comuns",
        items: [
          {
            title: "Planejar storyboard",
            code: "storyboard",
            cmd: "Use xiaoma-director para criar um storyboard promocional de 45s",
            desc: "Suporta 17 formatos, incluindo comerciais, demos, tutoriais e motion graphics.",
          },
          {
            title: "Auditoria de ritmo e exportação HTML",
            code: "render-board",
            cmd: "Revise o ritmo do storyboard atual e exporte um painel HTML único",
            desc: "Gera quadros visuais e, com modelo de vídeo, clipes com QA de 7 critérios.",
          },
        ],
      },
    ],
    tips: [
      "Use ai-storyboard se precisar apenas de um prompt de grade 3×3.",
      "Salvo em ~/.agents/skills/ para funcionar em Antigravity, Codex e Claude.",
    ],
  },
  "social-writing": {
    name: "Redação Social (social-writing)",
    summary:
      "Transforma changelogs ou artigos em threads no X e posts envolventes com estrutura narrativa e filtro anti-clichês de IA.",
    quickCmd: "Use social-writing para transformar este changelog de lançamento em uma thread no X",
    principleTitle: "Narrativa e controle de qualidade",
    principleSummary:
      "Define um arco narrativo único antes de redigir, adapta o tom à rede e aplica revisão em 5 pontos.",
    skillGroups: [
      {
        title: "Prompts comuns",
        items: [
          {
            title: "Release notes para thread no X",
            code: "social-rewrite",
            cmd: "Use social-writing para reescrever nossas últimas notas de versão como uma thread envolvente no X",
            desc: "Reforça o gancho inicial e remove frases genéricas.",
          },
          {
            title: "Polir rascunho",
            code: "copy-review",
            cmd: "Revise este rascunho de anúncio e remova expressões artificiais de IA",
            desc: "Preserva detalhes concretos e valor real para o usuário.",
          },
        ],
      },
    ],
    tips: ["Voltado para anúncios externos e redes sociais, não para documentação interna de engenharia."],
  },
  "ui-ux-pro-max": {
    name: "Inteligência de Design UI/UX (ui-ux-pro-max)",
    summary:
      "Biblioteca local com 80 estilos visuais, 192 paletas e 120 diretrizes de UX para estabelecer sistemas de design antes de codificar.",
    quickCmd: "Use ui-ux-pro-max para definir a paleta e tokens de tipografia desta interface",
    principleTitle: "Referência local de design",
    principleSummary:
      "Consulta paletas, combinações tipográficas e regras de contraste por domínio de produto para evitar telas genéricas.",
    skillGroups: [
      {
        title: "Uso típico",
        items: [
          {
            title: "Definir design system",
            code: "--design-system",
            cmd: "Use ui-ux-pro-max para definir paleta, hierarquia tipográfica e espaçamentos",
            desc: "Gera tokens consistentes antes de escrever folhas de estilo.",
          },
          {
            title: "Auditoria de UX e contraste",
            code: "ux-audit",
            cmd: "Audite a interface atual seguindo as regras de contraste e clareza do ui-ux-pro-max",
            desc: "Verifica acessibilidade, alvos de toque e consistência visual.",
          },
        ],
      },
    ],
    tips: ["Mova para ~/.agents/skills/ para compartilhar entre Antigravity, Codex e Claude."],
  },
  "chrome-devtools": {
    name: "Suíte Chrome DevTools (chrome-devtools)",
    summary:
      "Inspeciona páginas em execução para diagnosticar cookies/autenticação, gargalos de LCP, vazamentos de memória e acessibilidade.",
    quickCmd: "Use cookie-debugging para inspecionar redirecionamentos de auth e cookies nesta página",
    principleTitle: "Diagnóstico em tempo de execução",
    principleSummary:
      "Conecta-se a uma sessão real do navegador para investigar loops 401/403, tempo de carregamento e heap.",
    skillGroups: [
      {
        title: "Skills incluídos",
        items: [
          {
            title: "Depuração de cookies e auth",
            code: "cookie-debugging",
            cmd: "Use cookie-debugging para rastrear redirecionamentos 401/403 e cabeçalhos Set-Cookie",
            desc: "Verifica SameSite, cookies Partitioned e estado de sessão.",
          },
          {
            title: "Otimizar LCP",
            code: "debug-optimize-lcp",
            cmd: "Use debug-optimize-lcp para identificar o que atrasa a renderização inicial",
            desc: "Analisa scripts bloqueantes e Largest Contentful Paint.",
          },
          {
            title: "Vazamento de memória",
            code: "memory-leak-debugging",
            cmd: "Use memory-leak-debugging para comparar snapshots de heap e achar objetos retidos",
            desc: "Detecta nós DOM órfãos e listeners acumulados.",
          },
          {
            title: "Auditoria de acessibilidade",
            code: "a11y-debugging",
            cmd: "Use a11y-debugging para revisar navegação por teclado e semântica ARIA",
            desc: "Audita landmarks semânticos, foco e contraste.",
          },
        ],
      },
    ],
    tips: ["Use o skill troubleshooting caso a conexão ou navegação no navegador falhe."],
  },
  "frontend-design": {
    name: "Guia de Design Frontend (frontend-design)",
    summary:
      "Oferece direção estética intencional, rigor tipográfico e restrições anti-template para interfaces web.",
    quickCmd: "Use frontend-design para refinar a tipografia e o layout desta página",
    principleTitle: "Filosofia de design",
    principleSummary:
      "Define tom visual, ritmo de espaçamento e hierarquia limpa antes de escrever componentes ou CSS.",
    skillGroups: [
      {
        title: "Uso",
        items: [
          {
            title: "Refatorar estética da página",
            code: "frontend-design",
            cmd: "Use frontend-design para redesenhar este painel com uma paleta desktop limpa",
            desc: "Ideal para landing pages, dashboards ou refinar protótipos iniciais.",
          },
        ],
      },
    ],
    tips: ["Combine com ui-ux-pro-max quando precisar de paletas estruturadas e checklists de UX."],
  },
  "agent-autoloop": {
    name: "Orquestrador Agent Autoloop (agent-autoloop)",
    summary:
      "Configura regras de automação em segundo plano, comandos de verificação, canais de aprovação e roteamento multiagente.",
    quickCmd: "Verifique ou adicione uma regra de automação agent-autoloop para este projeto",
    principleTitle: "Orquestração em segundo plano",
    principleSummary:
      "Centraliza gatilhos de evento, hooks de teste e canais de aprovação para fluxos autônomos.",
    skillGroups: [
      {
        title: "Prompts comuns",
        items: [
          {
            title: "Configurar regra do projeto",
            code: "agent-autoloop",
            cmd: "Use agent-autoloop para adicionar uma checagem agendada ou gatilho neste repositório",
            desc: "Configura gatilhos, manuais, canais de aprovação e executor.",
          },
        ],
      },
    ],
    tips: ["Configurado nos três clientes e lê definições de projetos em projects.json."],
  },
  "dev-loop-handoff": {
    name: "Repasse de Dev em Segundo Plano (dev-loop-handoff)",
    summary:
      "Envia especificações e critérios de aceitação fechados para executores em segundo plano codificarem, testarem e revisarem.",
    quickCmd: "Envie a especificação acordada para o dev-loop em segundo plano implementar e revisar",
    principleTitle: "Execução assíncrona",
    principleSummary:
      "Empacota requisitos alinhados em uma branch isolada com codificação, testes e revisão automatizados.",
    skillGroups: [
      {
        title: "Prompts comuns",
        items: [
          {
            title: "Despachar build e revisão",
            code: "dev-loop-handoff",
            cmd: "Envie este recurso para o dev-loop: implementar com Codex, revisar com Claude",
            desc: "Define papéis de implementação e revisão com verificação automática.",
          },
        ],
      },
    ],
    tips: ["Confirme os critérios de aceitação e comandos de teste antes do repasse."],
  },
  "doc-review-handoff": {
    name: "Revisão Assíncrona de Docs (doc-review-handoff)",
    summary:
      "Submete documentos de design ou ADRs versionados para revisão independente em segundo plano por Claude, Codex ou Antigravity.",
    quickCmd: "Envie este documento de design para revisão assíncrona do Codex",
    principleTitle: "Pipeline de revisão assíncrona",
    principleSummary:
      "Aciona um revisor independente em segundo plano e salva notas estruturadas de volta no repositório.",
    skillGroups: [
      {
        title: "Prompts comuns",
        items: [
          {
            title: "Solicitar revisão em segundo plano",
            code: "doc-review-handoff",
            cmd: "Solicite uma revisão assíncrona do Codex para docs/designs/xxx.md",
            desc: "Grava os achados no diretório de artefatos configurado do repositório.",
          },
        ],
      },
    ],
    tips: ["Use dev-loop-handoff para código e doc-review-handoff para revisão de documentos."],
  },
  "deep-research": {
    name: "Pesquisa Profunda Multiângulo (deep-research)",
    summary:
      "Divide temas complexos em investigações paralelas com subagentes, cruza evidências e sintetiza comparativos estruturados.",
    quickCmd: "Use deep-research para comparar os trade-offs destas opções técnicas",
    principleTitle: "Síntese paralela",
    principleSummary:
      "Distribui buscas por ângulos independentes e concilia contradições em um relatório fundamentado.",
    skillGroups: [
      {
        title: "Prompts comuns",
        items: [
          {
            title: "Estudo comparativo técnico",
            code: "deep-research",
            cmd: "Use deep-research para comparar custo e riscos destas 3 abordagens",
            desc: "Ideal para escolha de arquitetura, pesquisas de mercado e auditorias.",
          },
        ],
      },
    ],
    tips: ["Dispense deep-research para consultas simples de um único fato."],
  },
  "product-demo-video": {
    name: "Editor de Vídeo Demo (product-demo-video)",
    summary:
      "Planeja, edita e entrega vídeos de lançamento ou gravações de tela com abertura animada, capítulos, locução e trilha sonora.",
    quickCmd: "Use product-demo-video para montar uma demo de lançamento com estas gravações",
    principleTitle: "Pipeline de entrega",
    principleSummary:
      "Organiza gravações em introdução, marcadores de capítulo, narração, trilha e encerramento com marca.",
    skillGroups: [
      {
        title: "Prompts comuns",
        items: [
          {
            title: "Montar vídeo demo",
            code: "product-demo-video",
            cmd: "Use product-demo-video para editar estas capturas de tela em uma demo narrada",
            desc: "Atende tanto novos vídeos de lançamento quanto ajustes em cortes existentes.",
          },
        ],
      },
    ],
    tips: ["Prepare pontos-chave concisos e gravações de tela limpas com antecedência."],
  },
  "video-shotcraft": {
    name: "Vídeo Promocional Cinematográfico (video-shotcraft)",
    summary:
      "Cria vídeos promocionais com fichas de plano, capturas reais de interface, câmera 2.5D e cortes sincronizados à batida.",
    quickCmd: "Use video-shotcraft para transformar este app web em um vídeo promo de 30s",
    principleTitle: "Animação orientada a receitas",
    principleSummary:
      "Captura telas reais em alta resolução e anima movimentos 2.5D sincronizados à música via Remotion.",
    skillGroups: [
      {
        title: "Prompts comuns",
        items: [
          {
            title: "Página web para vídeo promo",
            code: "video-shotcraft",
            cmd: "Use video-shotcraft para criar um vídeo de 30s mostrando este frontend",
            desc: "Reaproveita modelos validados como Ink Press e fichas de plano avulsas.",
          },
        ],
      },
    ],
    tips: ["Inicie o servidor local antes para garantir capturas em alta definição."],
  },
  "modern-web-guidance": {
    name: "Guia de Padrões Web Modernos (modern-web-guidance)",
    summary:
      "Consulta boas práticas atuais de navegador para diálogos, popovers, formulários, CSS, acessibilidade e Core Web Vitals.",
    quickCmd: "Verifique modern-web-guidance antes de construir este popover ou botão de copiar",
    principleTitle: "Consulta a padrões vivos",
    principleSummary:
      "Pesquisa APIs nativas com suporte Baseline e fallbacks antes de escrever CSS ou JS obsoletos.",
    skillGroups: [
      {
        title: "Uso típico",
        items: [
          {
            title: "Consultar padrão Web nativo",
            code: "modern-web-guidance",
            cmd: "Consulte modern-web-guidance para menus suspensos acessíveis e botões de cópia",
            desc: "Cobre diálogos, formulários, autofill, anchor positioning, segurança e CWV.",
          },
        ],
      },
    ],
    tips: ["Não invoque para SQL de backend, ferramentas CLI ou tarefas de infraestrutura."],
  },
  "design-taste-frontend": {
    name: "Design Frontend Sem Clichês (design-taste-frontend)",
    summary:
      "Cria sites corporativos, SaaS e de produto refinados com sobriedade visual, UI real e validação final em navegador.",
    quickCmd: "Use design-taste-frontend para refinar esta landing page de produto",
    principleTitle: "Contenção visual",
    principleSummary:
      "Mantém um sistema visual coeso, ritmo equilibrado, imagens reais e elimina excesso de cartões genéricos.",
    skillGroups: [
      {
        title: "Prompts comuns",
        items: [
          {
            title: "Redesenhar landing page",
            code: "design-taste-frontend",
            cmd: "Use design-taste-frontend para aprimorar o layout e o texto desta landing page",
            desc: "Compatível com React, Next.js, Vue, Svelte, Astro ou HTML estático.",
          },
        ],
      },
    ],
    tips: ["Combine com ui-ux-pro-max ao projetar painéis administrativos densos."],
  },
  "ui-ux-designer": {
    name: "Wireframes e Sistemas UI/UX (ui-ux-designer)",
    summary:
      "Planeja arquitetura de informação, wireframes, critérios de acessibilidade e sistemas de componentes reutilizáveis.",
    quickCmd: "Use ui-ux-designer para estruturar o layout e o fluxo desta nova página",
    principleTitle: "Processo de design",
    principleSummary:
      "Mapeia jornadas principais, estados vazios/erro e breakpoints antes da etapa visual.",
    skillGroups: [
      {
        title: "Prompts comuns",
        items: [
          {
            title: "Plano de wireframe e hierarquia",
            code: "ui-ux-designer",
            cmd: "Use ui-ux-designer para delinear wireframes e estados de interação deste painel",
            desc: "Abrange clareza de navegação, acessibilidade e responsividade.",
          },
        ],
      },
    ],
    tips: ["Armazenado em ~/.agents/skills/ e compartilhado entre os três clientes."],
  },
  "aceternity-ui": {
    name: "Componentes Aceternity UI (aceternity-ui)",
    summary:
      "Guia para integrar mais de 100 blocos animados de React/Next.js e Tailwind, incluindo hero parallax e cartões interativos.",
    quickCmd: "Use aceternity-ui para adicionar um destaque hero interativo e limpo",
    principleTitle: "Integração de componentes",
    principleSummary:
      "Ajuda a conectar componentes animados, resolver problemas com Tailwind v4 / shadcn CLI e manter fluidez.",
    skillGroups: [
      {
        title: "Prompts comuns",
        items: [
          {
            title: "Integrar seção animada",
            code: "aceternity-ui",
            cmd: "Use aceternity-ui para criar uma seção interativa de destaque de recursos",
            desc: "Ideal para páginas de marketing e vitrines de produto.",
          },
        ],
      },
    ],
    tips: ["Mantenha dashboards operacionais calmos e evite empilhar efeitos pesados em tela cheia."],
  },
  "3d-web-experience": {
    name: "Experiência Web 3D (3d-web-experience)",
    summary:
      "Constrói e audita cenas 3D em Three.js, React Three Fiber ou Spline: orçamento de assets, câmera, fallbacks e FPS.",
    quickCmd: "Use 3d-web-experience para auditar velocidade de carregamento e fallbacks desta cena 3D",
    principleTitle: "Engenharia de cenas 3D",
    principleSummary:
      "Audita compressão de malhas, tamanho de texturas, limites de órbita, fallback para dispositivos simples e limpeza de GPU.",
    skillGroups: [
      {
        title: "Prompts comuns",
        items: [
          {
            title: "Auditar cena Web 3D",
            code: "3d-web-experience",
            cmd: "Use 3d-web-experience para otimizar o carregamento de modelos e o comportamento de fallback",
            desc: "Garante taxa de quadros estável e degradação graciosa em dispositivos modestos.",
          },
        ],
      },
    ],
    tips: ["Sempre verifique imagem de fallback e descarte de geometrias/texturas ao desmontar."],
  },
  gcalendar: {
    name: "Google Agenda (gcalendar)",
    summary:
      "Lê, cria, atualiza e verifica conflitos em eventos do Google Calendar, blocos de foco e fusos horários.",
    quickCmd: "Verifique minha agenda do Google Calendar para hoje e amanhã",
    principleTitle: "Integração de calendário",
    principleSummary:
      "Consulta calendários autorizados para eventos, horários livres, confirmações RSVP e importações ICS.",
    skillGroups: [
      {
        title: "Prompts comuns",
        items: [
          {
            title: "Encontrar horários livres",
            code: "gcalendar",
            cmd: "Encontre um horário livre de 1 hora amanhã à tarde no meu Google Calendar",
            desc: "Verifica conflitos entre participantes e fusos automaticamente.",
          },
        ],
      },
    ],
    tips: ["Use Gmail ou ferramentas de chat para e-mails e mensagens."],
  },
  gmail: {
    name: "Assistente do Gmail (gmail)",
    summary:
      "Pesquisa na caixa de entrada, resume conversas longas, gerencia marcadores, cria rascunhos de resposta e baixa anexos.",
    quickCmd: "Pesquise no meu Gmail e-mails de trabalho não lidos da última semana",
    principleTitle: "Fluxo de e-mail",
    principleSummary:
      "Busca e lê threads, prepara rascunhos para revisão humana e extrai anexos.",
    skillGroups: [
      {
        title: "Prompts comuns",
        items: [
          {
            title: "Resumir e redigir rascunho",
            code: "gmail",
            cmd: "Resuma os e-mails importantes recebidos hoje e crie um rascunho de confirmação",
            desc: "Salva primeiro como rascunho para revisão antes do envio.",
          },
        ],
      },
    ],
    tips: ["Salve respostas externas como rascunho para revisão antes de enviar."],
  },
};
