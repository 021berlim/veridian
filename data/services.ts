export type ServiceContactArea = "software" | "suporte" | "seguranca" | "ia"

export interface ServiceFaq {
  readonly question: string
  readonly answer: string
}

export interface ServiceMethodStep {
  readonly number: string
  readonly phase: string
  readonly title: string
  readonly description: string
}

export interface ServicePageData {
  readonly slug: string
  readonly navLabel: string
  readonly kicker: string
  readonly title: string
  readonly metaTitle: string
  readonly metaDescription: string
  readonly opening: string
  readonly audienceNote: string
  readonly contactArea: ServiceContactArea
  readonly serviceType: string
  readonly painPointsTitle: string
  readonly painPoints: readonly string[]
  readonly approachTitle: string
  readonly approachParagraphs: readonly string[]
  readonly deliverablesTitle: string
  readonly deliverables: readonly {
    readonly title: string
    readonly description: string
  }[]
  readonly methodSteps: readonly ServiceMethodStep[]
  readonly faqs: readonly ServiceFaq[]
  readonly relatedProjectSlugs: readonly string[]
  readonly relatedServiceSlugs: readonly string[]
  readonly ctaTitle: string
  readonly ctaDescription: string
}

const DEFAULT_METHOD_STEPS: readonly ServiceMethodStep[] = [
  {
    number: "01",
    phase: "DIAGNÓSTICO",
    title: "Mapeamento da operação real",
    description:
      "Entendemos regras de negócio, gargalos, integrações e restrições técnicas antes de desenhar qualquer solução.",
  },
  {
    number: "02",
    phase: "ARQUITETURA E CONSTRUÇÃO",
    title: "Engenharia moldada ao seu fluxo",
    description:
      "Desenvolvemos em entregas incrementais com código limpo, tipagem forte e validação constante junto à equipe da empresa.",
  },
  {
    number: "03",
    phase: "HOMOLOGAÇÃO",
    title: "Testes, segurança e performance",
    description:
      "Validamos regras críticas, controle de acesso, carga e experiência em desktop e celular antes da entrada em produção.",
  },
  {
    number: "04",
    phase: "OPERAÇÃO E EVOLUÇÃO",
    title: "Sustentação com autonomia",
    description:
      "Documentação técnica clara, monitoramento em produção e evolução contínua acompanhando o ritmo do negócio.",
  },
]

export const servicePages: readonly ServicePageData[] = [
  {
    slug: "desenvolvimento-de-software-sob-medida",
    navLabel: "Software sob medida",
    kicker: "01 // ENGENHARIA DE SOFTWARE",
    title: "Desenvolvimento de Software sob Medida",
    metaTitle: "Desenvolvimento de Software sob Medida | Zuse Labs",
    metaDescription:
      "A Zuse Labs projeta e desenvolve software sob medida do zero, moldado ao fluxo real da sua empresa. Base no Rio de Janeiro, RJ, com atendimento em todo o Brasil.",
    opening:
      "A Zuse Labs não vende sistema pronto de prateleira. Projetamos e construímos software sob medida do zero, moldado às regras, integrações e metas de cada operação.",
    audienceNote:
      "Com base no Rio de Janeiro, RJ, atendemos empresas de forma remota e presencial em todo o Brasil.",
    contactArea: "software",
    serviceType: "Desenvolvimento de software sob medida",
    painPointsTitle: "Quando o software de prateleira começa a travar a operação",
    painPoints: [
      "Equipes presas em planilhas paralelas porque a ferramenta contratada não respeita as regras reais do negócio.",
      "Custo recorrente alto por usuário em licenças engessadas que ainda exigem retrabalho manual todos os dias.",
      "Sistemas desconectados que obrigam o time a redigitar dados entre atendimento, operação e financeiro.",
      "Sistemas legados lentos, difíceis de manter e sem documentação para evoluir com segurança.",
    ],
    approachTitle: "Como a Zuse Labs constrói software sob medida",
    approachParagraphs: [
      "Em vez de forçar sua empresa a se adaptar a um pacote fechado, começamos pelo diagnóstico da operação. Mapeamos como os dados entram, onde ocorrem decisões, quem aprova cada etapa e quais integrações são indispensáveis.",
      "A partir dessa arquitetura, desenvolvemos aplicações web, plataformas internas, portais de clientes e aplicativos desktop ou mobile com código proprietário, documentação técnica e controle total do cliente sobre a evolução do produto.",
    ],
    deliverablesTitle: "O que entregamos",
    deliverables: [
      {
        title: "Aplicações web e portais corporativos",
        description:
          "Plataformas rápidas, responsivas e seguras para operação interna, parceiros ou clientes finais.",
      },
      {
        title: "Integrações e APIs sob medida",
        description:
          "Conexão confiável entre bancos de dados, gateways de pagamento, WhatsApp, serviços fiscais e ferramentas já usadas na empresa.",
      },
      {
        title: "Modernização de software legado",
        description:
          "Refatoração gradual, migração de banco de dados e nova interface sem interromper a operação em andamento.",
      },
      {
        title: "Propriedade intelectual e documentação",
        description:
          "Código versionado, arquitetura documentada e autonomia técnica total após a entrega contratual.",
      },
    ],
    methodSteps: DEFAULT_METHOD_STEPS,
    faqs: [
      {
        question: "Por que investir em software sob medida em vez de contratar uma ferramenta pronta?",
        answer:
          "Ferramentas prontas atendem bem cenários genéricos, mas travam quando a empresa tem regras próprias, integrações específicas ou necessidade de escala. No software sob medida, o sistema nasce moldado à sua operação, sem pagar por módulos inúteis e sem depender do roadmap de terceiros.",
      },
      {
        question: "O código-fonte desenvolvido pela Zuse Labs pertence à minha empresa?",
        answer:
          "Sim. Conforme previsto em contrato, a propriedade intelectual do código desenvolvido sob medida é integralmente do cliente, entregue com repositório organizado e documentação técnica.",
      },
      {
        question: "A Zuse Labs atende empresas fora do Rio de Janeiro?",
        answer:
          "Sim. Nossa base fica no Rio de Janeiro, RJ, e atendemos empresas em todo o Brasil de forma remota, com possibilidade de atuação no local do cliente quando o projeto exige.",
      },
      {
        question: "É possível evoluir o software por etapas sem esperar meses pela primeira entrega?",
        answer:
          "Sim. Dividimos o projeto em marcos incrementais para colocar as entregas de maior impacto em produção mais cedo, validando com usuários reais a cada ciclo.",
      },
    ],
    relatedProjectSlugs: ["e-ppgfil", "backstage-site", "poupabyte"],
    relatedServiceSlugs: [
      "sistemas-sob-medida",
      "inteligencia-artificial-sob-medida",
      "consultoria-de-ti",
    ],
    ctaTitle: "Vamos desenhar o software da sua operação",
    ctaDescription:
      "Conte o cenário atual da sua empresa. Nossa engenharia avalia o fluxo e retorna com um diagnóstico técnico objetivo.",
  },
  {
    slug: "sistemas-sob-medida",
    navLabel: "Sistemas sob medida",
    kicker: "02 // SISTEMAS EMPRESARIAIS",
    title: "Sistemas sob Medida para Empresas",
    metaTitle: "Sistemas sob Medida para Empresas | Zuse Labs",
    metaDescription:
      "Sistemas sob medida moldados do zero para a rotina da sua empresa: portais, fluxos operacionais, gestão interna e integrações. Base no Rio de Janeiro, atendimento em todo o Brasil.",
    opening:
      "Construímos sistemas internos do zero para substituir planilhas frágeis, processos fragmentados e controles manuais por uma plataforma única desenhada exatamente para como a sua empresa trabalha.",
    audienceNote:
      "Projetos desenhados no Rio de Janeiro, RJ, para operações em todo o Brasil.",
    contactArea: "software",
    serviceType: "Sistemas sob medida",
    painPointsTitle: "Sinais de que sua empresa precisa de um sistema próprio",
    painPoints: [
      "Processos críticos rodando em dezenas de planilhas, grupos de mensagens e e-mails sem rastreabilidade.",
      "Falta de visibilidade em tempo real sobre fila de atendimento, aprovações, estoque, contratos ou faturamento.",
      "Dificuldade de controlar permissões por cargo, trilha de auditoria e histórico de alterações.",
      "Sistemas de gestão genéricos que exigem dezenas de adaptações manuais fora da tela para fechar o mês.",
    ],
    approachTitle: "Um sistema moldado à operação, não o contrário",
    approachParagraphs: [
      "Cada empresa tem sua própria lógica comercial, operacional e administrativa. Quando necessário, o sistema sob medida pode contemplar módulos de gestão interna, relacionamento com clientes, financeiro, protocolos ou agendamento — sempre como consequência direta da necessidade real, nunca como pacote engessado.",
      "Projetamos interfaces claras para reduzir curva de aprendizado da equipe, com autenticação segura, controle de acesso por perfil, auditoria de ações e banco de dados estruturado para crescer junto com a operação.",
    ],
    deliverablesTitle: "O que estruturamos em um sistema sob medida",
    deliverables: [
      {
        title: "Painéis operacionais e fluxos de trabalho",
        description:
          "Esteiras de acompanhamento, aprovações, filas, alertas e indicadores consolidados em uma única tela.",
      },
      {
        title: "Controle de permissões e auditoria",
        description:
          "Perfis granulares por setor ou função, autenticação robusta e registro histórico de operações sensíveis.",
      },
      {
        title: "Integração com canais e ferramentas existentes",
        description:
          "Conexão direta com WhatsApp, emissão de documentos, e-mails transacionais, calendários e bancos de dados.",
      },
      {
        title: "Operação web ou desktop local-first",
        description:
          "Escolha arquitetural adequada à realidade de conectividade, latência e governança de dados da empresa.",
      },
    ],
    methodSteps: DEFAULT_METHOD_STEPS,
    faqs: [
      {
        question: "Vocês desenvolvem módulos de gestão, financeiro ou atendimento dentro do sistema sob medida?",
        answer:
          "Sim, sempre que a operação pedir. Não vendemos um ERP ou CRM pronto; modelamos apenas os módulos, campos e fluxos que fazem sentido para a rotina da sua empresa.",
      },
      {
        question: "Vocês migram dados de planilhas e sistemas antigos para o novo sistema?",
        answer:
          "Sim. Planejamos o saneamento e a importação estruturada dos dados históricos para que a virada aconteça sem perda de histórico nem paralisação da equipe.",
      },
      {
        question: "O sistema funciona no celular e no computador?",
        answer:
          "Sim. Projetamos a interface de acordo com o uso real de cada perfil — seja em estação desktop de operação intensa, seja em acesso móvel em campo.",
      },
      {
        question: "Como funciona a manutenção depois que o sistema entra no ar?",
        answer:
          "Podemos atuar tanto na entrega com documentação para o time interno quanto em sustentação contínua para monitoramento, atualizações de segurança e novas funcionalidades.",
      },
    ],
    relatedProjectSlugs: ["sr-ifch", "chave-crm", "erp-multiusuario"],
    relatedServiceSlugs: [
      "desenvolvimento-de-software-sob-medida",
      "suporte-e-manutencao-de-ti",
      "ciberseguranca",
    ],
    ctaTitle: "Elimine planilhas e processos desconectados",
    ctaDescription:
      "Apresente o fluxo atual da sua equipe e receba um diagnóstico técnico de arquitetura e escopo.",
  },
  {
    slug: "sites-corporativos",
    navLabel: "Sites corporativos",
    kicker: "03 // PRESENÇA DIGITAL & SEO",
    title: "Sites Corporativos e Landing Pages",
    metaTitle: "Sites Corporativos e Landing Pages | Zuse Labs",
    metaDescription:
      "Desenvolvimento de sites corporativos e landing pages rápidos, exclusivos e preparados para o Google. Engenharia web da Zuse Labs no Rio de Janeiro para todo o Brasil.",
    opening:
      "Criamos sites corporativos, vitrines digitais e landing pages com código limpo, identidade própria, carregamento rápido e base técnica pronta para indexação e busca orgânica no Google.",
    audienceNote:
      "Desenvolvimento sob medida no Rio de Janeiro, RJ, para empresas em todo o Brasil.",
    contactArea: "software",
    serviceType: "Sites corporativos e landing pages",
    painPointsTitle: "Por que sites genéricos custam caro em vendas e posicionamento",
    painPoints: [
      "Templates pesados e lentos que derrubam a conversão no celular e prejudicam a visibilidade no Google.",
      "Sites sem estrutura semântica, sem dados estruturados e sem páginas claras para os serviços que a empresa realmente vende.",
      "Visual genérico que não transmite a autoridade real da marca diante de clientes corporativos.",
      "Dependência de plugins frágeis que quebram a cada atualização ou expõem brechas de segurança.",
    ],
    approachTitle: "Engenharia web orientada a velocidade, marca e busca orgânica",
    approachParagraphs: [
      "Tratamos o site institucional como um ativo de negócio, não como cartão de visitas estático. Cada projeto nasce com arquitetura de informação clara, HTML semântico, metadados completos, dados estruturados e otimização de performance para Core Web Vitals.",
      "Evitamos templates reciclados e soluções improvisadas: entregamos uma presença digital autoral, alinhada ao posicionamento da marca e integrada aos canais reais de captação, como formulários qualificados e WhatsApp.",
    ],
    deliverablesTitle: "O que está incluído",
    deliverables: [
      {
        title: "Sites institucionais exclusivos",
        description:
          "Páginas desenhadas para a identidade da marca, com navegação fluida em desktop e celular.",
      },
      {
        title: "Landing pages de alta clareza",
        description:
          "Estrutura focada em oferta, prova técnica e captação qualificada para campanhas e busca orgânica.",
      },
      {
        title: "SEO técnico de fundação",
        description:
          "Canonical, sitemap, robots, Open Graph, JSON-LD, hierarquia de títulos e HTML legível para buscadores.",
      },
      {
        title: "Performance e integrações comerciais",
        description:
          "Imagens otimizadas, carregamento rápido e integração direta com formulários, webhooks e WhatsApp.",
      },
    ],
    methodSteps: DEFAULT_METHOD_STEPS,
    faqs: [
      {
        question: "Vocês usam templates prontos para criar sites corporativos?",
        answer:
          "Não. Construímos cada site sob medida com código moderno e enxuto, garantindo identidade própria, velocidade real de carregamento e total controle técnico.",
      },
      {
        question: "O site já sai preparado para aparecer no Google?",
        answer:
          "Sim. Entregamos toda a base de SEO técnico: URLs limpas, canonical, sitemap XML, robots.txt, metadados únicos por página, dados estruturados (JSON-LD) e foco em Core Web Vitals.",
      },
      {
        question: "Vocês desenvolvem também e-commerces ou vitrines especializadas?",
        answer:
          "Sim. Além de sites institucionais e landing pages, projetamos vitrines comerciais e e-commerces sob medida integrados ao estoque, pagamento e operação da empresa.",
      },
      {
        question: "O site é otimizado para celular?",
        answer:
          "Sim. Projetamos e testamos cada tela tanto em smartphones quanto em desktops, garantindo leitura confortável, botões acessíveis e carregamento leve em redes móveis.",
      },
    ],
    relatedProjectSlugs: ["fernanda-talavera", "maricafc-ecommerce"],
    relatedServiceSlugs: [
      "desenvolvimento-de-software-sob-medida",
      "consultoria-de-ti",
      "ciberseguranca",
    ],
    ctaTitle: "Eleve a presença digital da sua empresa",
    ctaDescription:
      "Conte o objetivo do seu site ou landing page para receber um diagnóstico técnico e editorial.",
  },
  {
    slug: "consultoria-de-ti",
    navLabel: "Consultoria de TI",
    kicker: "04 // ESTRATÉGIA & ARQUITETURA",
    title: "Consultoria de TI para Empresas",
    metaTitle: "Consultoria de TI para Empresas | Zuse Labs",
    metaDescription:
      "Consultoria de TI com diagnóstico arquitetural, revisão de sistemas, infraestrutura, segurança e plano de evolução tecnológica. Base no Rio de Janeiro, RJ, atendimento no Brasil.",
    opening:
      "Ajudamos lideranças técnicas e empresariais a tomar decisões seguras de tecnologia: diagnóstico de sistemas atuais, escolha de arquitetura, redução de gargalos e plano prático de evolução.",
    audienceNote:
      "Atuação a partir do Rio de Janeiro, RJ, com atendimento remoto e no local do cliente em todo o Brasil.",
    contactArea: "suporte",
    serviceType: "Consultoria de TI",
    painPointsTitle: "Quando a consultoria de TI evita prejuízo e retrabalho",
    painPoints: [
      "Dúvida entre refatorar um sistema existente, integrar ferramentas ou construir uma plataforma nova do zero.",
      "Custos crescentes de nuvem, licenças e infraestrutura sem clareza sobre onde está o desperdício.",
      "Projetos de tecnologia que atrasam por falta de especificação técnica, governança ou revisão arquitetural.",
      "Crescimento da operação expondo riscos de indisponibilidade, perda de dados ou falhas de segurança.",
    ],
    approachTitle: "Diagnóstico técnico sem jargão vazio e sem viés de fornecedor",
    approachParagraphs: [
      "Nossa consultoria de TI parte do cenário real da empresa: auditamos arquitetura, fluxo de dados, servidores, rotinas de backup, integrações e gargalos operacionais para produzir recomendações executáveis.",
      "Não vendemos licenças de terceiros nem soluções enlatadas. Entregamos clareza sobre prioridades, riscos, custos e roadmap técnico — seja para sua equipe interna executar, seja para a Zuse Labs conduzir a implementação.",
    ],
    deliverablesTitle: "Frentes da consultoria de TI",
    deliverables: [
      {
        title: "Diagnóstico de sistemas e arquitetura",
        description:
          "Avaliação técnica de desempenho, escalabilidade, dívida técnica e integrações críticas.",
      },
      {
        title: "Planejamento de modernização e nuvem",
        description:
          "Desenho de migrações, organização de ambientes, backups e redução de custos operacionais.",
      },
      {
        title: "Especificação técnica para novos projetos",
        description:
          "Escopo objetivo, desenho de dados, critérios de segurança e cronograma realista antes do investimento.",
      },
      {
        title: "Acompanhamento executivo e governança",
        description:
          "Apoio contínuo à diretoria na avaliação de fornecedores, decisões de stack e maturidade de TI.",
      },
    ],
    methodSteps: DEFAULT_METHOD_STEPS,
    faqs: [
      {
        question: "Preciso contratar o desenvolvimento junto com a consultoria de TI?",
        answer:
          "Não. A consultoria pode ser contratada de forma independente para diagnóstico, especificação e plano de ação que a sua própria equipe ou outro parceiro pode executar.",
      },
      {
        question: "A consultoria atende empresas sem equipe interna de TI?",
        answer:
          "Sim. Traduzimos riscos e decisões técnicas para uma linguagem objetiva de negócio, ajudando sócios e gestores a investir com previsibilidade.",
      },
      {
        question: "Vocês realizam consultoria presencial no Rio de Janeiro e em outros estados?",
        answer:
          "Sim. Temos base no Rio de Janeiro, RJ, e realizamos consultoria remota para todo o Brasil, além de visitas técnicas no local do cliente quando o diagnóstico exige.",
      },
      {
        question: "A Zuse Labs assina acordo de confidencialidade (NDA)?",
        answer:
          "Sim. Assinamos NDA desde a primeira conversa de diagnóstico para proteger dados, código, infraestrutura e estratégia do cliente.",
      },
    ],
    relatedProjectSlugs: ["e-ppgfil", "sr-ifch"],
    relatedServiceSlugs: [
      "suporte-e-manutencao-de-ti",
      "ciberseguranca",
      "desenvolvimento-de-software-sob-medida",
    ],
    ctaTitle: "Tome decisões de TI com clareza técnica",
    ctaDescription:
      "Compartilhe o momento da sua infraestrutura ou sistema para estruturarmos um diagnóstico sob medida.",
  },
  {
    slug: "suporte-e-manutencao-de-ti",
    navLabel: "Suporte e manutenção de TI",
    kicker: "05 // INFRAESTRUTURA & SUSTENTAÇÃO",
    title: "Suporte e Manutenção de TI",
    metaTitle: "Suporte e Manutenção de TI | Zuse Labs",
    metaDescription:
      "Suporte e manutenção de TI contínuos com monitoramento preventivo, gestão de servidores, backups e resposta ágil. Base no Rio de Janeiro, RJ, atendimento em todo o Brasil.",
    opening:
      "Mantemos servidores, ambientes em nuvem, estações e aplicações críticas em funcionamento contínuo com monitoramento preventivo, rotina de atualizações e resposta rápida a incidentes.",
    audienceNote:
      "Sustentação remota para todo o Brasil e atendimento no local do cliente a partir do Rio de Janeiro, RJ.",
    contactArea: "suporte",
    serviceType: "Suporte e manutenção de TI",
    painPointsTitle: "O custo oculto de só chamar TI quando algo para",
    painPoints: [
      "Sistemas e servidores fora do ar em horário comercial travando vendas, atendimento e faturamento.",
      "Backups sem teste de restauração, colocando a operação em risco real diante de falhas ou incidentes.",
      "Lentidão recorrente, quedas de rede e falhas de atualização sem causa raiz investigada.",
      "Falta de documentação de acessos, domínios, servidores e rotinas operacionais.",
    ],
    approachTitle: "Sustentação preventiva para reduzir indisponibilidade",
    approachParagraphs: [
      "Nossa atuação em suporte e manutenção de TI combina rotina preventiva com atendimento técnico direto. Monitoramos disponibilidade, uso de recursos, certificados, logs e backups antes que pequenos alertas virem paradas caras.",
      "Documentamos a infraestrutura da empresa, organizamos acessos e estabelecemos um canal objetivo para resolver incidentes com rapidez e histórico claro de cada intervenção.",
    ],
    deliverablesTitle: "O que cuidamos na sustentação de TI",
    deliverables: [
      {
        title: "Monitoramento e manutenção preventiva",
        description:
          "Acompanhamento de servidores, serviços web, bancos de dados e métricas de saúde em produção.",
      },
      {
        title: "Gestão de backups e continuidade",
        description:
          "Rotinas automatizadas de cópia de segurança e validação periódica de recuperação.",
      },
      {
        title: "Atualizações e correções técnicas",
        description:
          "Aplicação controlada de patches de segurança, ajustes de performance e manutenção evolutiva.",
      },
      {
        title: "Atendimento ágil a incidentes",
        description:
          "Triagem técnica direta, diagnóstico de causa raiz e documentação para evitar reincidência.",
      },
    ],
    methodSteps: DEFAULT_METHOD_STEPS,
    faqs: [
      {
        question: "Qual a diferença entre suporte recorrente de TI e manutenção pontual?",
        answer:
          "A manutenção pontual resolve uma demanda ou correção específica. O suporte recorrente inclui monitoramento preventivo, atualizações contínuas, revisão de backups e acompanhamento próximo para evitar paradas.",
      },
      {
        question: "Vocês dão suporte a sistemas que não foram desenvolvidos pela Zuse Labs?",
        answer:
          "Sim. Fazemos um diagnóstico inicial da infraestrutura e das aplicações existentes para mapear riscos, documentar o ambiente e assumir a sustentação com segurança.",
      },
      {
        question: "O suporte funciona apenas remotamente ou também no local do cliente?",
        answer:
          "Operamos com suporte remoto estruturado para empresas em todo o Brasil e também atendemos no local do cliente quando a infraestrutura física exige, com base no Rio de Janeiro, RJ.",
      },
      {
        question: "Como funciona a contratação do suporte de TI?",
        answer:
          "Definimos o escopo após levantar a quantidade de servidores, aplicações, criticidade e janela de operação da empresa, garantindo um modelo transparente e compatível com a realidade do negócio.",
      },
    ],
    relatedProjectSlugs: ["backstage-site", "e-ppgfil"],
    relatedServiceSlugs: [
      "consultoria-de-ti",
      "ciberseguranca",
      "sistemas-sob-medida",
    ],
    ctaTitle: "Mantenha sua operação estável todos os dias",
    ctaDescription:
      "Conte como funciona sua infraestrutura hoje para desenharmos um plano de sustentação preventiva.",
  },
  {
    slug: "ciberseguranca",
    navLabel: "Cibersegurança",
    kicker: "06 // SEGURANÇA DA INFORMAÇÃO",
    title: "Cibersegurança para Empresas",
    metaTitle: "Cibersegurança para Empresas | Zuse Labs",
    metaDescription:
      "Cibersegurança empresarial com diagnóstico de vulnerabilidades, hardening de servidores, controle de acesso e proteção de dados. Base no Rio de Janeiro, atendimento no Brasil.",
    opening:
      "Protegemos sistemas, dados corporativos e infraestrutura contra acessos indevidos, vazamentos e falhas operacionais por meio de diagnósticos técnicos, hardening e defesa em camadas.",
    audienceNote:
      "Atendimento a partir do Rio de Janeiro, RJ, para empresas em todo o Brasil sob sigilo contratual (NDA).",
    contactArea: "seguranca",
    serviceType: "Cibersegurança",
    painPointsTitle: "Vulnerabilidades comuns que colocam a empresa em risco",
    painPoints: [
      "Credenciais compartilhadas, ausência de autenticação em dois fatores e permissões excessivas em sistemas internos.",
      "Servidores, APIs e aplicações web expostos sem revisão de segurança, cabeçalhos de proteção ou controle de taxa.",
      "Dados sensíveis de clientes e contratos sem criptografia adequada ou sem trilha de auditoria.",
      "Falta de visibilidade sobre o que aconteceria com a operação em caso de invasão ou sequestro de dados.",
    ],
    approachTitle: "Segurança prática aplicada à engenharia e à infraestrutura",
    approachParagraphs: [
      "Cibersegurança eficaz começa pela redução real da superfície de ataque. Revisamos código, autenticação, permissões, servidores, bancos de dados, backups e exposição externa para identificar e priorizar correções de alto impacto.",
      "Implementamos controles técnicos compatíveis com a rotina do time — proteção em camadas, criptografia, segregação de privilégios e conformidade técnica com a LGPD — sem travar a produtividade da empresa.",
    ],
    deliverablesTitle: "O que executamos em cibersegurança",
    deliverables: [
      {
        title: "Diagnóstico de vulnerabilidades",
        description:
          "Mapeamento técnico de falhas em aplicações web, APIs, autenticação, bancos de dados e servidores.",
      },
      {
        title: "Hardening de servidores e nuvem",
        description:
          "Endurecimento de configurações, firewall, isolamento de serviços, TLS e gestão segura de segredos.",
      },
      {
        title: "Controle de acesso e trilha de auditoria",
        description:
          "Estruturação de perfis de permissão, 2FA, rotação de credenciais e logs auditáveis de eventos críticos.",
      },
      {
        title: "Adequação técnica para proteção de dados",
        description:
          "Boas práticas de criptografia, retenção, minimização de exposição e resposta a incidentes alinhadas à LGPD.",
      },
    ],
    methodSteps: DEFAULT_METHOD_STEPS,
    faqs: [
      {
        question: "Cibersegurança é só para grandes corporações?",
        answer:
          "Não. Pequenas e médias empresas são alvo frequente de ataques automatizados e vazamentos justamente por terem menos camadas de proteção. Medidas práticas de controle de acesso, backup seguro e hardening reduzem drasticamente o risco.",
      },
      {
        question: "Vocês avaliam tanto a infraestrutura quanto sistemas web e APIs?",
        answer:
          "Sim. Como atuamos diretamente com engenharia de software e infraestrutura, analisamos desde regras de autenticação e autorização no código até a configuração de servidores, banco de dados e rede.",
      },
      {
        question: "O diagnóstico de segurança derruba os sistemas em produção?",
        answer:
          "Não. Planejamos as análises de forma controlada e acordada com a empresa, preservando a disponibilidade da operação durante todo o trabalho.",
      },
      {
        question: "Todas as informações levantadas ficam sob sigilo?",
        answer:
          "Sim. Trabalhamos com acordo de confidencialidade (NDA) e entrega restrita dos relatórios técnicos apenas aos responsáveis autorizados da empresa.",
      },
    ],
    relatedProjectSlugs: ["cortana", "sr-ifch"],
    relatedServiceSlugs: [
      "suporte-e-manutencao-de-ti",
      "consultoria-de-ti",
      "sistemas-sob-medida",
    ],
    ctaTitle: "Blinde os dados e sistemas da sua empresa",
    ctaDescription:
      "Solicite um diagnóstico de cibersegurança para mapear riscos reais e priorizar correções.",
  },
  {
    slug: "inteligencia-artificial-sob-medida",
    navLabel: "IA sob medida",
    kicker: "07 // INTELIGÊNCIA ARTIFICIAL",
    title: "Inteligência Artificial sob Medida para Empresas",
    metaTitle: "Inteligência Artificial sob Medida para Empresas | Zuse Labs",
    metaDescription:
      "Inteligência artificial sob medida implementada onde sua empresa precisa: dentro de sistemas internos, fluxos de dados, atendimento e operação local ou em nuvem. Rio de Janeiro e todo o Brasil.",
    opening:
      "Inteligência artificial vai muito além de automação genérica. A Zuse Labs projeta e implementa o modelo de IA onde o cliente quiser — integrado diretamente aos sistemas, documentos, canais e regras da sua operação.",
    audienceNote:
      "Engenharia de IA sob medida a partir do Rio de Janeiro, RJ, para empresas em todo o Brasil.",
    contactArea: "ia",
    serviceType: "Inteligência artificial sob medida",
    painPointsTitle: "Onde projetos genéricos de IA falham nas empresas",
    painPoints: [
      "Ferramentas prontas de chat que não conhecem os documentos, regras comerciais nem sistemas internos da empresa.",
      "Receio legítimo de expor dados confidenciais de clientes, contratos ou operação em plataformas abertas sem governança.",
      "Soluções engessadas presas a um único provedor de modelo, sem controle de custo, latência ou continuidade.",
      "Promessas genéricas de automação que não se conectam ao software onde a equipe realmente trabalha.",
    ],
    approachTitle: "Implementamos o modelo de IA onde a sua operação precisa",
    approachParagraphs: [
      "Nosso foco não é vender um chatbot padronizado. Avaliamos o processo real da empresa e implementamos modelos de inteligência artificial dentro do ambiente escolhido pelo cliente — seja integrado a um sistema web, aplicativo desktop, WhatsApp, banco de documentos internos (RAG), pipeline de análise ou execução local-first no próprio hardware.",
      "Trabalhamos com arquitetura preparada para múltiplos provedores ou modelos privados, controle rigoroso de contexto, validação de respostas, rastreabilidade e governança de dados para que a IA gere ganho operacional real sem inventar informações.",
    ],
    deliverablesTitle: "O que construímos em IA sob medida",
    deliverables: [
      {
        title: "IA embutida no sistema da empresa",
        description:
          "Modelos integrados diretamente ao software interno, portal ou fluxo de trabalho que a equipe já utiliza.",
      },
      {
        title: "Bases de conhecimento privadas (RAG)",
        description:
          "Consulta precisa a contratos, manuais, catálogos, tabelas e histórico da empresa com rastreabilidade das fontes.",
      },
      {
        title: "Processamento de documentos, áudio e visão",
        description:
          "Leitura estruturada de PDFs, extratos, imagens (OCR) e transcrição de áudios integrada à rotina operacional.",
      },
      {
        title: "Arquitetura local-first ou multi-provedor",
        description:
          "Execução em nuvem privada, rodízio resiliente entre provedores de LLM ou processamento local para máxima privacidade.",
      },
    ],
    methodSteps: DEFAULT_METHOD_STEPS,
    faqs: [
      {
        question: "Inteligência artificial sob medida é a mesma coisa que automação simples?",
        answer:
          "Não. Automação conecta tarefas repetitivas com regras fixas. Na inteligência artificial sob medida, implementamos modelos capazes de interpretar documentos, responder com base no conhecimento interno, classificar demandas, extrair dados e apoiar decisões exatamente dentro do ambiente onde a empresa precisa.",
      },
      {
        question: "Os dados da minha empresa são usados para treinar modelos públicos?",
        answer:
          "Não. Arquitetamos integrações via APIs corporativas com políticas de privacidade adequadas ou execução local-first no próprio hardware/servidor do cliente, mantendo soberania total sobre os dados.",
      },
      {
        question: "Vocês integram a IA a sistemas que minha empresa já usa?",
        answer:
          "Sim. Podemos embutir o modelo de IA em sistemas já existentes via APIs, criar copilotos internos conectados ao seu banco de dados ou desenvolver uma nova plataforma com IA nativa.",
      },
      {
        question: "Como saber se vale a pena aplicar IA na minha operação?",
        answer:
          "Começamos com um diagnóstico técnico objetivo para identificar onde a IA traz ganho real de tempo, qualidade ou escala — e quando uma solução tradicional de software é mais simples e eficiente.",
      },
    ],
    relatedProjectSlugs: ["cortana", "chave-crm", "poupabyte"],
    relatedServiceSlugs: [
      "desenvolvimento-de-software-sob-medida",
      "sistemas-sob-medida",
      "ciberseguranca",
    ],
    ctaTitle: "Leve IA sob medida para dentro da sua operação",
    ctaDescription:
      "Conte onde você quer aplicar inteligência artificial na sua empresa para desenharmos a arquitetura ideal.",
  },
] as const

export function getServiceBySlug(slug: string): ServicePageData | undefined {
  return servicePages.find((service) => service.slug === slug)
}

export function getRelatedServices(slugs: readonly string[]): ServicePageData[] {
  return slugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServicePageData => Boolean(item))
}
