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
  suporte: "Consultoria, Suporte e Manutenção de TI",
  seguranca: "Cibersegurança",
  ia: "Inteligência Artificial sob medida",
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
        src: "/projects/fernanda-talavera/presentation.mp4",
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
        src: "/projects/chave/presentation.mp4",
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
    slug: "maricafc-ecommerce",
    name: "Maricá FC Store",
    category: "software",
    tagline:
      "E-commerce oficial do Maricá Futebol Clube com arquitetura de varejo esportivo profissional, vitrine por jogador e camada de dados desacoplada.",
    context:
      "Clubes de futebol profissionais e marcas esportivas regionais frequentemente perdem receita de licenciamento ao depender de marketplaces genéricos ou lojas lentas sem identidade institucional. O Maricá FC Store foi projetado pela Zuse Labs seguindo o padrão arquitetural das grandes lojas oficiais de clubes do país.",
    challenge:
      "Entregar uma experiência de compra de alta conversão — com identidade fiel em azul-marinho, grená e dourado, navegação por mega menu, filtros de tamanho/cor, descontos no PIX e seção 'Compre por Jogador' — mantendo uma base técnica pronta para migrar de catálogo estático para banco de dados relacional sem reescrever a interface.",
    solution:
      "Aplicação em Next.js, React e TypeScript estruturada sobre o padrão StoreRepository desacoplado (comutação imediata entre JSON local e PostgreSQL via variável DATA_SOURCE), prateleiras dinâmicas (Mais Vendidos, Lançamentos, Para Você), banners agendados por posicionamento, páginas de elenco (/elenco/[slug]) e checkout preparado para regras de frete grátis e desconto PIX.",
    result:
      "Loja oficial rápida, responsiva em desktop e mobile, com autonomia total para campanhas sazonais de uniformes e zero acoplamento entre camada de apresentação e motor de persistência.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    defaultDevice: "laptop",
    gridSpan: "wide",
    year: "2026",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/maricafc-ecommerce/01-home-hero.webp",
      },
      phone: {
        type: "image",
        src: "/projects/maricafc-ecommerce/06-mobile-home.webp",
      },
    },
    media: [
      {
        type: "image",
        src: "/projects/maricafc-ecommerce/01-home-hero.webp",
        title: "01 · Hero Oficial — Coleção Manto Titular 26/27",
      },
      {
        type: "video",
        src: "/projects/maricafc-ecommerce/presentation.mp4",
        poster: "/projects/maricafc-ecommerce/01-home-hero.webp",
        title: "Navegação Real da Loja Oficial Maricá FC (Vídeo)",
      },
      {
        type: "image",
        src: "/projects/maricafc-ecommerce/02-vitrine-lancamentos.webp",
        title: "02 · Prateleiras Dinâmicas e Lançamentos",
      },
      {
        type: "image",
        src: "/projects/maricafc-ecommerce/03-compre-por-jogador.webp",
        title: "03 · Experiência Compre por Jogador & Elenco",
      },
      {
        type: "image",
        src: "/projects/maricafc-ecommerce/04-categoria-uniformes.webp",
        title: "04 · Catálogo de Uniformes de Jogo com Filtros",
      },
      {
        type: "image",
        src: "/projects/maricafc-ecommerce/05-produto-detalhe.webp",
        title: "05 · Página de Produto com Grade, PIX e Parcelamento",
      },
      {
        type: "image",
        src: "/projects/maricafc-ecommerce/06-mobile-home.webp",
        title: "06 · Versão Mobile Otimizada para Torcedores",
      },
    ],
    editorial: {
      summary: [
        "Desenvolvido para o Maricá Futebol Clube e desenhado para o mercado de varejo esportivo e clubes profissionais, o Maricá FC Store transforma o relacionamento com a torcida em um canal próprio de receita recorrente. A plataforma reúne coleções oficiais de jogo, treino, viagem, linha torcedor e lançamentos sazonais com identidade proprietária e experiência comparável às maiores lojas oficiais da Série A.",
        "Para o mercado, o sistema resolve duas dores crônicas de clubes em ascensão: a dependência de plataformas engessadas com taxas altas por pedido e a dificuldade técnica de evoluir o catálogo conforme o volume de vendas cresce. Toda a leitura de produtos, categorias, banners, elenco e prateleiras passa por uma interface StoreRepository unificada, pronta para plugar PostgreSQL/ERP sem alterar uma única linha de interface.",
      ],
      sections: [
        {
          kicker: "01 // O QUE O SISTEMA FAZ",
          title: "Vitrine oficial de clube com navegação por coleção e elenco",
          paragraphs: [
            "A plataforma organiza toda a jornada de compra do torcedor: barra de anúncios com regras de frete grátis e desconto PIX, mega menu hierárquico gerado dinamicamente por categorias, prateleiras inteligentes (Mais Vendidos e Lançamentos) e páginas dedicadas por atleta na seção Compre por Jogador.",
            "Cada ficha de produto exibe troca fluida de imagens, grade de tamanhos com controle de estoque, cálculo transparente de parcelamento sem juros e preço promocional no PIX — eliminando fricção tanto no desktop quanto no celular.",
          ],
          figure: {
            type: "image",
            src: "/projects/maricafc-ecommerce/02-vitrine-lancamentos.webp",
            title: "Vitrine de coleções oficiais e prateleiras dinâmicas",
          },
        },
        {
          kicker: "02 // SOLUÇÃO PARA O MERCADO E PARA QUEM",
          title: "Arquitetura escalável para clubes, federações e marcas esportivas",
          paragraphs: [
            "Idealizado para diretorias comerciais e de marketing esportivo que precisam profissionalizar a venda de produtos licenciados, o projeto substitui catálogos improvisados por um e-commerce sob medida de carregamento instantâneo.",
            "Com banners programáveis por data de início e fim e repositório desacoplado (JSON ou banco relacional), a equipe comercial lança novas camisas e campanhas de jogos decisivos em minutos, mantendo governança total da marca e dos dados dos torcedores.",
          ],
          figure: {
            type: "image",
            src: "/projects/maricafc-ecommerce/05-produto-detalhe.webp",
            title: "Página de produto orientada à conversão com desconto PIX e seleção de grade",
          },
        },
      ],
    },
  },
  {
    slug: "backstage-site",
    name: "Backstage",
    category: "software",
    tagline:
      "Site de gerenciamento de players de FiveM via Discord com allowlist, painel do jogador, loja PIX de diamantes, suporte em tempo real e painel admin.",
    context:
      "Servidores de FiveM com grande volume de players precisam organizar o acesso à cidade (allowlist), vincular contas Discord e Steam, gerenciar a loja de diamantes via PIX e atender tickets de suporte sem sobrecarregar a equipe de staff.",
    challenge:
      "Centralizar o gerenciamento completo dos players de FiveM via Discord em um único portal web rápido, garantindo sincronização automática de cargos/allowlist, controle de estoque e cupons no checkout PIX e suporte em tempo real.",
    solution:
      "Portal web em Next.js 16, Express 5, Socket.IO com Redis Adapter, Prisma ORM, MySQL 8.4 e Docker Compose. Integra autenticação Discord OAuth2 + Steam, allowlist com sincronização assíncrona de cargos no Discord, checkout PIX via AbacatePay com proteção anti-overselling (SKIP LOCKED), central de tickets em tempo real e painel administrativo com logs no Loki.",
    result:
      "Gerenciamento completo dos players de FiveM diretamente integrado ao Discord, checkout PIX confiável sem conflito de estoque e atendimento ágil de tickets pela equipe de staff.",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Socket.IO",
      "Prisma",
      "MySQL",
      "Redis",
      "Docker",
    ],
    defaultDevice: "laptop",
    gridSpan: "wide",
    year: "2026",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/backstage-site/01-hero-vault.webp",
      },
      phone: {
        type: "image",
        src: "/projects/backstage-site/06-mobile-hero.webp",
      },
    },
    media: [
      {
        type: "image",
        src: "/projects/backstage-site/01-hero-vault.webp",
        title: "01 · Portal Backstage — Hero e Jogadores Online no FiveM",
      },
      {
        type: "video",
        src: "/projects/backstage-site/presentation.mp4",
        poster: "/projects/backstage-site/01-hero-vault.webp",
        title: "Navegação Completa do Portal Backstage (Vídeo)",
      },
      {
        type: "image",
        src: "/projects/backstage-site/02-como-jogar.webp",
        title: "02 · Guia Como Jogar e Entrada na Cidade",
      },
      {
        type: "image",
        src: "/projects/backstage-site/03-economia-vip.webp",
        title: "03 · Loja de Diamantes e Checkout PIX (AbacatePay)",
      },
      {
        type: "image",
        src: "/projects/backstage-site/04-patch-notes.webp",
        title: "04 · Notícias e Patch Notes do Servidor",
      },
      {
        type: "image",
        src: "/projects/backstage-site/05-autenticacao-discord.webp",
        title: "05 · Login Integrado via Discord OAuth2",
      },
      {
        type: "image",
        src: "/projects/backstage-site/06-mobile-hero.webp",
        title: "06 · Experiência Responsiva Mobile",
      },
    ],
    editorial: {
      summary: [
        "O portal Backstage é um site completo de gerenciamento de players de FiveM via Discord, desenvolvido sob medida pela Zuse Labs. Ele conecta o site oficial do servidor diretamente ao Discord, à Steam, ao gateway de pagamentos PIX e ao banco de dados dos jogadores.",
        "Para operadores de servidores FiveM, o sistema elimina processos manuais espalhados em bots e planilhas: unifica login Discord, allowlist, loja de diamantes sem risco de overselling, tickets de suporte em tempo real e painel administrativo para a staff.",
      ],
      sections: [
        {
          kicker: "01 // O QUE O SISTEMA FAZ",
          title: "Gestão completa de players de FiveM integrada ao Discord",
          paragraphs: [
            "O portal conduz toda a jornada do player: login via Discord OAuth2 com sessão JWT, vínculo de conta Steam, envio e aprovação de allowlist com atribuição automática de cargos no Discord, loja de diamantes via AbacatePay PIX com cupons e suporte em tempo real via Socket.IO.",
            "No painel administrativo (staff e root), a equipe acompanha allowlists, responde tickets com notificação no Discord e monitora logs estruturados no Loki.",
          ],
          figure: {
            type: "image",
            src: "/projects/backstage-site/03-economia-vip.webp",
            title: "Loja de diamantes integrada ao checkout PIX com controle de estoque",
          },
        },
        {
          kicker: "02 // ARQUITETURA E PARA QUEM",
          title: "Estabilidade em picos de jogadores para servidores FiveM profissionais",
          paragraphs: [
            "Desenvolvido para a operação da Backstage, o sistema utiliza MySQL 8.4 com reservas transacionais (SKIP LOCKED), Redis para cache/rate limit/Socket.IO e filas assíncronas (Outbox) para sincronizar cargos no Discord e creditar diamantes no servidor sem travar a navegação.",
          ],
          figure: {
            type: "image",
            src: "/projects/backstage-site/05-autenticacao-discord.webp",
            title: "Autenticação via Discord OAuth2 conectando o player ao servidor FiveM",
          },
        },
      ],
    },
  },
  {
    slug: "e-ppgfil",
    name: "e-PPGFIL | UERJ",
    category: "software",
    tagline:
      "Plataforma institucional de protocolos eletrônicos, formulários oficiais e gestão acadêmica para o Programa de Pós-Graduação em Filosofia da UERJ.",
    context:
      "Programas de pós-graduação stricto sensu em universidades públicas lidam diariamente com dezenas de requerimentos formais — matrículas, trancamentos, estágios docentes, aproveitamento de créditos, qualificações e defesas — historicamente espalhados em e-mails, PDFs soltos e planilhas sem rastreabilidade.",
    challenge:
      "Criar um canal oficial acessível sem barreiras para discentes (abertura e consulta de protocolos sem necessidade de cadastro ou senha, apenas com CPF e número de protocolo) e, ao mesmo tempo, entregar à secretaria acadêmica um ambiente seguro com Kanban de tramitação, uploads em nuvem, auditoria e cadastro oficial de docentes e formulários.",
    solution:
      "Plataforma web em Next.js, React e TypeScript integrada a PostgreSQL, Redis, AWS S3 (presigned URLs para anexos seguros), Resend (notificações transacionais), jsPDF e QR Code para comprovantes. Inclui portal público completo (Solicitação, Consulta, 15 Formulários Oficiais, FAQ, Suporte) e painel administrativo restrito com gestão de protocolos em Kanban (dnd-kit), corpo docente (35 professores), linhas de pesquisa, procedimentos e logs de auditoria.",
    result:
      "Centralização integral das demandas da secretaria do PPGFIL/UERJ, eliminação de papel e e-mails perdidos, transparência total para mestrandos e doutorandos e trilha auditável de cada despacho institucional.",
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Redis", "AWS S3"],
    defaultDevice: "laptop",
    gridSpan: "wide",
    year: "2026",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/e-ppgfil/07-admin-dashboard.webp",
      },
      phone: {
        type: "image",
        src: "/projects/e-ppgfil/01-portal-home.webp",
      },
    },
    media: [
      {
        type: "image",
        src: "/projects/e-ppgfil/07-admin-dashboard.webp",
        title: "01 · Painel Administrativo da Secretaria (Indicadores & Status)",
      },
      {
        type: "video",
        src: "/projects/e-ppgfil/presentation.mp4",
        poster: "/projects/e-ppgfil/07-admin-dashboard.webp",
        title: "Apresentação do e-PPGFIL | UERJ (Vídeo)",
      },
      {
        type: "image",
        src: "/projects/e-ppgfil/08-admin-kanban.webp",
        title: "02 · Esteira Kanban de Tramitação de Protocolos",
      },
      {
        type: "image",
        src: "/projects/e-ppgfil/01-portal-home.webp",
        title: "03 · Portal Oficial de Solicitações do PPGFIL/UERJ",
      },
      {
        type: "image",
        src: "/projects/e-ppgfil/02-nova-solicitacao.webp",
        title: "04 · Abertura de Protocolo sem Cadastro com Checklist Documental",
      },
      {
        type: "image",
        src: "/projects/e-ppgfil/03-consulta-protocolo.webp",
        title: "05 · Consulta Pública de Andamento por CPF e Protocolo",
      },
      {
        type: "image",
        src: "/projects/e-ppgfil/04-formularios-oficiais.webp",
        title: "06 · Catálogo Oficial dos 15 Formulários do Programa",
      },
      {
        type: "image",
        src: "/projects/e-ppgfil/05-faq-regimentos.webp",
        title: "07 · Base de Dúvidas Frequentes e Regras Regimentais",
      },
      {
        type: "image",
        src: "/projects/e-ppgfil/06-acesso-secretaria.webp",
        title: "08 · Acesso Restrito da Secretaria e Coordenação",
      },
    ],
    editorial: {
      summary: [
        "Desenvolvido para o Programa de Pós-Graduação em Filosofia da Universidade do Estado do Rio de Janeiro (PPGFIL/UERJ), o e-PPGFIL moderniza o atendimento de secretarias acadêmicas e órgãos públicos de ensino superior. Ele transforma um fluxo antes dependente de e-mails desestruturados e papéis físicos em um sistema eletrônico transparente, auditável e simples de usar.",
        "No mercado de educação superior e gestão pública (GovTech/EdTech), a grande inovação do sistema é equilibrar rigor administrativo com zero fricção para o aluno: qualquer mestrando ou doutorando abre uma solicitação, anexa documentos com segurança e acompanha o andamento usando apenas CPF e número de protocolo, enquanto a secretaria controla prazos, responsáveis e pareceres em um painel Kanban completo.",
      ],
      sections: [
        {
          kicker: "01 // O QUE O SISTEMA FAZ",
          title: "Autoatendimento sem senha para alunos e Kanban auditável para a secretaria",
          paragraphs: [
            "Na camada pública, o e-PPGFIL reúne abertura guiada de requerimentos alinhados às Deliberações regimentais da UERJ, consulta de status em tempo real, biblioteca com os 15 formulários oficiais do programa, central de dúvidas frequentes e canal de suporte integrado à Ouvidoria e ao SIC.",
            "Na camada administrativa, a equipe conta com quadro Kanban drag-and-drop para triagem de protocolos, gestão de 35 docentes e 4 linhas de pesquisa, geração de comprovantes em PDF com QR Code, upload direto em AWS S3 via URLs pré-assinadas, disparos de e-mail transacional e trilha completa de auditoria.",
          ],
          figure: {
            type: "image",
            src: "/projects/e-ppgfil/02-nova-solicitacao.webp",
            title: "Fluxo de abertura de solicitação com categorias oficiais e anexos seguros",
          },
        },
        {
          kicker: "02 // IMPACTO NO MERCADO E PARA QUEM",
          title: "Eficiência e transparência para universidades, institutos e secretarias públicas",
          paragraphs: [
            "Projetado especificamente para coordenações de pós-graduação, secretarias acadêmicas e departamentos universitários, o e-PPGFIL elimina extravios de documentos, reduz filas de atendimento presencial e cria memória institucional estruturada para avaliações da CAPES e auditorias internas.",
            "A arquitetura baseada em Next.js, PostgreSQL, Redis e S3 oferece baixo custo operacional e pode ser replicada com rapidez para outros programas e faculdades que precisam digitalizar seus protocolos.",
          ],
          quote: "Abrir e consultar um protocolo acadêmico sem precisar criar senha reduziu drasticamente o volume de e-mails repetitivos na secretaria e deu previsibilidade real aos discentes.",
          figure: {
            type: "image",
            src: "/projects/e-ppgfil/04-formularios-oficiais.webp",
            title: "Catálogo centralizado de formulários oficiais e normas do PPGFIL/UERJ",
          },
        },
      ],
    },
  },
  {
    slug: "sr-ifch",
    name: "SR-IFCH | UERJ",
    category: "software",
    tagline:
      "Sistema institucional de reserva de auditórios, salas e espaços acadêmicos para o Instituto de Filosofia e Ciências Humanas (UERJ).",
    context:
      "Institutos universitários com múltiplos departamentos, cursos e eventos simultâneos sofrem constantemente com choques de horário, reservas feitas por telefone ou cadernos físicos e falta de controle sobre quem pode agendar cada auditório ou laboratório.",
    challenge:
      "Construir uma plataforma institucional segura, com acesso restrito a servidores e docentes convidados pela administração, capaz de gerir múltiplos espaços e grupos departamentais sem conflito de agenda e com governança rigorosa de usuários.",
    solution:
      "Aplicação web em Next.js, TypeScript e Supabase (PostgreSQL + SSR Auth) com calendário mensal interativo em fuso horário oficial de São Paulo, gestão de reservas por grupo ativo, painel administrativo de auditórios, grupos e usuários (com criação via convite autenticado e bloqueio de cadastros públicos indevidos) e registro de auditoria.",
    result:
      "Fim dos conflitos de agendamento em auditórios e salas do IFCH, autonomia organizada para departamentos e segurança institucional alinhada às boas práticas de controle de acesso.",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    defaultDevice: "laptop",
    gridSpan: "wide",
    year: "2026",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/sr-ifch/01-dashboard-calendario.webp",
      },
    },
    media: [
      {
        type: "image",
        src: "/projects/sr-ifch/01-dashboard-calendario.webp",
        title: "01 · Dashboard e Calendário Mensal de Reservas de Auditórios",
      },
      {
        type: "video",
        src: "/projects/sr-ifch/presentation.mp4",
        poster: "/projects/sr-ifch/01-dashboard-calendario.webp",
        title: "Apresentação do SR-IFCH | UERJ (Vídeo)",
      },
      {
        type: "image",
        src: "/projects/sr-ifch/02-admin-usuarios-grupos.webp",
        title: "02 · Painel Administrativo de Usuários, Grupos e Auditoria",
      },
      {
        type: "image",
        src: "/projects/sr-ifch/01-acesso-portal.webp",
        title: "03 · Portal Autenticado SR-IFCH (Supabase Auth)",
      },
    ],
    editorial: {
      summary: [
        "O SR-IFCH (Sistema de Reservas do Instituto de Filosofia e Ciências Humanas da UERJ) foi criado pela Zuse Labs para digitalizar e organizar o agendamento de auditórios, salas de aula especiais e espaços compartilhados no ambiente universitário público.",
        "Para instituições de ensino, centros culturais e prédios corporativos com alta rotatividade de eventos, o sistema resolve um gargalo clássico: substitui planilhas compartilhadas e pedidos informais por um calendário único, validado em tempo real e protegido por governança de grupos e permissões.",
      ],
      sections: [
        {
          kicker: "01 // O QUE O SISTEMA FAZ",
          title: "Calendário inteligente por espaço, gestão de grupos e painel administrativo",
          paragraphs: [
            "Após a autenticação segura via Supabase Auth, docentes e técnicos visualizam o calendário mensal de disponibilidade de todos os espaços vinculados ao seu grupo departamental, consultam suas reservas futuras e solicitam novos horários sem risco de sobreposição.",
            "Para a administração do instituto, o sistema oferece módulos dedicados para cadastrar e ativar auditórios, organizar grupos de permissão e criar contas por convite direto — mantendo cadastros públicos desabilitados e gravando perfil e trilha de auditoria de forma atômica.",
          ],
          figure: {
            type: "image",
            src: "/projects/sr-ifch/01-dashboard-calendario.webp",
            title: "Calendário mensal de reservas por auditório com verificação de disponibilidade em tempo real",
          },
        },
        {
          kicker: "02 // SOLUÇÃO PARA O MERCADO E PARA QUEM",
          title: "Governança de espaços físicos para universidades, órgãos públicos e empresas",
          paragraphs: [
            "Desenvolvido para direções de institutos, prefeituras de campus, secretarias administrativas e gestores de facilities, o SR-IFCH elimina retrabalho operacional, garante rastreabilidade de quem reservou cada auditório e assegura que apenas usuários autorizados operem o calendário institucional.",
          ],
        },
      ],
    },
  },
  {
    slug: "cortana",
    name: "CORTANA",
    category: "ia",
    tagline:
      "Assistente pessoal cibernética por IA 100% local-first com HUD 3D em Three.js, voz offline (whisper.cpp + Piper), reconhecimento facial em CPU e ecossistema de plugins.",
    context:
      "Profissionais executivos, engenheiros e empresas preocupadas com sigilo de dados hesitam em adotar assistentes de voz e visão baseados exclusivamente em nuvem, onde gravações de microfone, câmera e credenciais trafegam por servidores de terceiros.",
    challenge:
      "Construir uma estação assistente de altíssimo impacto visual e resposta quase instantânea que processe voz (STT/TTS) e visão computacional 100% no hardware local do usuário, com isolamento rigoroso de segurança e extensibilidade via plugins.",
    solution:
      "Monorepo em Turborepo + pnpm Workspaces reunindo interface HUD cibernética em Next.js 16 + React 19 + Three.js (orbe volumétrico 3D com 2.400 partículas internas + 700 externas e 22 filamentos sinápticos), runtime desktop Electron isolado (sandbox + CSP + safeStorage), Fastify Core Supervisor com WebSocket/SQLite, pipeline de voz local (whisper.cpp AVX2 6.2x realtime + Piper neural TTS em 88ms + Silero VAD), reconhecimento facial opt-in em CPU (RetinaFace + ArcFace ONNX com embeddings cifrados em AES-256-GCM) e SDK oficial de plugins (@cortana/plugin-sdk).",
    result:
      "Assistente desktop privada de baixa latência (88ms em síntese neural), zero envio de áudio bruto ou imagens para a nuvem, empacotamento leve (~90-120 MB) e arquitetura modular pronta para automações corporativas sob medida.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Electron",
      "Three.js",
      "Python",
      "Fastify",
      "SQLite",
    ],
    defaultDevice: "laptop",
    gridSpan: "wide",
    year: "2026",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/cortana/01-hud-orbe-3d.webp",
      },
      phone: {
        type: "image",
        src: "/projects/cortana/05-design-system-hud.webp",
      },
    },
    media: [
      {
        type: "image",
        src: "/projects/cortana/01-hud-orbe-3d.webp",
        title: "01 · HUD Cibernética — Orbe Volumétrico 3D (Three.js) & Filamentos Sinápticos",
      },
      {
        type: "video",
        src: "/projects/cortana/presentation.mp4",
        poster: "/projects/cortana/01-hud-orbe-3d.webp",
        title: "Demonstração em Tempo Real da HUD 3D e Design System CORTANA (Vídeo)",
      },
      {
        type: "image",
        src: "/projects/cortana/05-design-system-hud.webp",
        title: "02 · Galeria de Componentes @cortana/ui-kit (Segredos, Telemetria e Controles)",
      },
      {
        type: "image",
        src: "/projects/cortana/02-hud-interacao-2.webp",
        title: "03 · Painel de Conexão e Diagnóstico do Núcleo Fastify",
      },
    ],
    editorial: {
      summary: [
        "A CORTANA é uma assistente pessoal cibernética por inteligência artificial projetada pela Zuse Labs com três pilares inegociáveis: privacidade absoluta, processamento local-first de baixíssima latência e uma interface espacial HUD de alto impacto construída em Three.js, React 19 e Next.js 16.",
        "Para o mercado corporativo e de produtividade avançada, a CORTANA inaugura uma alternativa concreta aos assistentes dependentes de nuvem: microfone e webcam são processados exclusivamente na máquina do usuário (com zero gravação de fotos em disco e zero envio de áudio bruto), enquanto um SDK desacoplado permite conectar ferramentas internas, APIs e fluxos de trabalho via plugins auditados.",
      ],
      sections: [
        {
          kicker: "01 // O QUE O SISTEMA FAZ",
          title: "Orbe 3D hiper-reativo, voz neural local em 88ms e visão em CPU",
          paragraphs: [
            "A interface combina um orbe 3D volumétrico em Three.js — composto por 2.400 partículas internas, 700 externas em AdditiveBlending e 22 filamentos sinápticos 2D — com janelas HUD orbitais, dock inteligente e biblioteca proprietária @cortana/ui-kit.",
            "No motor de voz, a transcrição contínua roda em CPU AVX2 com whisper.cpp quantizado (6,2x tempo real), acompanhada de síntese neural Piper com latência de 88 ms e barge-in em 300 ms. O módulo opcional de reconhecimento facial opera via RetinaFace + ArcFace (ONNX Runtime) com processamento volátil em RAM e embeddings criptografados em AES-256-GCM no SQLite.",
          ],
          figure: {
            type: "image",
            src: "/projects/cortana/01-hud-orbe-3d.webp",
            title: "HUD espacial com orbe volumétrico 3D e monitoramento do núcleo local",
          },
        },
        {
          kicker: "02 // SOLUÇÃO PARA O MERCADO E PARA QUEM",
          title: "IA desktop privada e extensível para times de engenharia, executivos e operações sensíveis",
          paragraphs: [
            "Construída sobre Electron com isolamento total de contexto (sandbox, CSP rigorosa e cofre de credenciais via safeStorage do sistema operacional) e um Fastify Core Supervisor protegido contra DNS rebinding, a CORTANA atende executivos, laboratórios de P&D e empresas sob compliance estrito que precisam de automação por voz e LLMs sem abrir mão da soberania de dados.",
            "Com os pacotes @cortana/plugin-sdk e @cortana/plugin-testkit, equipes podem criar novas extensões com manifesto explícito de permissões em minutos.",
          ],
          quote: "Microfone e câmera nunca deixam o hardware do usuário: apenas o texto sanitizado das intenções transita para os modelos de linguagem configurados.",
          figure: {
            type: "image",
            src: "/projects/cortana/05-design-system-hud.webp",
            title: "Sistema de design @cortana/ui-kit com campos write-only para segredos e telemetria de workers",
          },
        },
      ],
    },
  },
  {
    slug: "erp-multiusuario",
    name: "Zuse Labs ERP",
    category: "software",
    tagline:
      "Aplicativo desktop nativo para gestão empresarial integrada: financeiro, notas fiscais (NFS-e), clientes PJ, tarefas, cofre de credenciais e auditoria.",
    context:
      "Empresas de serviços B2B, estúdios de tecnologia e pequenas/médias operações costumam fragmentar sua gestão entre planilhas financeiras, emissores fiscais, ferramentas de tarefas e gerenciadores de senhas desconectados — perdendo visibilidade de margem real e enquadramento tributário.",
    challenge:
      "Consolidar em um único aplicativo desktop multiplataforma (Windows, Linux e macOS) o controle executivo de receita recorrente (MRR), despesas fixas e variáveis, alertas preventivos de teto fiscal, emissão/armazenamento de NFS-e, carteira de clientes B2B, gestão de tarefas da equipe, cofre seguro de credenciais e logs administrativos.",
    solution:
      "Aplicação desktop construída em Electron, React 19, TypeScript, Vite, Tailwind CSS e Recharts, com arquitetura modular de alto desempenho, busca global por atalho (Ctrl+K), monitoramento automático de enquadramento fiscal (MEI / Simples Nacional) e trilha completa de auditoria administrativa.",
    result:
      "Visibilidade instantânea do fluxo de caixa, margem operacional líquida e saúde contratual dos clientes em um único ambiente criptografado, reduzindo o tempo gasto em rotinas administrativas e eliminando surpresas tributárias.",
    stack: ["Electron", "React 19", "TypeScript", "Vite", "Tailwind CSS", "Recharts"],
    defaultDevice: "laptop",
    gridSpan: "wide",
    year: "2026",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/erp-multiusuario/01-dashboard.webp",
      },
      phone: {
        type: "image",
        src: "/projects/erp-multiusuario/03-financeiro.webp",
      },
    },
    media: [
      {
        type: "image",
        src: "/projects/erp-multiusuario/01-dashboard.webp",
        title: "01 · Dashboard Executivo — Receita, MRR, Margem e Enquadramento Fiscal",
      },
      {
        type: "video",
        src: "/projects/erp-multiusuario/presentation.mp4",
        poster: "/projects/erp-multiusuario/01-dashboard.webp",
        title: "Navegação Completa pelos Módulos do Zuse Labs ERP (Vídeo)",
      },
      {
        type: "image",
        src: "/projects/erp-multiusuario/02-clientes.webp",
        title: "02 · Gestão de Clientes PJ, Contratos e Health Score",
      },
      {
        type: "image",
        src: "/projects/erp-multiusuario/03-financeiro.webp",
        title: "03 · Visão Geral Financeira, Receitas e Despesas",
      },
      {
        type: "image",
        src: "/projects/erp-multiusuario/04-notas-fiscais.webp",
        title: "04 · Central de Notas Fiscais (NFS-e / XML)",
      },
      {
        type: "image",
        src: "/projects/erp-multiusuario/05-tarefas.webp",
        title: "05 · Gestão de Tarefas e Entregas da Equipe",
      },
      {
        type: "image",
        src: "/projects/erp-multiusuario/06-cofre.webp",
        title: "06 · Cofre Seguro de Credenciais Corporativas",
      },
      {
        type: "image",
        src: "/projects/erp-multiusuario/07-logs-auditoria.webp",
        title: "07 · Logs Administrativos e Auditoria de Acessos",
      },
    ],
    editorial: {
      summary: [
        "O Zuse Labs ERP é o aplicativo desktop multiplataforma desenvolvido internamente pela Zuse Labs para unificar a gestão financeira, fiscal, comercial e operacional de empresas B2B e prestadoras de serviço. Em vez de pagar por cinco SaaS desconexos, a diretoria acompanha receita recorrente (MRR), despesas, margem líquida, notas fiscais, tarefas e credenciais em uma única estação desktop rápida.",
        "Para o mercado de PMEs, consultorias e software houses, o sistema entrega governança real: monitora automaticamente o limite de faturamento fiscal com alertas preventivos, vincula notas fiscais (NFS-e/XML) aos contratos ativos e registra cada ação sensível em logs administrativos auditáveis.",
      ],
      sections: [
        {
          kicker: "01 // O QUE O SISTEMA FAZ",
          title: "Painel executivo, controle fiscal preventivo e gestão de clientes B2B",
          paragraphs: [
            "Logo na abertura, o Dashboard Executivo consolida receita mensal, composição entre MRR recorrente e projetos pontuais, despesas fixas e variáveis, saldo líquido, margem operacional, notas fiscais pendentes e monitoramento em barra do teto fiscal (MEI / Simples Nacional).",
            "Os módulos integrados cobrem toda a rotina da empresa: cadastro de clientes PJ com contratos vigentes, receitas e despesas detalhadas, repositório de notas fiscais (NFS-e), gestão de tarefas distribuídas por responsável, cofre de credenciais com controle de acesso e trilha completa de logs administrativos.",
          ],
          figure: {
            type: "image",
            src: "/projects/erp-multiusuario/01-dashboard.webp",
            title: "Dashboard Executivo do Zuse Labs ERP com métricas financeiras e alerta fiscal",
          },
        },
        {
          kicker: "02 // SOLUÇÃO PARA O MERCADO E PARA QUEM",
          title: "Velocidade de aplicativo nativo para founders, gestores financeiros e operações B2B",
          paragraphs: [
            "Desenhado para sócios-diretores, gerentes administrativos e equipes enxutas que precisam de controle rigoroso sem a lentidão de ERPs legados, o aplicativo roda nativamente em Windows, Linux e macOS via Electron + React 19, oferecendo busca instantânea (Ctrl+K) entre clientes, tarefas, notas e segredos.",
          ],
          figure: {
            type: "image",
            src: "/projects/erp-multiusuario/04-notas-fiscais.webp",
            title: "Central de Notas Fiscais (NFS-e) e organização documental integrada",
          },
        },
      ],
    },
  },
  {
    slug: "poupabyte",
    name: "PoupaByte",
    category: "ia",
    tagline:
      "Plataforma web e Android (Capacitor) de inteligência financeira com planejamento de fluxo de caixa, leitura de extratos PDF e assistente IA P.E.N.N.Y.",
    context:
      "Pessoas físicas, profissionais autônomos e microempreendedores enfrentam grande dificuldade para transformar extratos bancários em decisões práticas: aplicativos tradicionais exigem preenchimento manual exaustivo e não oferecem orientação contextual sobre limites, metas e patrimônio.",
    challenge:
      "Entregar uma experiência financeira multiplataforma (Web + app Android nativo) com onboarding guiado, importação inteligente de extratos em PDF, visualizações claras de fluxo de caixa e uma assistente de inteligência artificial capaz de analisar gastos e responder dúvidas financeiras em linguagem natural.",
    solution:
      "Aplicação construída em Next.js 16, React 19, TypeScript, Tailwind CSS e Capacitor (Android), combinando painéis interativos em Recharts, parser de extratos bancários com pdfjs-dist, gestão de lançamentos, orçamentos por categoria, metas, patrimônio e a assistente virtual P.E.N.N.Y. conectada via OpenRouter.",
    result:
      "Controle financeiro completo acessível tanto no navegador quanto no celular Android, reduzindo o atrito de registro manual por meio da importação de extratos e oferecendo orientação personalizada sob demanda via IA.",
    stack: ["Next.js", "React 19", "TypeScript", "Capacitor", "Android", "OpenRouter"],
    defaultDevice: "laptop",
    gridSpan: "wide",
    year: "2026",
    screens: {
      laptop: {
        type: "image",
        src: "/projects/poupabyte/01-dashboard.webp",
      },
      phone: {
        type: "image",
        src: "/projects/poupabyte/02-movimentacoes.webp",
      },
    },
    media: [
      {
        type: "image",
        src: "/projects/poupabyte/01-dashboard.webp",
        title: "01 · Dashboard Principal — Saldo, Limites, Metas e Lançamentos",
      },
      {
        type: "video",
        src: "/projects/poupabyte/presentation.mp4",
        poster: "/projects/poupabyte/01-dashboard.webp",
        title: "Apresentação do PoupaByte e Assistente P.E.N.N.Y. (Vídeo)",
      },
      {
        type: "image",
        src: "/projects/poupabyte/02-movimentacoes.webp",
        title: "02 · Gestão de Lançamentos e Importação de Extrato PDF",
      },
      {
        type: "image",
        src: "/projects/poupabyte/03-planejamento.webp",
        title: "03 · Planejamento de Fluxo de Caixa e Limites",
      },
      {
        type: "image",
        src: "/projects/poupabyte/04-metas.webp",
        title: "04 · Objetivos Financeiros e Progresso de Metas",
      },
      {
        type: "image",
        src: "/projects/poupabyte/05-patrimonio.webp",
        title: "05 · Acompanhamento de Patrimônio e Investimentos",
      },
      {
        type: "image",
        src: "/projects/poupabyte/06-assistente-penny.webp",
        title: "06 · Assistente Virtual Financeira P.E.N.N.Y. (IA)",
      },
    ],
    editorial: {
      summary: [
        "O PoupaByte é uma plataforma multiplataforma (Web e aplicativo Android via Capacitor) desenvolvida para simplificar o planejamento financeiro pessoal e de profissionais autônomos. Ele reúne visão geral mensal, lançamentos, fluxo de caixa, limites de orçamento, metas, patrimônio, relatórios analíticos e a assistente virtual P.E.N.N.Y. em uma interface limpa e responsiva.",
        "No mercado de fintechs e educação financeira, o PoupaByte resolve a principal causa de abandono de apps de finanças: a fricção operacional. Com importação automatizada de extratos em PDF, arquitetura rápida com privacidade local e análises assistidas por IA, o usuário entende para onde o dinheiro está indo em segundos.",
      ],
      sections: [
        {
          kicker: "01 // O QUE O SISTEMA FAZ",
          title: "Do extrato bancário em PDF ao planejamento assistido pela IA P.E.N.N.Y.",
          paragraphs: [
            "A plataforma oferece 10 módulos integrados: Visão Geral, Movimentações, Planejamento de Fluxo de Caixa, Objetivos, Orçamentos e Limites, Patrimônio/Investimentos, Análises Gráficas, Categorias, Perfil e a assistente conversacional P.E.N.N.Y.",
            "Por meio da rota dedicada de importação de extratos (pdfjs-dist) e da API de IA (OpenRouter), o usuário evita digitação manual repetitiva e recebe insights claros sobre sobra mensal, estouro de limites e progresso das metas.",
          ],
          figure: {
            type: "image",
            src: "/projects/poupabyte/01-dashboard.webp",
            title: "Dashboard mensal do PoupaByte com saldo, alertas de limite, metas e lançamentos recentes",
          },
        },
        {
          kicker: "02 // SOLUÇÃO PARA O MERCADO E PARA QUEM",
          title: "Base única Web + Android para usuários finais, autônomos e programas de educação financeira",
          paragraphs: [
            "Desenvolvido para consumidores modernos, freelancers e empresas que buscam soluções white-label de bem-estar financeiro, o PoupaByte utiliza exportação estática em Next.js integrada ao Capacitor para distribuir o mesmo código tanto na web quanto em APK Android nativo — reduzindo custos de manutenção pela metade.",
          ],
          figure: {
            type: "image",
            src: "/projects/poupabyte/06-assistente-penny.webp",
            title: "Assistente virtual P.E.N.N.Y. integrada ao contexto financeiro do usuário",
          },
        },
      ],
    },
  },
]
