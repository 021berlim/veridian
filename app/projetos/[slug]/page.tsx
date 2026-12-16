import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Container } from "@/components/layout/container"
import { CaseHeader } from "@/components/projects/case/case-header"
import { CaseArticle } from "@/components/projects/case/case-article"
import { CaseNext } from "@/components/projects/case/case-next"
import { JsonLd } from "@/components/seo/json-ld"
import { projects as staticProjects } from "@/data/projects"
import { getWebsiteCmsConfig } from "@/lib/cms"
import { getProjectMetadata, getProjectStructuredData } from "@/lib/seo"

interface PageProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = true
export const revalidate = 60

export async function generateStaticParams() {
  return staticProjects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const cms = await getWebsiteCmsConfig()
  const project = cms.projects.find((p) => p.slug === slug)
  if (!project) return {}

  return getProjectMetadata(project)
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params
  const cms = await getWebsiteCmsConfig()
  const allProjects = cms.projects
  const currentIndex = allProjects.findIndex((p) => p.slug === slug)
  if (currentIndex === -1) notFound()

  const project = allProjects[currentIndex]
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length]

  return (
    <div className="min-h-screen bg-[#0b0b0d] text-white">
      <JsonLd data={getProjectStructuredData(project)} />
      <Navbar />

      <main className="pt-28 pb-16">
        <Container>
          <div className="mx-auto max-w-4xl">
            {/* Cabeçalho com botão Voltar aos Projetos alinhado à coluna da newsletter */}
            <CaseHeader />

            {/* Artigo em formato Newsletter: leitura primeiro, figuras alinhadas, galeria e vídeo abaixo */}
            <CaseArticle project={project} />

            {/* Navegação circular para o próximo case */}
            <CaseNext nextProject={nextProject} />
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  )
}
