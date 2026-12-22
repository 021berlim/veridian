import { projects as staticProjects, type Project, type ProjectCategory, type ProjectGridSpan } from "@/data/projects"
import { faqs as staticFaqs, landingContent, siteConfig, siteFlags } from "@/data/site"
import { DEFAULT_WHATSAPP_MESSAGE, WHATSAPP_DISPLAY_NUMBER, WHATSAPP_NUMBER } from "@/lib/whatsapp"

const DEFAULT_ZUSE_API_URL = "https://api.zuselabs.com.br"

export interface RemoteWebsiteProject {
  slug: string
  name: string
  category: ProjectCategory
  tagline: string
  context: string
  challenge: string
  solution: string
  result?: string | null
  stack: string[]
  year?: string | null
  defaultDevice?: "laptop" | "phone" | null
  gridSpan?: ProjectGridSpan | null
  laptopImageUrl?: string | null
  phoneImageUrl?: string | null
  media?: Array<{ type: "image" | "video"; src: string; title?: string | null }> | null
  published?: boolean
}

export interface WebsiteCmsPayload {
  contact: {
    whatsappNumber: string
    whatsappDisplay: string
    whatsappDefaultMessage: string
    email: string
  }
  socialLinks: {
    instagram: string
    linkedin: string
    github: string
  }
  flags: {
    showWork: boolean
    showTestimonials: boolean
  }
  hero: {
    headline: string
    subtitle: string
    primaryCta: string
    secondaryCta: string
  }
  faqs: Array<{ question: string; answer: string }>
  testimonials: Array<{ quote: string; author: string; role: string; initials: string }>
  projects: Project[]
}

export function getFallbackCmsPayload(): WebsiteCmsPayload {
  return {
    contact: {
      whatsappNumber: WHATSAPP_NUMBER,
      whatsappDisplay: WHATSAPP_DISPLAY_NUMBER,
      whatsappDefaultMessage: DEFAULT_WHATSAPP_MESSAGE,
      email: siteConfig.contact.email,
    },
    socialLinks: {
      instagram: "https://www.instagram.com/getzuse/",
      linkedin: "https://www.linkedin.com/company/zuselabs/",
      github: "",
    },
    flags: {
      showWork: siteFlags.showWork,
      showTestimonials: siteFlags.showTestimonials,
    },
    hero: {
      headline: landingContent.hero.headline,
      subtitle: landingContent.hero.subtitle,
      primaryCta: landingContent.hero.primaryCta,
      secondaryCta: landingContent.hero.secondaryCta,
    },
    faqs: staticFaqs.map((f) => ({ question: f.question, answer: f.answer })),
    testimonials: [],
    projects: [...staticProjects],
  }
}

const WEBSITE_MEDIA_URL_RE = /\/api\/v1\/public\/website\/media\/([0-9a-f-]{36})$/i

function toVercelCachedMediaUrl(rawUrl?: string | null): string | undefined {
  if (!rawUrl || !rawUrl.trim()) return undefined
  const trimmed = rawUrl.trim()
  const match = WEBSITE_MEDIA_URL_RE.exec(trimmed)
  if (match) {
    return `/api/cms-media/${match[1]}`
  }
  return trimmed
}

function mapRemoteProject(item: RemoteWebsiteProject): Project {
  const mediaList = (item.media ?? [])
    .filter((m) => Boolean(m?.src))
    .map((m) => ({
      type: m.type === "video" ? ("video" as const) : ("image" as const),
      src: toVercelCachedMediaUrl(m.src) || m.src,
      ...(m.title ? { title: m.title } : {}),
    }))

  const laptopSrc = toVercelCachedMediaUrl(item.laptopImageUrl) || mediaList[0]?.src
  const phoneSrc = toVercelCachedMediaUrl(item.phoneImageUrl)

  return {
    slug: item.slug,
    name: item.name,
    category: item.category || "software",
    tagline: item.tagline || "",
    context: item.context || item.tagline || "",
    challenge: item.challenge || "",
    solution: item.solution || "",
    ...(item.result ? { result: item.result } : {}),
    stack: Array.isArray(item.stack) && item.stack.length > 0 ? item.stack : ["Next.js", "TypeScript"],
    year: item.year || String(new Date().getFullYear()),
    defaultDevice: item.defaultDevice === "phone" ? "phone" : "laptop",
    gridSpan: item.gridSpan || "standard",
    screens: {
      ...(laptopSrc ? { laptop: { type: "image" as const, src: laptopSrc } } : {}),
      ...(phoneSrc ? { phone: { type: "image" as const, src: phoneSrc } } : {}),
    },
    ...(mediaList.length > 0 ? { media: mediaList } : {}),
  }
}

export async function getWebsiteCmsConfig(): Promise<WebsiteCmsPayload> {
  const fallback = getFallbackCmsPayload()
  const baseUrl = (process.env.NEXT_PUBLIC_ZUSE_API_URL || process.env.ZUSE_API_URL || DEFAULT_ZUSE_API_URL)
    .trim()
    .replace(/\/+$/, "")

  try {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 3500)
    const res = await fetch(`${baseUrl}/api/v1/public/website/config`, {
      next: { revalidate: 300, tags: ["website-cms"] },
      signal: controller.signal,
    })
    clearTimeout(timer)

    if (!res.ok) {
      return fallback
    }

    const remote = (await res.json()) as {
      contact?: Partial<WebsiteCmsPayload["contact"]>
      socialLinks?: Partial<WebsiteCmsPayload["socialLinks"]>
      flags?: Partial<WebsiteCmsPayload["flags"]>
      hero?: Partial<WebsiteCmsPayload["hero"]>
      faqs?: Array<{ question: string; answer: string }>
      testimonials?: Array<{ quote: string; author: string; role: string; initials: string }>
      projects?: RemoteWebsiteProject[]
    }

    // Quando a API do ERP responde 200 OK, ela é a fonte única da verdade:
    // editar, despublicar ou apagar qualquer projeto no ERP reflete diretamente no site.
    const resolvedProjects = Array.isArray(remote.projects)
      ? remote.projects
          .filter((p) => p && p.slug && p.name && p.published !== false)
          .map(mapRemoteProject)
      : fallback.projects

    const resolvedFaqs = Array.isArray(remote.faqs) ? remote.faqs : fallback.faqs

    const rawInstagram = remote.socialLinks?.instagram || fallback.socialLinks.instagram
    const normalizedInstagram = /zuse\.labs/i.test(rawInstagram)
      ? fallback.socialLinks.instagram
      : rawInstagram
    const rawEmail = remote.contact?.email || fallback.contact.email
    const normalizedEmail = /atendimento\.zuse@gmail\.com/i.test(rawEmail)
      ? fallback.contact.email
      : rawEmail

    return {
      contact: {
        whatsappNumber: remote.contact?.whatsappNumber || fallback.contact.whatsappNumber,
        whatsappDisplay: remote.contact?.whatsappDisplay || fallback.contact.whatsappDisplay,
        whatsappDefaultMessage: remote.contact?.whatsappDefaultMessage || fallback.contact.whatsappDefaultMessage,
        email: normalizedEmail,
      },
      socialLinks: {
        instagram: normalizedInstagram,
        linkedin: remote.socialLinks?.linkedin || fallback.socialLinks.linkedin,
        github: remote.socialLinks?.github || fallback.socialLinks.github,
      },
      flags: {
        showWork: typeof remote.flags?.showWork === "boolean" ? remote.flags.showWork : fallback.flags.showWork,
        showTestimonials:
          typeof remote.flags?.showTestimonials === "boolean"
            ? remote.flags.showTestimonials
            : fallback.flags.showTestimonials,
      },
      hero: {
        headline: remote.hero?.headline || fallback.hero.headline,
        subtitle: remote.hero?.subtitle || fallback.hero.subtitle,
        primaryCta: remote.hero?.primaryCta || fallback.hero.primaryCta,
        secondaryCta: remote.hero?.secondaryCta || fallback.hero.secondaryCta,
      },
      faqs: resolvedFaqs,
      testimonials: remote.testimonials ?? [],
      projects: resolvedProjects,
    }
  } catch {
    return fallback
  }
}
