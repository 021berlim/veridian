import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ServicePageView } from "@/components/services/service-page-view"
import { JsonLd } from "@/components/seo/json-ld"
import { getServiceBySlug, servicePages } from "@/data/services"
import { getWebsiteCmsConfig } from "@/lib/cms"
import { getServiceMetadata, getServiceStructuredData } from "@/lib/seo"

interface ServicePageProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return servicePages.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) return {}

  return getServiceMetadata(service)
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()

  const cms = await getWebsiteCmsConfig()
  const relatedProjects = service.relatedProjectSlugs
    .map((projectSlug) => cms.projects.find((p) => p.slug === projectSlug))
    .filter((project): project is NonNullable<typeof project> => Boolean(project))

  return (
    <>
      <JsonLd data={getServiceStructuredData(service)} />
      <ServicePageView service={service} relatedProjects={relatedProjects} />
    </>
  )
}
