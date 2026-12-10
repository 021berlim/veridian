import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Container } from "@/components/layout/container"
import { CaseHeader } from "@/components/projects/case/case-header"
import { CaseArticle } from "@/components/projects/case/case-article"
import { CaseNext } from "@/components/projects/case/case-next"
import { JsonLd } from "@/components/seo/json-ld"
import { projects } from "@/data/projects"
import { getProjectMetadata, getProjectStructuredData } from "@/lib/seo"

interface PageProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return {}

  return getProjectMetadata(project)
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params
  const currentIndex = projects.findIndex((p) => p.slug === slug)
  if (currentIndex === -1) notFound()

  const project = projects[currentIndex]
  const nextProject = projects[(currentIndex + 1) % projects.length]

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
