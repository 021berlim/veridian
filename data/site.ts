export const siteFlags = {
  showWork: false,
  showTestimonials: false,
} as const

export const siteConfig = {
  name: "Zuse Labs",
  tagline: "Você sonha, a gente compila.",
  description:
    "A Zuse Labs é uma empresa de engenharia de software, infraestrutura de TI, cibersegurança e inteligência artificial que atende empresas no Rio de Janeiro e de forma remota em todo o Brasil. Desenvolvemos sistemas sob medida, plataformas web, ERP/CRM, sites corporativos e automações com IA para digitalizar processos, eliminar retrabalho e sustentar operações críticas em produção. Você sonha, a gente compila.",
  url: "https://zuselabs.vercel.app",
  contact: {
    email: "atendimento.zuse@gmail.com",
    whatsapp: "5521971298668",
    phone: "+55 21 97129-8668",
  },
  socialLinks: [
    {
      label: "Instagram",
      url: "https://www.instagram.com/getzuse/",
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/company/zuselabs/",
    },
    {
      label: "GitHub",
      url: "https://github.com/zuselabs",
    },
  ],
  pages: {
    home: {
      title: "Zuse Labs | Software sob Medida, Sites, TI e IA para Empresas",
      description:
        "Engenharia de software sob medida, sistemas ERP/CRM, sites corporativos, suporte de TI, cibersegurança e automação com IA no RJ e em todo o Brasil.",
    },
    contato: {
      title: "Iniciar Projeto e Diagnóstico Técnico | Zuse Labs",
      description:
        "Solicite um diagnóstico técnico com a Zuse Labs para software sob medida, sites corporativos, ERP/CRM, suporte de TI, cibersegurança ou automação com IA.",
    },
  },
} as const

export const landingContent = {
  hero: {
    headline: "Você sonha, a gente compila.",
    subtitle:
      "Desenvolvimento de software sob medida, plataformas web e sistemas empresariais para digitalizar processos, eliminar retrabalho e escalar sua operação.",
    primaryCta: "Iniciar conversa",
    secondaryCta: "Conhecer serviços",
  },
  capabilities: {
    title: "Engenharia feita para rodar em produção, escalar e durar.",
    description:
      "Arquitetura limpa, código sustentável e operação monitorada para sistemas que não podem parar.",
  },
  process: {
    title: "Método de engenharia transparente, do diagnóstico à produção.",
    subtitle:
      "Escopo claro, entregas incrementais e documentação técnica em cada fase — sem caixa-preta.",
  },
  services: {
    title: "Serviços",
    subtitle:
      "Software sob medida, plataformas web, sustentação de TI, cibersegurança e automação com IA.",
  },
  portfolio: {
    title: "Projetos e Sistemas",
    subtitle: "Sistemas web, ERPs, sites corporativos e automações em produção.",
  },
  testimonials: {
    title: "Relatos de Engenharia",
  },
  faq: {
    title: "Perguntas Frequentes",
    subtitle: "Respostas diretas sobre escopo, prazos, atuação e formato de trabalho.",
  },
  contact: {
    title: "Hora de mudar de nível.",
    description:
      "Conte o cenário do seu sistema, site ou operação de TI. Nosso time de engenharia avalia o desafio e retorna com um diagnóstico objetivo.",
  },
} as const

export type NavLink = {
  label: string
  href: string
}

export type NavItem =
  | { type: "link"; label: string; href: string }
  | { type: "group"; label: string; href: string; items: readonly NavLink[] }

export const navItems: readonly NavItem[] = [
  { type: "link", label: "Início", href: "#hero" },
  {
    type: "group",
    label: "Sobre",
    href: "#manifesto",
    items: [
      { label: "Tecnologias", href: "#tecnologias" },
      { label: "Manifesto", href: "#manifesto" },
    ],
  },
  {
    type: "group",
    label: "Serviços",
    href: "#servicos",
    items: [{ label: "Método", href: "#processo" }],
  },
  { type: "link", label: "Projetos", href: "#projetos" },
  { type: "link", label: "FAQ", href: "#faq" },
  { type: "link", label: "Contato", href: "#contato" },
]

export const navLinks: readonly NavLink[] = navItems.flatMap((item) =>
  item.type === "link"
    ? [{ label: item.label, href: item.href }]
    : [{ label: item.label, href: item.href }, ...item.items],
)

export const techStack = [
  { name: "Next.js", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "Node.js", category: "Backend" },
  { name: "Python", category: "Data & AI" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Docker", category: "DevOps" },
  { name: "Amazon Web Services", category: "Cloud" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Redis", category: "Cache" },
  { name: "GraphQL", category: "API" },
  { name: "Go", category: "Backend" },
] as const

export const trustedClients = [
  { id: "valkora", name: "VALKORA", subtitle: "INDUSTRIES" },
  { id: "kronos", name: "KRONOS", subtitle: "CAPITAL" },
  { id: "aetheris", name: "AETHERIS", subtitle: "BIOSCIENCE" },
  { id: "monolith", name: "MONOLITH", subtitle: "INFRASTRUCTURE" },
  { id: "verdantia", name: "VERDANTIA", subtitle: "GLOBAL AGRO" },
  { id: "nexaero", name: "NEXAERO", subtitle: "LOGISTICS" },
  { id: "solaris", name: "SOLARIS", subtitle: "ENERGY GRID" },
  { id: "obsidian", name: "OBSIDIAN", subtitle: "HOLDINGS" },
] as const

export type TrustedClientId = (typeof trustedClients)[number]["id"]

export const clientLogos = [
  { slug: "valkora", name: "Valkora Industries", src: "/images/clients/grupo-atlas.svg" },
  { slug: "kronos", name: "Kronos Capital", src: "/images/clients/nexus-labs.svg" },
  { slug: "aetheris", name: "Aetheris Bioscience", src: "/images/clients/elan-studio.svg" },
  { slug: "monolith", name: "Monolith Infrastructure", src: "/images/clients/vertex-capital.svg" },
  { slug: "verdantia", name: "Verdantia Global Agro", src: "/images/clients/lumina-group.svg" },
  { slug: "nexaero", name: "Nexaero Logistics", src: "/images/clients/meridian-co.svg" },
  { slug: "solaris", name: "Solaris Energy Grid", src: "/images/clients/forma-digital.svg" },
  { slug: "obsidian", name: "Obsidian Holdings", src: "/images/clients/orbita-tech.svg" },
] as const

export const processFeatures = [
  "Diagnóstico e arquitetura antes de qualquer linha de código",
  "Design system e interfaces com foco em usabilidade e precisão",
  "Engenharia orientada a testes e código sustentável",
  "Observabilidade, segurança e métricas reais em produção",
  "Automação contínua de deploys e pipelines confiáveis",
  "Documentação técnica clara para autonomia da equipe",
] as const

export const services = [
  {
    number: "01",
    icon: "Code2",
    title: "Desenvolvimento de Software sob medida",
    summary: "Sistemas web, plataformas ERP/CRM e sites corporativos.",
    description:
      "Construímos sistemas sob medida, plataformas web, ERPs, CRMs e sites corporativos rápidos e bem estruturados para o Google — com código sustentável e foco em operação real.",
    capability: true,
  },
  {
    number: "02",
    icon: "Cpu",
    title: "Suporte e Manutenção de TI",
    summary: "Sustentação contínua, servidores e resposta rápida.",
    description:
      "Monitoramento preventivo, manutenção de servidores e sustentação contínua de TI para reduzir indisponibilidade e manter sua operação rodando sem atrito.",
    capability: true,
  },
  {
    number: "03",
    icon: "ShieldCheck",
    title: "Cibersegurança",
    summary: "Auditoria técnica, proteção de dados e defesa em camadas.",
    description:
      "Diagnósticos de vulnerabilidades, hardening de infraestrutura, controle de acesso e políticas de proteção de dados para blindar ativos críticos da empresa.",
    capability: true,
  },
  {
    number: "04",
    icon: "Sparkles",
    title: "Automação e Inteligência Artificial",
    summary: "Fluxos automatizados, integrações e agentes de IA.",
    description:
      "Integrações entre sistemas, automação de rotinas operacionais e agentes de IA aplicados a atendimento, triagem e análise de dados para cortar retrabalho.",
    capability: true,
  },
] as const

export const capabilities = services

export const faqs = [
  {
    question: "Como funciona o início de um projeto com a Zuse Labs?",
    answer:
      "Começamos com um diagnóstico técnico e operacional para mapear gargalos, requisitos e integrações. Em seguida, apresentamos uma proposta objetiva com escopo fechado por etapa, arquitetura recomendada e cronograma realista.",
  },
  {
    question: "Qual perfil de empresa a Zuse Labs atende?",
    answer:
      "Atendemos pequenas, médias e grandes empresas que precisam sair de planilhas e processos manuais, construir sistemas sob medida, lançar sites corporativos rápidos ou profissionalizar a sustentação e a segurança de TI.",
  },
  {
    question: "A Zuse Labs atende apenas no Rio de Janeiro ou em todo o Brasil?",
    answer:
      "Atendemos empresas no Rio de Janeiro (presencial ou híbrido quando necessário) e operamos de forma 100% remota para clientes em todo o Brasil, com o mesmo rigor de acompanhamento e entregas.",
  },
  {
    question: "Vocês desenvolvem sistemas do zero ou também modernizam sistemas legados?",
    answer:
      "Atuamos nas duas frentes: construímos novas plataformas web, ERPs e CRMs do zero e também refatoramos, integramos, migramos e reforçamos a segurança de sistemas legados já em produção.",
  },
  {
    question: "Qual é o prazo médio de um projeto e como vocês estimam tempo e investimento?",
    answer:
      "O prazo varia conforme a complexidade de telas, regras de negócio e integrações. Após o diagnóstico inicial, quebramos o escopo em marcos incrementais com entregas validáveis, evitando estimativas genéricas ou surpresas.",
  },
  {
    question: "Qual é a diferença entre suporte recorrente de TI e projeto pontual?",
    answer:
      "O projeto pontual tem escopo definido para construir e colocar no ar um sistema, site ou automação. Já o suporte recorrente garante sustentação preventiva, monitoramento, atualizações de segurança e evolução contínua da operação.",
  },
  {
    question: "Vocês criam sites corporativos e landing pages otimizados para aparecer no Google?",
    answer:
      "Sim. Desenvolvemos sites institucionais e landing pages focados em velocidade, clareza de oferta, SEO técnico e dados estruturados — construídos para ranquear no Google e gerar oportunidades reais, não apenas estética.",
  },
  {
    question: "Como a Zuse Labs aplica automação e inteligência artificial na prática?",
    answer:
      "Aplicamos automação e IA onde há ganho operacional direto: integração entre ERP, CRM e WhatsApp, triagem de documentos e atendimentos, copilotos internos e eliminação de tarefas repetitivas com controle sobre os dados da empresa.",
  },
  {
    question: "O código-fonte desenvolvido pertence à minha empresa e vocês assinam NDA?",
    answer:
      "Sim. Após a entrega prevista em contrato, a propriedade intelectual do código desenvolvido sob medida é do cliente. Também assinamos acordo de confidencialidade (NDA) desde a primeira conversa de diagnóstico.",
  },
  {
    question: "Como solicitar um diagnóstico técnico ou conversar com o time de engenharia?",
    answer:
      "Preencha o briefing rápido na página de contato (/contato), fale direto pelo WhatsApp comercial ou envie um e-mail para atendimento.zuse@gmail.com. Nosso time analisa o cenário e retorna em até 1 dia útil.",
  },
] as const

export const projectTypes = [...services.map((service) => service.title), "Outro"] as const

export type Project = {
  readonly slug: string
  readonly label: string
  readonly title: string
  readonly description: string
  readonly category: string
  readonly tags: readonly string[]
  readonly image: string
  readonly imageAlt: string
}

export type Testimonial = {
  readonly quote: string
  readonly author: string
  readonly role: string
  readonly initials: string
}

// Flags de exibição controlam a visibilidade (Regra E9: oculto por padrão até haver conteúdo real)
export const projects: readonly Project[] = []
export const testimonialsRow1: readonly Testimonial[] = []
export const testimonialsRow2: readonly Testimonial[] = []
