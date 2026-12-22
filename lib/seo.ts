import type { Metadata } from "next"
import { faqs, siteConfig } from "@/data/site"
import type { Project } from "@/data/projects"
import { CATEGORY_SERVICE_MAP } from "@/data/projects"
import { servicePages, type ServicePageData } from "@/data/services"

export type PageKey = "home" | "contato" | "privacidade" | "termos"

const OFFICIAL_SAME_AS = [
  "https://www.instagram.com/getzuse/",
  "https://www.linkedin.com/company/zuselabs/",
] as const

const AREA_SERVED = [
  {
    "@type": "Country",
    name: "Brasil",
  },
  {
    "@type": "City",
    name: "Rio de Janeiro",
    containedInPlace: {
      "@type": "State",
      name: "Rio de Janeiro",
    },
  },
] as const

const ADDRESS_BASE = {
  "@type": "PostalAddress",
  addressLocality: siteConfig.location.city,
  addressRegion: siteConfig.location.region,
  addressCountry: siteConfig.location.country,
} as const

const KNOWS_ABOUT = [
  "Desenvolvimento de software sob medida",
  "Sistemas sob medida",
  "Sites corporativos e landing pages",
  "Consultoria de TI",
  "Suporte e manutenção de TI",
  "Cibersegurança",
  "Inteligência artificial sob medida",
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
    path: "/",
    ogImage: "/og/zuse-labs-home.png",
    ogAlt: "Zuse Labs — Software sob medida, consultoria de TI e IA sob medida",
  },
  contato: {
    title: siteConfig.pages.contato.title,
    description: siteConfig.pages.contato.description,
    path: "/contato",
    ogImage: "/og/zuse-labs-contato.png",
    ogAlt: "Iniciar Projeto e Diagnóstico Técnico | Zuse Labs",
  },
  privacidade: {
    title: siteConfig.pages.privacidade.title,
    description: siteConfig.pages.privacidade.description,
    path: "/privacidade",
    ogImage: "/og/zuse-labs-home.png",
    ogAlt: "Política de Privacidade | Zuse Labs",
  },
  termos: {
    title: siteConfig.pages.termos.title,
    description: siteConfig.pages.termos.description,
    path: "/termos",
    ogImage: "/og/zuse-labs-home.png",
    ogAlt: "Termos de Serviço | Zuse Labs",
  },
}

export function getSiteUrl(): string {
  return siteConfig.url.replace(/\/+$/, "")
}

export function getHomeUrl(): string {
  return `${getSiteUrl()}/`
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
  const canonical = pageMeta.path === "/" ? `${baseUrl}/` : `${baseUrl}${pageMeta.path}`

  const ogImage = {
    url: `${baseUrl}${pageMeta.ogImage}`,
    width: 1200,
    height: 630,
    alt: pageMeta.ogAlt,
  }

  return {
    metadataBase: new URL(baseUrl),
    applicationName: siteConfig.name,
    title: pageMeta.title,
    description: pageMeta.description,
    appleWebApp: {
      capable: true,
      title: siteConfig.name,
      statusBarStyle: "black-translucent",
    },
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

export function getServiceMetadata(service: ServicePageData): Metadata {
  const baseUrl = getSiteUrl()
  const canonical = `${baseUrl}/servicos/${service.slug}`
  const ogImageUrl = `${baseUrl}/og/zuse-labs-home.png`

  return {
    metadataBase: new URL(baseUrl),
    applicationName: siteConfig.name,
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical,
      languages: {
        "pt-BR": canonical,
      },
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: canonical,
      siteName: siteConfig.name,
      locale: "pt_BR",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${service.title} — ${siteConfig.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [ogImageUrl],
    },
    robots: defaultRobots,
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
  const rawOgImageUrl = getProjectOgImage(project)
  const absoluteOgImageUrl = rawOgImageUrl.startsWith("http")
    ? rawOgImageUrl
    : `${baseUrl}${rawOgImageUrl}`

  return {
    metadataBase: new URL(baseUrl),
    applicationName: siteConfig.name,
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
          url: absoluteOgImageUrl,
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
      images: [absoluteOgImageUrl],
    },
    robots: defaultRobots,
  }
}

export function getOrganizationSchema() {
  const baseUrl = getSiteUrl()
  const homeUrl = getHomeUrl()
  const email = getContactEmail()

  return {
    "@type": "Organization",
    "@id": `${baseUrl}/#organization`,
    name: siteConfig.name,
    url: homeUrl,
    logo: {
      "@type": "ImageObject",
      "@id": `${baseUrl}/#logo`,
      url: `${baseUrl}/LOGOS-ZUSELABS/zuse-logo-negativa.png`,
      contentUrl: `${baseUrl}/LOGOS-ZUSELABS/zuse-logo-negativa.png`,
      caption: siteConfig.name,
    },
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    email,
    telephone: getContactPhone(),
    taxID: siteConfig.cnpj,
    address: { ...ADDRESS_BASE },
    sameAs: [...OFFICIAL_SAME_AS],
    areaServed: [...AREA_SERVED],
    knowsAbout: [...KNOWS_ABOUT],
  }
}

export function getProfessionalServiceSchema() {
  const baseUrl = getSiteUrl()
  const homeUrl = getHomeUrl()
  const email = getContactEmail()

  return {
    "@type": "ProfessionalService",
    "@id": `${baseUrl}/#localbusiness`,
    name: siteConfig.name,
    url: homeUrl,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    image: `${baseUrl}/og/zuse-labs-home.png`,
    logo: `${baseUrl}/LOGOS-ZUSELABS/zuse-logo-negativa.png`,
    email,
    telephone: getContactPhone(),
    taxID: siteConfig.cnpj,
    address: { ...ADDRESS_BASE },
    sameAs: [...OFFICIAL_SAME_AS],
    parentOrganization: {
      "@id": `${baseUrl}/#organization`,
    },
    areaServed: [...AREA_SERVED],
    knowsAbout: [...KNOWS_ABOUT],
  }
}

export function getWebSiteSchema() {
  const baseUrl = getSiteUrl()
  const homeUrl = getHomeUrl()

  return {
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    name: siteConfig.name,
    alternateName: ["Zuse", "zuselabs.com.br"],
    url: homeUrl,
    description: siteConfig.description,
    inLanguage: "pt-BR",
    publisher: {
      "@id": `${baseUrl}/#organization`,
    },
  }
}

export function getWebPageSchema() {
  const baseUrl = getSiteUrl()
  const homeUrl = getHomeUrl()
  const pageMeta = getPageConfig("home")

  return {
    "@type": "WebPage",
    "@id": `${baseUrl}/#webpage`,
    url: homeUrl,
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

  return servicePages.map((service) => ({
    "@type": "Service",
    "@id": `${baseUrl}/servicos/${service.slug}#service`,
    name: service.title,
    description: service.metaDescription,
    provider: {
      "@id": `${baseUrl}/#organization`,
    },
    areaServed: [...AREA_SERVED],
    serviceType: service.serviceType,
    url: `${baseUrl}/servicos/${service.slug}`,
  }))
}

export function getFaqSchema(
  items: ReadonlyArray<{ question: string; answer: string }> = faqs,
  pageId?: string,
  faqId?: string,
) {
  const baseUrl = getSiteUrl()

  return {
    "@type": "FAQPage",
    "@id": faqId || `${baseUrl}/#faq`,
    isPartOf: {
      "@id": pageId || `${baseUrl}/#webpage`,
    },
    mainEntity: items.map((faq) => ({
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

export function getHomeStructuredData(
  visibleFaqs?: ReadonlyArray<{ question: string; answer: string }>,
) {
  const baseUrl = getSiteUrl()
  const homeUrl = getHomeUrl()
  const resolvedFaqs = visibleFaqs && visibleFaqs.length > 0 ? visibleFaqs : faqs

  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationSchema(),
      getProfessionalServiceSchema(),
      getWebSiteSchema(),
      getWebPageSchema(),
      ...getServiceSchemas(),
      ...(resolvedFaqs.length > 0 ? [getFaqSchema(resolvedFaqs)] : []),
      getBreadcrumbSchema([{ name: "Início", item: homeUrl }], `${baseUrl}/#breadcrumb`),
    ],
  }
}

export function getServiceStructuredData(service: ServicePageData) {
  const baseUrl = getSiteUrl()
  const homeUrl = getHomeUrl()
  const pageUrl = `${baseUrl}/servicos/${service.slug}`

  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationSchema(),
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: service.metaTitle,
        description: service.metaDescription,
        inLanguage: "pt-BR",
        isPartOf: {
          "@id": `${baseUrl}/#website`,
        },
        about: {
          "@id": `${pageUrl}#service`,
        },
        breadcrumb: {
          "@id": `${pageUrl}#breadcrumb`,
        },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: service.title,
        description: service.metaDescription,
        serviceType: service.serviceType,
        url: pageUrl,
        provider: {
          "@id": `${baseUrl}/#organization`,
        },
        areaServed: [...AREA_SERVED],
      },
      getFaqSchema(service.faqs, `${pageUrl}#webpage`, `${pageUrl}#faq`),
      getBreadcrumbSchema(
        [
          { name: "Início", item: homeUrl },
          { name: "Serviços", item: `${homeUrl}#servicos` },
          { name: service.title, item: pageUrl },
        ],
        `${pageUrl}#breadcrumb`,
      ),
    ],
  }
}

export function getContatoStructuredData() {
  const baseUrl = getSiteUrl()
  const homeUrl = getHomeUrl()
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
          { name: "Início", item: homeUrl },
          { name: "Contato", item: pageUrl },
        ],
        `${pageUrl}#breadcrumb`,
      ),
    ],
  }
}

export function getLegalStructuredData(page: "privacidade" | "termos") {
  const baseUrl = getSiteUrl()
  const homeUrl = getHomeUrl()
  const pageMeta = getPageConfig(page)
  const pageUrl = `${baseUrl}${pageMeta.path}`
  const label = page === "privacidade" ? "Política de Privacidade" : "Termos de Serviço"

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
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
          { name: "Início", item: homeUrl },
          { name: label, item: pageUrl },
        ],
        `${pageUrl}#breadcrumb`,
      ),
    ],
  }
}

export function getProjectStructuredData(project: Project) {
  const baseUrl = getSiteUrl()
  const homeUrl = getHomeUrl()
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
          { name: "Início", item: homeUrl },
          { name: "Projetos", item: `${homeUrl}#projetos` },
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
