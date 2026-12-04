import type { Metadata } from "next"
import { faqs, services, siteConfig } from "@/data/site"
import type { Project } from "@/data/projects"
import { CATEGORY_SERVICE_MAP } from "@/data/projects"

export type PageKey = "home" | "contato"

const SERVICE_AREA_MAP: Record<string, string> = {
  "01": "software",
  "02": "suporte",
  "03": "seguranca",
  "04": "ia",
}

const OFFICIAL_SAME_AS = [
  "https://www.instagram.com/getzuse/",
  "https://www.linkedin.com/company/zuselabs/",
] as const

const AREA_SERVED = [
  {
    "@type": "AdministrativeArea",
    name: "Rio de Janeiro",
  },
  {
    "@type": "Country",
    name: "Brasil",
  },
] as const

const PAGE_FALLBACKS: Record<
  PageKey,
  {
    title: string
    description: string
    path: string
    ogImage: string
    ogAlt: string
  }
> = {
  home: {
    title: siteConfig.pages.home.title,
    description: siteConfig.pages.home.description,
    path: "",
    ogImage: "/og/zuse-labs-home.png",
    ogAlt: "Zuse Labs — Engenharia de Software, TI e Inteligência Artificial",
  },
  contato: {
    title: "Iniciar Projeto | Zuse Labs",
    description:
      "Preencha o briefing técnico em 4 etapas para iniciar o diagnóstico da sua operação com a engenharia da Zuse Labs.",
    path: "/contato",
    ogImage: "/og/zuse-labs-contato.png",
    ogAlt: "Iniciar Projeto | Zuse Labs",
  },
}

export function getSiteUrl(): string {
  return siteConfig.url.replace(/\/+$/, "")
}

export function getContactEmail(): string {
  return siteConfig.contact.email
}

export function getContactPhone(): string {
  return siteConfig.contact.phone
}

function getPageConfig(page: PageKey) {
  const fallback = PAGE_FALLBACKS[page]
  const pagesRecord = siteConfig.pages as Record<
    string,
    { title?: string; description?: string } | undefined
  >
  const dynamicMeta = pagesRecord[page]

  return {
    title: dynamicMeta?.title || fallback.title,
    description: dynamicMeta?.description || fallback.description,
    path: fallback.path,
    ogImage: fallback.ogImage,
    ogAlt: fallback.ogAlt,
  }
}

const defaultRobots: NonNullable<Metadata["robots"]> = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
}

export function getPageMetadata(page: PageKey = "home"): Metadata {
  const baseUrl = getSiteUrl()
  const pageMeta = getPageConfig(page)
  const canonical = pageMeta.path ? `${baseUrl}${pageMeta.path}` : baseUrl

  const ogImage = {
    url: pageMeta.ogImage,
    width: 1200,
    height: 630,
    alt: pageMeta.ogAlt,
  }

  return {
    metadataBase: new URL(baseUrl),
    title: pageMeta.title,
    description: pageMeta.description,
    alternates: {
      canonical,
      languages: {
        "pt-BR": canonical,
      },
    },
    openGraph: {
      title: pageMeta.title,
      description: pageMeta.description,
      url: canonical,
      siteName: siteConfig.name,
      locale: "pt_BR",
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: pageMeta.title,
      description: pageMeta.description,
      images: [ogImage.url],
    },
    robots: defaultRobots,
    manifest: "/site.webmanifest",
    icons: {
      icon: [
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    other: {
      "ai-content-declaration": "human-authored",
    },
  }
}

function getProjectOgImage(project: Project): string {
  const candidates = [
    project.screens?.laptop?.src,
    project.screens?.phone?.src,
    ...(project.media ?? [])
      .filter((item) => item.type === "image")
      .map((item) => item.src),
  ].filter((src): src is string => Boolean(src))

  const raster = candidates.find((src) => /\.(png|jpe?g|webp|avif)$/i.test(src))
  return raster || "/og/zuse-labs-projetos.png"
}

export function getProjectMetadata(project: Project): Metadata {
  const baseUrl = getSiteUrl()
  const canonical = `${baseUrl}/projetos/${project.slug}`
  const shortName = project.name.split("|")[0].trim()
  const title = `${shortName} | ${siteConfig.name}`
  const description = project.tagline
  const ogImageUrl = getProjectOgImage(project)

  return {
    metadataBase: new URL(baseUrl),
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "pt-BR": canonical,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: "pt_BR",
      type: "article",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${project.name} — ${siteConfig.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
    robots: defaultRobots,
  }
}

export function getOrganizationSchema() {
  const baseUrl = getSiteUrl()
  const email = getContactEmail()

  return {
    "@type": "Organization",
    "@id": `${baseUrl}/#organization`,
    name: siteConfig.name,
    url: baseUrl,
    logo: {
      "@type": "ImageObject",
      "@id": `${baseUrl}/#logo`,
      url: `${baseUrl}/LOGOS-ZUSELABS/zuse-logotipo-negativo.svg`,
      contentUrl: `${baseUrl}/LOGOS-ZUSELABS/zuse-logotipo-negativo.svg`,
      caption: siteConfig.name,
    },
    description: siteConfig.description,
    email,
    telephone: getContactPhone(),
    sameAs: [...OFFICIAL_SAME_AS],
    areaServed: [...AREA_SERVED],
    knowsAbout: [
      "Desenvolvimento de software sob medida",
      "Sistemas de gestão empresarial (ERP e CRM)",
      "Sites institucionais e landing pages de alta conversão",
      "Suporte e manutenção de TI",
      "Cibersegurança",
      "Automação e Inteligência Artificial",
    ],
  }
}

export function getProfessionalServiceSchema() {
  const baseUrl = getSiteUrl()
  const email = getContactEmail()

  return {
    "@type": "ProfessionalService",
    "@id": `${baseUrl}/#localbusiness`,
    name: siteConfig.name,
    url: baseUrl,
    description: siteConfig.description,
    image: `${baseUrl}/og/zuse-labs-home.png`,
    email,
    telephone: getContactPhone(),
    sameAs: [...OFFICIAL_SAME_AS],
    parentOrganization: {
      "@id": `${baseUrl}/#organization`,
    },
    areaServed: [...AREA_SERVED],
  }
}

export function getWebSiteSchema() {
  const baseUrl = getSiteUrl()

  return {
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    name: siteConfig.name,
    url: baseUrl,
    description: siteConfig.description,
    inLanguage: "pt-BR",
    publisher: {
      "@id": `${baseUrl}/#organization`,
    },
  }
}

export function getWebPageSchema() {
  const baseUrl = getSiteUrl()
  const pageMeta = getPageConfig("home")

  return {
    "@type": "WebPage",
    "@id": `${baseUrl}/#webpage`,
    url: baseUrl,
    name: pageMeta.title,
    description: pageMeta.description,
    inLanguage: "pt-BR",
    isPartOf: {
      "@id": `${baseUrl}/#website`,
    },
    about: {
      "@id": `${baseUrl}/#organization`,
    },
    breadcrumb: {
      "@id": `${baseUrl}/#breadcrumb`,
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${baseUrl}${pageMeta.ogImage}`,
    },
  }
}

export function getServiceSchemas() {
  const baseUrl = getSiteUrl()

  return services.map((service) => {
    const area = SERVICE_AREA_MAP[service.number]
    const anchor = area ? `#servico-${area}` : "#servicos"

    return {
      "@type": "Service",
      "@id": `${baseUrl}/#service-${service.number}`,
      name: service.title,
      description: service.description,
      provider: {
        "@id": `${baseUrl}/#organization`,
      },
      areaServed: [...AREA_SERVED],
      serviceType: service.title,
      url: `${baseUrl}/${anchor}`,
    }
  })
}

export function getFaqSchema() {
  const baseUrl = getSiteUrl()

  return {
    "@type": "FAQPage",
    "@id": `${baseUrl}/#faq`,
    isPartOf: {
      "@id": `${baseUrl}/#webpage`,
    },
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }
}

export function getBreadcrumbSchema(
  items: ReadonlyArray<{ name: string; item: string }>,
  id: string,
) {
  return {
    "@type": "BreadcrumbList",
    "@id": id,
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: entry.item,
    })),
  }
}

export function getHomeStructuredData() {
  const baseUrl = getSiteUrl()

  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationSchema(),
      getProfessionalServiceSchema(),
      getWebSiteSchema(),
      getWebPageSchema(),
      ...getServiceSchemas(),
      getFaqSchema(),
      getBreadcrumbSchema([{ name: "Início", item: baseUrl }], `${baseUrl}/#breadcrumb`),
    ],
  }
}

export function getContatoStructuredData() {
  const baseUrl = getSiteUrl()
  const pageUrl = `${baseUrl}/contato`
  const pageMeta = getPageConfig("contato")

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: pageMeta.title,
        description: pageMeta.description,
        inLanguage: "pt-BR",
        isPartOf: {
          "@id": `${baseUrl}/#website`,
        },
        about: {
          "@id": `${baseUrl}/#organization`,
        },
        breadcrumb: {
          "@id": `${pageUrl}#breadcrumb`,
        },
      },
      getBreadcrumbSchema(
        [
          { name: "Início", item: baseUrl },
          { name: "Contato", item: pageUrl },
        ],
        `${pageUrl}#breadcrumb`,
      ),
    ],
  }
}

export function getProjectStructuredData(project: Project) {
  const baseUrl = getSiteUrl()
  const projectUrl = `${baseUrl}/projetos/${project.slug}`
  const ogImageUrl = getProjectOgImage(project)
  const absoluteImageUrl = ogImageUrl.startsWith("http")
    ? ogImageUrl
    : `${baseUrl}${ogImageUrl}`

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${projectUrl}#creativework`,
        url: projectUrl,
        name: project.name,
        headline: project.name,
        description: project.tagline,
        abstract: project.context,
        inLanguage: "pt-BR",
        image: absoluteImageUrl,
        keywords: project.stack,
        genre: CATEGORY_SERVICE_MAP[project.category],
        ...(project.year ? { dateCreated: project.year } : {}),
        creator: {
          "@id": `${baseUrl}/#organization`,
        },
        publisher: {
          "@id": `${baseUrl}/#organization`,
        },
        isPartOf: {
          "@id": `${baseUrl}/#website`,
        },
      },
      getBreadcrumbSchema(
        [
          { name: "Início", item: baseUrl },
          { name: "Projetos", item: `${baseUrl}/#projetos` },
          { name: project.name, item: projectUrl },
        ],
        `${projectUrl}#breadcrumb`,
      ),
    ],
  }
}

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
