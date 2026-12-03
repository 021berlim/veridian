import type {
  ProjectScreens,
  ScreenSource,
  DeviceKind,
} from "@/components/projects/case/stage/types"

export type { ScreenSource }

export type ProjectCategory = "software" | "suporte" | "seguranca" | "ia"

export type ProjectGridSpan = "wide" | "tall" | "large" | "standard"

export interface EditorialStat {
  value: string
  label: string
  description?: string
}

export interface EditorialSection {
  title: string
  kicker?: string
  paragraphs: string[]
  quote?: string
  figure?: ScreenSource
}

export interface EditorialData {
  summary: string[]
  stats?: EditorialStat[]
  sections: EditorialSection[]
}

export interface Project {
  slug: string
  name: string
  category: ProjectCategory
  tagline: string
  context: string
  challenge: string
  solution: string
  result?: string
  stack: string[]
  screens: ProjectScreens
  media?: ScreenSource[]
  editorial?: EditorialData
  defaultDevice?: DeviceKind
  gridSpan?: ProjectGridSpan
  year?: string
}

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  software: "Software",
  suporte: "Suporte",
  seguranca: "Segurança",
  ia: "IA",
}

export const CATEGORY_SERVICE_MAP: Record<ProjectCategory, string> = {
  software: "Desenvolvimento de Software sob medida",
  suporte: "Suporte e Manutenção de TI",
  seguranca: "Cibersegurança",
  ia: "Automação e Inteligência Artificial",
}

export function getProjectMedia(project: Project): ScreenSource[] {
  if (project.media && project.media.length > 0) {
    return project.media
  }
  const items: ScreenSource[] = []
  if (project.screens?.laptop) items.push(project.screens.laptop)
  if (project.screens?.phone) items.push(project.screens.phone)
  return items
}

export const projects: readonly Project[] = [
  {
    slug: "fernanda-talavera",
    name: "Fernanda Talavera",
    category: "software",
    tagline:
      "Plataforma digital e vitrine imobiliária de alto padrão com foco em conversão consultiva.",
    context:
      "Posicionamento digital sob medida para a corretora de imóveis de alto padrão Fernanda Talavera, unindo estética arquitetural editorial, carregamento instantâneo e captura qualificada de compradores.",
    challenge:
      "Criar uma presença digital que fugisse dos portais imobiliários genéricos e poluídos, destacando a curadoria de empreendimentos com a mesma sofisticação do atendimento presencial.",
    solution:
      "Desenvolvimento de landing page e vitrine responsiva em Next.js com direção de arte minimalista, galeria otimizada em formatos de nova geração e integração direta para agendamento consultivo.",
    result:
      "Experiência fluida em desktop e mobile com alta retenção visual, carregamento sub-segundo e elevação imediata na percepção de autoridade da marca.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    defaultDevice: "laptop",
    gridSpan: "large",
    year: "2026",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/fernanda-talavera/section-01.webp",
      },
      phone: {
        type: "image",
        src: "/projects/fernanda-talavera/mobile-hero.webp",
      },
    },
    media: [
      {
        type: "image",
        src: "/projects/fernanda-talavera/section-01.webp",
        title: "01 · Hero Editorial — Talavera",
      },
      {
        type: "video",
        src: "/projects/fernanda-talavera/walkthrough.webm",
        poster: "/projects/fernanda-talavera/section-01.webp",
        title: "Navegação Completa da Landing Page (Vídeo)",
      },
      {
        type: "image",
        src: "/projects/fernanda-talavera/section-02.webp",
        title: "02 · Arquitetura Inteligente",
      },
      {
        type: "image",
        src: "/projects/fernanda-talavera/section-03.webp",
        title: "03 · Empreendimentos Direcional",
      },
      {
        type: "image",
        src: "/projects/fernanda-talavera/section-04.webp",
        title: "04 · Luz Natural & Conforto",
      },
      {
        type: "image",
        src: "/projects/fernanda-talavera/section-05.webp",
        title: "05 · Curadoria e Diferenciais",
      },
      {
        type: "image",
        src: "/projects/fernanda-talavera/section-06.webp",
        title: "06 · Empreendimentos em Destaque",
      },
      {
        type: "image",
        src: "/projects/fernanda-talavera/section-07.webp",
        title: "07 · Consultoria Personalizada",
      },
      {
        type: "image",
        src: "/projects/fernanda-talavera/section-08.webp",
        title: "08 · Simulação e Atendimento",
      },
      {
        type: "image",
        src: "/projects/fernanda-talavera/section-09.webp",
        title: "09 · Rodapé e Contato Direto",
      },
      {
        type: "image",
        src: "/projects/fernanda-talavera/mobile-hero.webp",
        title: "Versão Mobile — Primeira Dobra",
      },
    ],
    editorial: {
      summary: [
        "No mercado imobiliário de alto padrão, portais genéricos cheios de anúncios concorrentes diluem a autoridade do corretor e transformam uma compra consultiva em disputa de preço. Este projeto nasceu para criar uma vitrine proprietária para a corretora Fernanda Talavera, conduzindo visitantes vindos do Instagram e de indicações diretamente para o atendimento consultivo, sem ruído visual.",
        "Toda a experiência foi desenhada para carregar abaixo de 0,6 segundo mesmo em conexões móveis, garantindo navegação fluida tanto em desktop quanto em smartphones — onde chega a maior parte dos leads qualificados. O ganho prático está na retenção do visitante nos empreendimentos selecionados e no encurtamento do caminho até o primeiro contato.",
      ],
      sections: [
        {
          title: "Curadoria digital no lugar de portais sobrecarregados",
          paragraphs: [
            "Em vez de listar imóveis em grades poluídas de filtros, estruturamos uma vitrine editorial limpa que apresenta cada empreendimento com contexto, diferenciais construtivos e leitura confortável. Isso elimina a dispersão do comprador e reforça a percepção de critério antes mesmo da primeira conversa.",
          ],
          figure: {
            type: "image",
            src: "/projects/fernanda-talavera/section-03.webp",
            title: "Vitrine de Empreendimentos em Desktop",
          },
        },
        {
          title: "Jornada mobile orientada à conversão consultiva",
          paragraphs: [
            "Como o tráfego principal chega pelo celular, cada dobra foi calibrada para tela vertical — permitindo explorar plantas, diferenciais e iniciar o contato direto sem formulários longos ou barreiras de navegação.",
          ],
          figure: {
            type: "image",
            src: "/projects/fernanda-talavera/mobile-hero.webp",
            title: "Visualização Mobile Calibrada",
          },
        },
      ],
    },
  },
  {
    slug: "chave-crm",
    name: "C.H.A.V.E.",
    category: "software",
    tagline:
      "Central Híbrida de Atendimento, Vendas e Estratégia — CRM desktop nativo com WhatsApp integrado, IA multi-provedor e base RAG.",
    context:
      "Operações comerciais imobiliárias de alto volume enfrentam fragmentação entre conversas no WhatsApp, planilhas de leads, tabelas de empreendimentos e follow-ups manuais. O C.H.A.V.E. foi projetado como uma estação desktop completa, rápida e local-first para unificar toda a jornada de atendimento e fechamento.",
    challenge:
      "Integrar mensageria em tempo real (WhatsApp), transcrição de áudios, leitura OCR de fichas/prints, qualificação assistida por inteligência artificial e consulta instantânea a centenas de plantas e tabelas sem depender de nuvens lentas ou assinaturas engessadas.",
    solution:
      "Arquitetura desktop nativa em Electron, React 19, TypeScript e SQLite local, combinando integração direta ao WhatsApp (Baileys), funil Kanban em 6 estágios, hub visual de empreendimentos com cálculo de distância, cofre de conhecimento RAG com 1.500+ arquivos e motor de rodízio automático entre provedores de IA (Gemini, Groq, OpenRouter, Mistral e outros).",
    result:
      "Atendimento centralizado com resposta assistida por IA, rastreabilidade completa do funil comercial, consulta imediata de empreendimentos e operação contínua com armazenamento local seguro.",
    stack: [
      "Electron",
      "React 19",
      "TypeScript",
      "SQLite",
      "Tailwind CSS",
      "Gemini / LLMs",
      "WhatsApp (Baileys)",
    ],
    defaultDevice: "laptop",
    gridSpan: "wide",
    year: "2026",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/chave/02-imoveis.webp",
      },
    },
    media: [
      {
        type: "image",
        src: "/projects/chave/02-imoveis.webp",
        title: "01 · Hub de Empreendimentos com Busca e Filtros",
      },
      {
        type: "video",
        src: "/projects/chave/walkthrough.webm",
        poster: "/projects/chave/02-imoveis.webp",
        title: "Navegação Completa do C.H.A.V.E. (Vídeo)",
      },
      {
        type: "image",
        src: "/projects/chave/01-funil.webp",
        title: "02 · Funil Kanban de Atendimento e Vendas",
      },
      {
        type: "image",
        src: "/projects/chave/04-conversas.webp",
        title: "03 · Central de Conversas WhatsApp + Ficha CRM",
      },
      {
        type: "image",
        src: "/projects/chave/06-conhecimento.webp",
        title: "04 · Base de Conhecimento RAG (1.584 itens)",
      },
      {
        type: "image",
        src: "/projects/chave/07-configuracoes-ia.webp",
        title: "05 · Rodízio Multi-Provedor de IA e OCR Local",
      },
      {
        type: "image",
        src: "/projects/chave/05-agenda.webp",
        title: "06 · Agenda Integrada de Visitas e Retornos",
      },
    ],
    editorial: {
      summary: [
        "Equipes comerciais que vendem pelo WhatsApp costumam perder negócios por um motivo simples: conversas espalhadas no celular, leads esquecidos em planilhas, tabelas de preço desatualizadas e demora para responder perguntas técnicas. O C.H.A.V.E. (Central Híbrida de Atendimento, Vendas e Estratégia) foi desenvolvido pela Zuse Labs para resolver essa fragmentação, concentrando atendimento, funil comercial, catálogo de empreendimentos, agenda e inteligência artificial em um único aplicativo desktop.",
        "Por operar em arquitetura local-first com armazenamento na própria máquina, a equipe não sofre com lentidão de sistemas em nuvem nem com perda de histórico. Hoje a base reúne 18 empreendimentos estruturados e mais de 1.584 arquivos indexados — entre plantas, tabelas, memoriais e regras de financiamento — consultados em segundos tanto pelo corretor quanto pela assistente de IA.",
      ],
      sections: [
        {
          title: "Catálogo visual para responder o cliente na hora",
          paragraphs: [
            "Em vez de procurar PDFs em pastas ou grupos de WhatsApp enquanto o cliente espera, o módulo de Imóveis centraliza todos os empreendimentos com busca por bairro, cálculo de distância, faixa de financiamento e disponibilidade. O ganho direto é velocidade no atendimento: em poucos cliques o operador localiza a unidade ideal e envia informações precisas.",
          ],
          figure: {
            type: "image",
            src: "/projects/chave/02-imoveis.webp",
            title: "Hub de Empreendimentos com busca por localização e filtros",
          },
        },
        {
          title: "Funil comercial conectado às conversas sem retrabalho",
          paragraphs: [
            "Cada contato do WhatsApp entra automaticamente em um funil Kanban de 6 estágios — do primeiro contato à documentação, visita agendada, proposta e fechamento — com ficha lateral de renda, FGTS, empreendimento de interesse e anotações. A assistente de IA conduz a triagem inicial, transcreve áudios recebidos e sinaliza exatamente quando o atendimento precisa de intervenção humana, evitando que leads quentes esfriem na fila.",
          ],
          figure: {
            type: "image",
            src: "/projects/chave/01-funil.webp",
            title: "Funil Kanban em 6 estágios integrado ao WhatsApp",
          },
        },
        {
          title: "Respostas confiáveis e operação contínua sem quedas de IA",
          paragraphs: [
            "Para que a automação realmente ajude a vender sem inventar informações, a assistente responde consultando diretamente a base interna de 1.584 documentos e regras comerciais. Além disso, o sistema conta com rodízio automático entre 8 provedores de inteligência artificial e leitura OCR local para importar leads a partir de fotos e prints — eliminando travamentos por limite de API e reduzindo o trabalho manual de cadastro.",
          ],
          figure: {
            type: "image",
            src: "/projects/chave/07-configuracoes-ia.webp",
            title: "Painel de continuidade com rodízio entre 8 provedores de IA e OCR local",
          },
        },
      ],
    },
  },
  {
    slug: "erp-multiusuario",
    name: "ERP multiusuário",
    category: "software",
    tagline: "Aplicativo desktop multiplataforma com emissão de notas fiscais e central de chamados.",
    context:
      "Operação corporativa com 12 filiais distribuídas necessitando de controle unificado de faturamento, estoque compartilhado e abertura de chamados técnicos internos.",
    challenge:
      "Substituir sistemas legados instáveis e planilhas desconexas por uma aplicação segura, rápida e tolerante a oscilações de rede nas filiais.",
    solution:
      "Desenvolvimento em arquitetura modular com sincronização de dados em background, mensageria transacional, integração direta à SEFAZ para NF-e em lote e painel com SLA em tempo real.",
    result:
      "Tempo médio de autorização de notas reduzido para menos de 500ms e centralização integral das filiais em uma base única auditável.",
    stack: ["TypeScript", "Electron", "Node.js", "PostgreSQL", "Tailwind CSS"],
    defaultDevice: "laptop",
    gridSpan: "wide",
    year: "2025",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/erp-multiusuario/screen-laptop.png",
      },
      phone: {
        type: "image",
        src: "/projects/erp-multiusuario/screen-phone.png",
      },
    },
    media: [
      {
        type: "image",
        src: "/projects/erp-multiusuario/screen-laptop.png",
        title: "Painel Fiscal SEFAZ e SLAs em tempo real",
      },
      {
        type: "image",
        src: "/projects/erp-multiusuario/screen-phone.png",
        title: "Versão Mobile para Gestores de Filial",
      },
      {
        type: "image",
        src: "/projects/e-ppgfil/screen-laptop.png",
        title: "Módulo de Gestão de Pedidos e Faturamento Central",
      },
      {
        type: "image",
        src: "/projects/cortana/screen-laptop.png",
        title: "Auditoria Contábil e Telemetria em Lote",
      },
      {
        type: "image",
        src: "/projects/cortana/screen-phone.png",
        title: "App de Notificações Críticas em Campo",
      },
    ],
    editorial: {
      summary: [
        "Desenvolvido sob medida para uma holding corporativa com 12 filiais industriais e logísticas, o ERP Multiusuário substituiu um mosaico de sistemas legados e planilhas descentralizadas. A nova plataforma unificou o ciclo fiscal completo, o estoque compartilhado e o suporte técnico interno em uma operação com 99,4% de disponibilidade.",
        "Mesmo diante de oscilações de internet nas unidades remotas, o sistema mantém a emissão de em média 1.482 NF-e por dia com tempo médio de autorização de 420 ms junto à SEFAZ, eliminando travamentos de caixa e sincronizando o inventário entre todas as 12 filiais em tempo real.",
      ],
      sections: [
        {
          kicker: "01 // O CENÁRIO E A FRAGMENTAÇÃO",
          title: "O Custo Operacional da Descentralização",
          paragraphs: [
            "Antes da intervenção da Zuse Labs, cada uma das 12 filiais operava com versões divergentes de banco de dados locais. O fechamento contábil mensal exigia semanas de reconciliação manual de planilhas de transporte e relatórios fiscais, gerando inconsistências frequentes com a Secretaria da Fazenda (SEFAZ) e travamentos em horários de pico comercial.",
            "A equipe de campo precisava de uma interface ágil e sem atrito visual, capaz de validar certificados digitais A1/A3, emitir notas em lote com feedback visual de telemetria e abrir chamados de assistência técnica diretamente vinculados ao lote de entrega com rastreamento de SLA.",
          ],
          quote: "A sincronização em background eliminou os travamentos de caixa e transformou o fechamento contábil mensal de 14 dias em um relatório automatizado emitido em 3 minutos.",
        },
        {
          kicker: "02 // ENGENHARIA DE SOFTWARE",
          title: "Arquitetura com Fila Local e Sincronização Transacional",
          paragraphs: [
            "Para garantir que nenhuma venda ou expedição fosse interrompida por instabilidades de conexão de internet nas unidades fabris, implementamos uma arquitetura modular com banco SQLite embarcado atuando como buffer local sincronizado via WebSockets seguros com o cluster central de PostgreSQL.",
            "Toda transmissão de NF-e passa por um pipeline de mensageria que assina os arquivos XML no próprio cliente, valida as regras tributárias regionais e despacha requisições concorrentes aos webservices estaduais com retry exponencial e failover automático.",
          ],
          figure: {
            type: "image",
            src: "/projects/erp-multiusuario/screen-phone.png",
            title: "Visão Mobile Executiva: Gestores acompanham faturamento e SLAs em tempo real.",
          },
        },
        {
          kicker: "03 // AUDITORIA E TELEMETRIA",
          title: "Central de Chamados e Painel de Telemetria Integrado",
          paragraphs: [
            "Além do módulo contábil, o sistema incorpora um módulo de ITSM (Service Desk) corporativo. Quando um operador sinaliza uma divergência de estoque ou falha de impressora térmica, o sistema anexa automaticamente o log técnico, identificador da filial e status da máquina, reduzindo o tempo de triagem do suporte de TI em 65%.",
            "O dashboard gerencial expõe métricas de latência da SEFAZ por estado, tempo médio de autorização e volume financeiro consolidado, permitindo que a diretoria visualize o pulso da operação a qualquer momento.",
          ],
        },
      ],
    },
  },
  {
    slug: "e-ppgfil",
    name: "e-PPGFIL",
    category: "software",
    tagline: "Gestão eletrônica de protocolos, trâmites e defesas acadêmicas para pós-graduação.",
    context:
      "Programa de pós-graduação acadêmica com alto volume de solicitações formais, submissão de artigos, composição de bancas de mestrado/doutorado e pareceres institucionais.",
    challenge:
      "Eliminar a tramitação física de papéis, extravios e lentidão nos despachos entre coordenação, docentes, discentes e secretaria geral.",
    solution:
      "Plataforma web com fluxo auditável de etapas, controle rigoroso de prazos regimentais, geração de pareceres e assinaturas digitais com trilha de auditoria completa.",
    result:
      "Eliminação total do uso de papel e redução de mais de 70% no tempo decorrido entre submissão e homologação de defesas.",
    stack: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL"],
    defaultDevice: "laptop",
    gridSpan: "wide",
    year: "2024",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/e-ppgfil/screen-laptop.png",
      },
      phone: {
        type: "image",
        src: "/projects/e-ppgfil/screen-phone.png",
      },
    },
    media: [
      {
        type: "image",
        src: "/projects/e-ppgfil/screen-laptop.png",
        title: "Painel de Tramitação de Defesas e Pareceres",
      },
      {
        type: "image",
        src: "/projects/e-ppgfil/screen-phone.png",
        title: "Visão Mobile de Notificações para Discentes",
      },
      {
        type: "image",
        src: "/projects/erp-multiusuario/screen-laptop.png",
        title: "Fluxo de Assinaturas Digitais em Lote",
      },
    ],
    editorial: {
      summary: [
        "Desenvolvido para um programa de pós-graduação stricto sensu, o e-PPGFIL substituiu formulários físicos e processos em papel por um fluxo digital 100% auditável — já superando 400 protocolos acompanhados com zero extravios regimentais.",
        "Ao automatizar o controle de prazos, a convocação de bancas externas e as assinaturas digitais, o sistema reduziu em 70% o tempo entre o requerimento inicial e a homologação das defesas, eliminando completamente o uso de papel em atas, pareceres e certificados.",
      ],
      sections: [
        {
          kicker: "01 // O DESAFIO BUROCRÁTICO",
          title: "Da Pasta Suspensa ao Fluxo Imutável",
          paragraphs: [
            "A rotina de uma pós-graduação stricto sensu envolve dezenas de prazos regulatórios estritos estabelecidos pela CAPES e pelo regimento interno da universidade. Qualquer atraso no parecer de um membro externo da banca de mestrado ou perda de comprovação de créditos podia comprometer a avaliação do programa.",
            "Criamos uma máquina de estados finitos que modela com rigor cada fase do protocolo acadêmico. Professores e alunos acompanham visualmente a etapa atual com transparência absoluta e responsabilidade definida.",
          ],
          quote: "O e-PPGFIL eliminou completamente o risco de perda de prazos regimentais e simplificou a coleta de assinaturas de avaliadores de outras universidades.",
        },
        {
          kicker: "02 // ARQUITETURA E ASSINATURA ELETRÔNICA",
          title: "Assinaturas Verificáveis e Geração Dinâmica de Atas",
          paragraphs: [
            "A solução utiliza Next.js no App Router com banco relacional PostgreSQL gerido por Prisma ORM. Documentos como atas de defesa e pareceres são gerados dinamicamente em PDF/A a partir de templates auditados e assinados eletronicamente com carimbo de data/hora.",
            "Membros externos de bancas recebem links autenticados com verificação de dois fatores (2FA) temporária, permitindo emitir parecer e assinar a ata oficial em qualquer navegador sem necessidade de cadastro complexo.",
          ],
          figure: {
            type: "image",
            src: "/projects/e-ppgfil/screen-phone.png",
            title: "Interface Mobile: Discentes e docentes acompanham o status de protocolos em tempo real.",
          },
        },
      ],
    },
  },
  {
    slug: "fila-cadunico",
    name: "Fila CadÚnico",
    category: "software",
    tagline: "Aplicativo Android de fila de atendimento e triagem social para gestão municipal.",
    context:
      "Secretaria de Assistência Social municipal atendendo diariamente centenas de famílias para atualização e inclusão no Cadastro Único em postos descentralizados.",
    challenge:
      "Organizar o fluxo presencial de atendimento em postos públicos com interface acessível para públicos diversos e painel de controle em tempo real para os agentes.",
    solution:
      "Aplicativo Android otimizado para celulares populares e totens, com emissão de senhas digitais, chamadas sonoras, estimativa de tempo e painel web administrativo.",
    result:
      "Redução expressiva no tempo percebido de espera e controle transparente da capacidade diária de cada unidade de atendimento.",
    stack: ["React Native", "Android", "Node.js", "Redis", "Docker"],
    defaultDevice: "phone",
    gridSpan: "wide",
    year: "2024",
    screens: {
      phone: {
        type: "image",
        src: "/projects/fila-cadunico/screen-phone.png",
      },
    },
    media: [
      {
        type: "image",
        src: "/projects/fila-cadunico/screen-phone.png",
        title: "Totem de Senhas Digitais e Chamadas Sonoras",
      },
      {
        type: "image",
        src: "/projects/erp-multiusuario/screen-laptop.png",
        title: "Painel Web Administrativo da Secretaria Municipal",
      },
    ],
    editorial: {
      summary: [
        "Criado para modernizar o atendimento presencial das unidades municipais do CRAS, o Fila CadÚnico organiza mais de 3.200 atendimentos mensais, eliminando filas na calçada e garantindo triagem prioritária humanizada com controle real da capacidade diária de cada unidade.",
        "Operando em totens e smartphones acessíveis, o aplicativo emite senhas digitais com estimativa transparente e 100% de acessibilidade sonora via chamada por voz para idosos e pessoas com deficiência visual — reduzindo em 45% o tempo percebido de espera.",
      ],
      sections: [
        {
          kicker: "01 // IMPACTO SOCIAL E HUMANIZAÇÃO",
          title: "Organização do Atendimento ao Cidadão",
          paragraphs: [
            "A inscrição no Cadastro Único é a porta de entrada para programas como Bolsa Família e Tarifa Social de Energia. Anteriormente, cidadãos enfrentavam filas físicas na madrugada para conseguir uma ficha de atendimento.",
            "O aplicativo estabeleceu uma fila virtual transparente. Ao retirar a senha no totem ou no balcão de acolhimento, o usuário sabe exatamente quantas pessoas estão à sua frente e a previsão de atendimento por tipo de serviço.",
          ],
          quote: "A chamada sonora e o telão central deram dignidade ao processo de acolhimento social das famílias.",
        },
        {
          kicker: "02 // ENGENHARIA DE BAIXO CONSUMO",
          title: "Resiliência em Dispositivos Populares e Cache em Redis",
          paragraphs: [
            "O frontend foi construído em React Native com design de alto contraste e tipografia ampliada, garantindo legibilidade em totens táteis e celulares populares. A mensageria em tempo real é sustentada por Redis Pub/Sub e WebSockets, assegurando atualização instantânea em milissegundos nos telões da sala de espera.",
          ],
          figure: {
            type: "image",
            src: "/projects/fila-cadunico/screen-phone.png",
            title: "Interface do Usuário: Telas claras de senha e estimativa de chamada.",
          },
        },
      ],
    },
  },
  {
    slug: "cortana",
    name: "Cortana",
    category: "ia",
    tagline: "Assistente inteligente com busca web profunda e geração automatizada de relatórios técnicos.",
    context:
      "Equipes de engenharia e inteligência operacional que demandavam consolidação analítica de normas técnicas, mercado setorial e auditoria de fontes públicas.",
    challenge:
      "Superar os limites de chatbots convencionais, garantindo raciocínio em múltiplos passos, busca ativa em tempo real na web e zero tolerância a alucinações críticas.",
    solution:
      "Agente cognitivo com busca vetorial híbrida (RAG), orquestração de sub-tarefas de pesquisa, citação auditável de fontes e sintetizador de relatórios técnicos prontos para exportação.",
    result:
      "Automação de relatórios de mercado que antes demandavam dias de compilação manual, agora gerados em minutos com rastreabilidade total.",
    stack: ["Python", "FastAPI", "OpenAI / OpenRouter", "Qdrant", "Next.js"],
    defaultDevice: "laptop",
    gridSpan: "wide",
    year: "2025",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/cortana/screen-laptop.png",
      },
      phone: {
        type: "image",
        src: "/projects/cortana/screen-phone.png",
      },
    },
    media: [
      {
        type: "image",
        src: "/projects/cortana/screen-laptop.png",
        title: "Workspace de Pesquisa com Citação de Fontes",
      },
      {
        type: "image",
        src: "/projects/cortana/screen-phone.png",
        title: "Interface Conversacional Mobile",
      },
      {
        type: "image",
        src: "/projects/erp-multiusuario/screen-laptop.png",
        title: "Sintetizador Automatizado de Relatórios",
      },
    ],
    editorial: {
      summary: [
        "A Cortana é um agente autônomo de inteligência artificial desenvolvido para acelerar em 10x a análise regulatória, a auditoria de normas técnicas e a compilação de dossiês de mercado que antes levavam dias de pesquisa manual.",
        "Diferente de chatbots comuns, ela consulta mais de 50 mil vetores indexados com busca híbrida e verificação cruzada entre múltiplos modelos, entregando 100% de citação rastreável em cada parágrafo e eliminando alucinações críticas em pareceres técnicos.",
      ],
      sections: [
        {
          kicker: "01 // O PROBLEMA DA ALUCINAÇÃO EM IA",
          title: "Inteligência Artificial que Responde por Fatos, Não por Probabilidades",
          paragraphs: [
            "Para advogados corporativos e engenheiros de normas regulatórias, um dado falso em um parecer técnico pode acarretar multas milionárias ou cancelamento de projetos. Chatbots tradicionais de linguagem não foram construídos para auditoria factual rígida.",
            "Desenvolvemos a Cortana para trabalhar como um analista investigativo: ela divide uma pergunta complexa em sub-perguntas, pesquisa ativamente na web em bases públicas e privadas, sintetiza os achados e referencia numericamente cada afirmação no documento final.",
          ],
          quote: "A precisão matemática na citação de fontes permitiu adotar IA generativa em processos de auditoria que antes eram 100% manuais.",
        },
        {
          kicker: "02 // ENGENHARIA DE AGENTES COGNITIVOS",
          title: "Pipeline RAG Híbrido com Orquestração em FastAPI",
          paragraphs: [
            "O backend é construído em Python com FastAPI assíncrono conectado a um banco vetorial Qdrant de baixa latência. Documentos técnicos são divididos em chunks semânticos com embeddings densos e esparsos (BM25 + Dense Vectors) para garantir máxima recuperação de termos técnicos exatos.",
          ],
          figure: {
            type: "image",
            src: "/projects/cortana/screen-laptop.png",
            title: "Painel de Análise: Rastreamento detalhado de cada fonte citada e árvore de raciocínio.",
          },
        },
      ],
    },
  },
  {
    slug: "nexus-telemetry",
    name: "Nexus Telemetry",
    category: "software",
    tagline:
      "Plataforma de telemetria industrial IoT em tempo real para parques fabris e cadeias refrigeradas.",
    context:
      "Desenvolvida para operadores industriais que precisam monitorar centenas de sensores críticos com latência sub-segundo e alertas preditivos.",
    challenge:
      "Substituir planilhas e sistemas SCADA legados sem visibilidade em nuvem por um painel unificado capaz de ingerir milhares de eventos por segundo.",
    solution:
      "Arquitetura orientada a eventos com MQTT, TimescaleDB e painel reativo em Next.js com gráficos de alta frequência e disparo automático de alertas.",
    result:
      "Redução de 42% em paradas não planejadas de linha e rastreabilidade completa de conformidade térmica.",
    stack: ["Next.js", "TypeScript", "TimescaleDB", "MQTT", "Go"],
    defaultDevice: "laptop",
    year: "2026",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/mock/nexus-telemetry.svg",
      },
    },
  },
  {
    slug: "medcore-prontuario",
    name: "MedCore Prontuário",
    category: "software",
    tagline:
      "Prontuário eletrônico hospitalar com prescrição digital assinada, triagem e faturamento TISS.",
    context:
      "Sistema clínico completo projetado para hospitais de médio porte e clínicas cirúrgicas que exigem rastreabilidade integral do paciente.",
    challenge:
      "Eliminar retrabalho entre enfermagem, corpo clínico e faturamento convênio mantendo interface limpa sob alta pressão operacional.",
    solution:
      "Aplicação web modular com assinatura ICP-Brasil, protocolo de Manchester integrado e validação automática de guias TISS antes do envio.",
    result:
      "Queda de 68% nas glosas hospitalares e redução de 4 minutos no tempo médio de triagem.",
    stack: ["Next.js", "PostgreSQL", "NestJS", "FHIR", "Docker"],
    defaultDevice: "laptop",
    year: "2025",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/mock/medcore-prontuario.svg",
      },
    },
  },
  {
    slug: "veritas-aml",
    name: "Veritas AML Engine",
    category: "ia",
    tagline:
      "Motor de inteligência artificial para detecção de lavagem de dinheiro e análise de grafos transacionais.",
    context:
      "Construído para instituições financeiras e fintechs que processam bilhões em volume mensal sob regulação rigorosa do Banco Central.",
    challenge:
      "Reduzir o excesso de falsos positivos dos motores baseados apenas em regras estáticas sem perder sensibilidade a esquemas complexos.",
    solution:
      "Pipeline de Graph Neural Networks combinado a scoring explicável em tempo real e console investigativo para analistas de compliance.",
    result:
      "Queda de 71% em falsos positivos e geração automática de dossiês auditáveis para reporte regulatório.",
    stack: ["Python", "PyTorch", "Neo4j", "Kafka", "React"],
    defaultDevice: "laptop",
    year: "2026",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/mock/veritas-aml.svg",
      },
    },
  },
  {
    slug: "sentinel-soc",
    name: "Sentinel SOC 360",
    category: "seguranca",
    tagline:
      "Central de operações de cibersegurança (SIEM/SOAR) com correlação automática e resposta a incidentes.",
    context:
      "Plataforma de defesa cibernética para equipes de segurança monitorarem endpoints, clouds híbridas e perímetros de rede em um único painel.",
    challenge:
      "Consolidar logs fragmentados de múltiplos provedores e conter ameaças laterais em minutos, não em horas.",
    solution:
      "Ingestão distribuída com correlação de regras MITRE ATT&CK e playbooks automatizados de isolamento de host e revogação de sessões.",
    result:
      "Tempo médio de contenção (MTTR) reduzido para menos de 3 minutos em incidentes críticos.",
    stack: ["Rust", "ClickHouse", "OpenTelemetry", "Next.js", "Kubernetes"],
    defaultDevice: "laptop",
    year: "2026",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/mock/sentinel-soc.svg",
      },
    },
  },
  {
    slug: "agroflow-erp",
    name: "AgroFlow Gestão Agrícola",
    category: "software",
    tagline:
      "Gestão de safras, maquinário, custos por talhão e rastreabilidade de grãos para cooperativas.",
    context:
      "Plataforma operacional voltada ao agronegócio de larga escala, conectando apontamentos de campo ao controle financeiro da safra.",
    challenge:
      "Operar com sincronização confiável em fazendas sem conectividade estável e consolidar margem real por hectare.",
    solution:
      "ERP web + coletor offline-first com georreferenciamento de talhões, controle de insumos e apuração automática de custo por saca.",
    result:
      "Visibilidade diária de produtividade em mais de 48 mil hectares monitorados.",
    stack: ["TypeScript", "Next.js", "PostGIS", "PostgreSQL", "PWA"],
    defaultDevice: "laptop",
    year: "2025",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/mock/agroflow-erp.svg",
      },
    },
  },
  {
    slug: "aura-copilot-juridico",
    name: "Aura Copiloto Jurídico",
    category: "ia",
    tagline:
      "Assistente jurídico com RAG sobre jurisprudência do STJ/STF, revisão contratual e controle de prazos.",
    context:
      "Criado para escritórios corporativos e departamentos jurídicos que revisam centenas de contratos e pareceres por mês.",
    challenge:
      "Acelerar a revisão de cláusulas de risco garantindo citações verificáveis e sigilo absoluto dos documentos dos clientes.",
    solution:
      "Arquitetura RAG isolada por tenant com indexação híbrida de precedentes, comparação automática de minutas e trilha de auditoria.",
    result:
      "Redução de 74% no tempo médio de análise contratual com 99,1% de aderência documental.",
    stack: ["Python", "FastAPI", "Qdrant", "Next.js", "TypeScript"],
    defaultDevice: "laptop",
    year: "2026",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/mock/aura-copilot-juridico.svg",
      },
    },
  },
  {
    slug: "vortex-fleet",
    name: "Vortex Gestão de Frotas",
    category: "software",
    tagline:
      "Torre de controle logística com roteirização dinâmica, telemetria embarcada e manutenção preditiva.",
    context:
      "Sistema desenvolvido para transportadoras rodoviárias que operam rotas interestaduais com cargas de alto valor agregado.",
    challenge:
      "Reduzir ociosidade de veículos, consumo de combustível e atrasos de entrega causados por falhas mecânicas inesperadas.",
    solution:
      "Painel geoespacial em tempo real integrado a rastreadores OBD-II, motor de roteirização e alertas automáticos de revisão preventiva.",
    result:
      "Economia de 14% em diesel e índice OTIF elevado para 97,4% nas entregas.",
    stack: ["Next.js", "Node.js", "Mapbox", "Redis", "PostgreSQL"],
    defaultDevice: "laptop",
    year: "2025",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/mock/vortex-fleet.svg",
      },
    },
  },
  {
    slug: "aegis-vault-iam",
    name: "Aegis Vault & IAM",
    category: "seguranca",
    tagline:
      "Cofre corporativo de credenciais, gestão de identidades Zero Trust e auditoria de acessos privilegiados.",
    context:
      "Solução de governança de acessos para empresas com equipes distribuídas e ambientes multi-cloud sujeitos à ISO 27001 e LGPD.",
    challenge:
      "Eliminar senhas compartilhadas, chaves estáticas em repositórios e aprovações manuais sem fricção para a engenharia.",
    solution:
      "Cofre criptografado com rotação automática de segredos, acesso Just-in-Time (JIT) e logs imutáveis de cada sessão privilegiada.",
    result:
      "100% das identidades protegidas com MFA e aprovação direta em auditoria externa de segurança.",
    stack: ["Go", "HSM / KMS", "OIDC", "Next.js", "PostgreSQL"],
    defaultDevice: "laptop",
    year: "2025",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/mock/aegis-vault-iam.svg",
      },
    },
  },
  {
    slug: "pulse-noc-monitor",
    name: "Pulse NOC Sustentação",
    category: "suporte",
    tagline:
      "Monitoramento proativo 24/7 de infraestrutura híbrida, SLAs automatizados e gestão de incidentes.",
    context:
      "Console operacional utilizado para sustentar ambientes críticos de clientes em nuvem e on-premise com alta disponibilidade.",
    challenge:
      "Antecipar degradações de banco de dados, filas e certificados antes que impactem os usuários finais.",
    solution:
      "Coleta unificada via Prometheus/OpenTelemetry, correlação de alertas sem ruído e escalonamento automático com runbooks integrados.",
    result:
      "Disponibilidade sustentada de 99,99% e redução de 80% em alertas falsos na operação.",
    stack: ["Prometheus", "Grafana", "Go", "Next.js", "Docker"],
    defaultDevice: "laptop",
    year: "2026",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/mock/pulse-noc-monitor.svg",
      },
    },
  },
  {
    slug: "lumen-fintech-core",
    name: "Lumen Core Bancário",
    category: "software",
    tagline:
      "Ledger contábil de alta concorrência, conciliação Pix em tempo real e portal de tesouraria.",
    context:
      "Infraestrutura financeira sob medida para instituições de pagamento e marketplaces com split complexo de recebíveis.",
    challenge:
      "Garantir consistência contábil estrita sob picos de milhares de transações por segundo sem travamentos de banco.",
    solution:
      "Ledger double-entry idempotente em Go e PostgreSQL particionado, com conciliação automática D+0 e painel executivo de liquidez.",
    result:
      "Mais de R$ 180 milhões conciliados diariamente com 100% de integridade contábil.",
    stack: ["Go", "PostgreSQL", "Kafka", "Next.js", "TypeScript"],
    defaultDevice: "laptop",
    year: "2026",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/mock/lumen-fintech-core.svg",
      },
    },
  },
  {
    slug: "synth-vision-qa",
    name: "SynthVision Inspeção",
    category: "ia",
    tagline:
      "Visão computacional embarcada para detecção de microdefeitos em linhas de montagem a 120 fps.",
    context:
      "Sistema de controle de qualidade industrial operando na borda (edge AI) para indústrias metalmecânicas e automotivas.",
    challenge:
      "Inspecionar peças em alta velocidade com precisão submilimétrica onde a inspeção humana sofria fadiga visual.",
    solution:
      "Modelos de segmentação otimizados em TensorRT rodando em gateways industriais com dashboard de rastreabilidade por lote.",
    result:
      "Precisão de 99,84% na detecção de microfissuras e queda de 63% no índice de retrabalho.",
    stack: ["Python", "TensorRT", "CUDA", "FastAPI", "React"],
    defaultDevice: "laptop",
    year: "2025",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/mock/synth-vision-qa.svg",
      },
    },
  },
  {
    slug: "atlas-gov-compras",
    name: "Atlas Compras Públicas",
    category: "software",
    tagline:
      "Portal de licitações, pregões eletrônicos e compliance documental adaptado à Lei 14.133.",
    context:
      "Plataforma de governança para órgãos públicos e consórcios municipais digitalizarem todo o ciclo de compras e contratos.",
    challenge:
      "Integrar pesquisa de preços, pareceres, atas e publicação no PNCP sem planilhas paralelas ou risco de apontamento em tribunais de contas.",
    solution:
      "Workflow digital completo com geração automática de ETP/TR, assinatura eletrônica e sincronização nativa com a API do PNCP.",
    result:
      "Economia média de 19% nas aquisições e 100% dos processos auditáveis em clique único.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Gov.br SSO"],
    defaultDevice: "laptop",
    year: "2025",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/mock/atlas-gov-compras.svg",
      },
    },
  },
  {
    slug: "bastion-pentest-hub",
    name: "Bastion AppSec Hub",
    category: "seguranca",
    tagline:
      "Gestão contínua de vulnerabilidades, SAST/DAST em pipelines CI/CD e relatórios executivos OWASP.",
    context:
      "Plataforma de segurança ofensiva e defensiva para times de engenharia corrigirem brechas antes do deploy em produção.",
    challenge:
      "Unificar achados de pentests manuais, scanners de dependências e análise de código em um fluxo acionável para desenvolvedores.",
    solution:
      "Orquestrador integrado ao GitHub Actions com priorização por explorabilidade real, SLAs de correção e reteste automatizado.",
    result:
      "Zero vulnerabilidades críticas em produção ao longo de 124 repositórios monitorados.",
    stack: ["TypeScript", "Next.js", "Semgrep", "Docker", "PostgreSQL"],
    defaultDevice: "laptop",
    year: "2026",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/mock/bastion-pentest-hub.svg",
      },
    },
  },
  {
    slug: "echo-voice-agent",
    name: "Echo Central de Voz IA",
    category: "ia",
    tagline:
      "Agente conversacional de voz com baixa latência para triagem de sinistros e atendimento 24h.",
    context:
      "Desenvolvido para seguradoras e centrais de assistência que lidam com picos imprevisíveis de ligações emergenciais.",
    challenge:
      "Substituir URAs rígidas de teclas por conversas naturais em português brasileiro com resposta abaixo de 400ms.",
    solution:
      "Orquestração full-duplex via WebRTC com ASR/TTS neural, detecção de interrupção e integração direta ao CRM de sinistros.",
    result:
      "84% das ocorrências resolvidas no primeiro contato com nota média de satisfação 4,9/5.",
    stack: ["Python", "WebRTC", "LiveKit", "OpenAI Realtime", "Next.js"],
    defaultDevice: "laptop",
    year: "2026",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/mock/echo-voice-agent.svg",
      },
    },
  },
  {
    slug: "helios-service-desk",
    name: "Helios Enterprise Desk",
    category: "suporte",
    tagline:
      "Central de sustentação de TI corporativa com catálogo ITIL v4, automação de chamados e gestão de ativos.",
    context:
      "Plataforma construída para operações de TI que atendem centenas de colaboradores em múltiplas filiais.",
    challenge:
      "Organizar chamados dispersos em e-mail e WhatsApp, controlar inventário de equipamentos e dar transparência aos SLAs.",
    solution:
      "Portal de autoatendimento com triagem inteligente, CMDB integrado, automação de onboarding e painéis executivos de desempenho.",
    result:
      "Cumprimento de 98,6% dos SLAs e tempo médio de primeira resposta reduzido para 11 minutos.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Tailwind CSS"],
    defaultDevice: "laptop",
    year: "2025",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/mock/helios-service-desk.svg",
      },
    },
  },
]
