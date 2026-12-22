export const siteFlags = {
  showWork: false,
  showTestimonials: false,
} as const

export const siteConfig = {
  name: "Zuse Labs",
  tagline: "Você sonha, a gente compila.",
  description:
    "A Zuse Labs desenvolve software sob medida, sistemas moldados à operação, sites corporativos, consultoria e suporte de TI, cibersegurança e inteligência artificial sob medida. Base no Rio de Janeiro, RJ, com atendimento remoto e no local do cliente em todo o Brasil.",
  url: "https://www.zuselabs.com.br",
  cnpj: "69.776.145/0001-85",
  location: {
    city: "Rio de Janeiro",
    region: "RJ",
    country: "BR",
    label: "Rio de Janeiro, RJ",
    coverage: "Atendimento em todo o Brasil",
  },
  contact: {
    email: "contato@zuselabs.com.br",
    whatsapp: "5521971298668",
    phone: "+55 21 97129-8668",
    phoneDisplay: "(21) 97129-8668",
  },
  socialLinks: [
    {
      label: "Instagram",
      handle: "@getzuse",
      url: "https://www.instagram.com/getzuse/",
    },
    {
      label: "LinkedIn",
      handle: "/company/zuselabs",
      url: "https://www.linkedin.com/company/zuselabs/",
    },
  ],
  pages: {
    home: {
      title: "Zuse Labs | Software sob medida, consultoria de TI e IA sob medida",
      description:
        "Software sob medida, sistemas moldados à operação, sites corporativos, consultoria e suporte de TI, cibersegurança e inteligência artificial sob medida. Base no Rio de Janeiro, RJ, com atendimento em todo o Brasil.",
    },
    contato: {
      title: "Iniciar Projeto e Diagnóstico Técnico | Zuse Labs",
      description:
        "Solicite um diagnóstico técnico com a Zuse Labs para software sob medida, sistemas sob medida, sites corporativos, consultoria e suporte de TI, cibersegurança ou inteligência artificial sob medida.",
    },
    privacidade: {
      title: "Política de Privacidade | Zuse Labs",
      description:
        "Política de Privacidade da Zuse Labs aplicável ao site oficial www.zuselabs.com.br e aos sistemas desenvolvidos, em conformidade com a LGPD.",
    },
    termos: {
      title: "Termos de Serviço | Zuse Labs",
      description:
        "Termos de Serviço da Zuse Labs aplicáveis ao site oficial www.zuselabs.com.br e às soluções corporativas desenvolvidas pela empresa.",
    },
  },
} as const

export const landingContent = {
  hero: {
    headline: "Você sonha, a gente compila.",
    subtitle:
      "Desenvolvimento de software sob medida, sistemas moldados à sua operação, sites corporativos, consultoria de TI, cibersegurança e inteligência artificial sob medida. Base no Rio de Janeiro, RJ, com atendimento em todo o Brasil.",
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
      "Não vendemos sistema pronto: moldamos software, infraestrutura, consultoria de TI, cibersegurança e inteligência artificial sob medida para a sua operação.",
  },
  portfolio: {
    title: "Projetos e Sistemas",
    subtitle: "Sistemas sob medida, plataformas web, sites corporativos e soluções de IA em produção.",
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
      "Conte o cenário do seu sistema, site, infraestrutura de TI ou projeto de IA. Com base no Rio de Janeiro e atuação em todo o Brasil, nossa engenharia avalia o desafio e retorna com um diagnóstico objetivo.",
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
    items: [
      { label: "Software sob medida", href: "/servicos/desenvolvimento-de-software-sob-medida" },
      { label: "Sistemas sob medida", href: "/servicos/sistemas-sob-medida" },
      { label: "Sites corporativos", href: "/servicos/sites-corporativos" },
      { label: "Consultoria de TI", href: "/servicos/consultoria-de-ti" },
      { label: "Suporte e manutenção de TI", href: "/servicos/suporte-e-manutencao-de-ti" },
      { label: "Cibersegurança", href: "/servicos/ciberseguranca" },
      { label: "IA sob medida", href: "/servicos/inteligencia-artificial-sob-medida" },
      { label: "Método", href: "#processo" },
    ],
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
    slug: "desenvolvimento-de-software-sob-medida",
    icon: "Code2",
    title: "Desenvolvimento de Software sob medida",
    summary: "Sistemas sob medida, plataformas web e sites corporativos.",
    description:
      "Não vendemos sistema pronto: moldamos e construímos software do zero conforme a rotina da sua empresa — de plataformas web e sistemas internos a sites corporativos rápidos e preparados para o Google.",
    capability: true,
  },
  {
    number: "02",
    slug: "suporte-e-manutencao-de-ti",
    icon: "Cpu",
    title: "Consultoria, Suporte e Manutenção de TI",
    summary: "Diagnóstico arquitetural, servidores e sustentação contínua.",
    description:
      "Consultoria de TI para decisões de arquitetura, monitoramento preventivo, gestão de servidores e sustentação contínua para reduzir indisponibilidade e manter a operação rodando sem atrito.",
    capability: true,
  },
  {
    number: "03",
    slug: "ciberseguranca",
    icon: "ShieldCheck",
    title: "Cibersegurança",
    summary: "Auditoria técnica, proteção de dados e defesa em camadas.",
    description:
      "Diagnósticos de vulnerabilidades, hardening de infraestrutura, controle de acesso e políticas de proteção de dados para blindar sistemas e ativos críticos da empresa.",
    capability: true,
  },
  {
    number: "04",
    slug: "inteligencia-artificial-sob-medida",
    icon: "Sparkles",
    title: "Inteligência Artificial sob medida",
    summary: "Modelos de IA implementados onde a sua operação precisa.",
    description:
      "IA vai muito além de automação: implementamos o modelo de inteligência artificial onde o cliente quiser, integrado aos sistemas internos, documentos, atendimento e fluxos da empresa.",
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
      "Atendemos pequenas, médias e grandes empresas que precisam sair de planilhas e processos manuais, construir sistemas sob medida do zero, lançar sites corporativos rápidos ou profissionalizar a consultoria, sustentação e segurança de TI.",
  },
  {
    question: "Onde fica a Zuse Labs e quais regiões vocês atendem?",
    answer:
      "Temos base no Rio de Janeiro, RJ, e atendemos empresas em todo o Brasil de forma remota e, quando o projeto exige, no local do cliente — sempre com acompanhamento próximo e o mesmo rigor de engenharia.",
  },
  {
    question: "Vocês vendem sistema pronto ou desenvolvem do zero sob medida?",
    answer:
      "Não vendemos sistema pronto. Moldamos e construímos o sistema do zero de acordo com a operação de cada empresa, podendo incluir módulos internos de gestão, atendimento ou financeiro conforme a necessidade real — além de modernizar sistemas legados já em produção.",
  },
  {
    question: "Qual é o prazo médio de um projeto e como vocês estimam tempo e investimento?",
    answer:
      "O prazo varia conforme a complexidade de telas, regras de negócio e integrações. Após o diagnóstico inicial, quebramos o escopo em marcos incrementais com entregas validáveis, evitando estimativas genéricas ou surpresas.",
  },
  {
    question: "Qual é a diferença entre consultoria de TI, suporte recorrente e projeto pontual?",
    answer:
      "A consultoria de TI apoia decisões de arquitetura, modernização e diagnóstico técnico. O projeto pontual constrói e coloca no ar um sistema, site ou solução de IA. Já o suporte recorrente garante sustentação preventiva, monitoramento e evolução contínua da operação.",
  },
  {
    question: "Vocês criam sites corporativos e landing pages otimizados para aparecer no Google?",
    answer:
      "Sim. Desenvolvemos sites corporativos e landing pages focados em velocidade, clareza de oferta, SEO técnico e dados estruturados — construídos sob medida para ranquear no Google e gerar oportunidades reais.",
  },
  {
    question: "Como a Zuse Labs aplica inteligência artificial sob medida na prática?",
    answer:
      "Não tratamos IA como simples automação genérica. Implementamos o modelo de inteligência artificial onde o cliente quiser dentro da operação dele — integrado a sistemas internos, bases de documentos (RAG), leitura de PDFs e atendimento, em nuvem privada ou execução local com total controle sobre os dados.",
  },
  {
    question: "O código-fonte desenvolvido pertence à minha empresa e vocês assinam NDA?",
    answer:
      "Sim. Após a entrega prevista em contrato, a propriedade intelectual do código desenvolvido sob medida é do cliente. Também assinamos acordo de confidencialidade (NDA) desde a primeira conversa de diagnóstico.",
  },
  {
    question: "Como solicitar um diagnóstico técnico ou conversar com o time de engenharia?",
    answer:
      "Preencha o briefing rápido na página de contato (/contato), fale direto pelo WhatsApp (21) 97129-8668 ou envie um e-mail para contato@zuselabs.com.br. Nosso time analisa o cenário e retorna em até 1 dia útil.",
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
