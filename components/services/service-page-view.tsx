import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react"
import { Container } from "@/components/layout/container"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { ServiceFaqAccordion } from "@/components/services/service-faq-accordion"
import { ServiceWhatsAppButton } from "@/components/services/service-whatsapp-button"
import { ServiceViewTracker } from "@/components/analytics/service-view-tracker"
import { TrackedCtaLink } from "@/components/analytics/tracked-links"
import type { ServicePageData } from "@/data/services"
import { getRelatedServices } from "@/data/services"
import type { Project } from "@/data/projects"
import { CATEGORY_LABELS } from "@/data/projects"

interface ServicePageViewProps {
  service: ServicePageData
  relatedProjects: readonly Project[]
}

export function ServicePageView({ service, relatedProjects }: ServicePageViewProps) {
  const relatedServices = getRelatedServices(service.relatedServiceSlugs)
  const contactHref = `/contato?area=${service.contactArea}`

  return (
    <div className="min-h-[100dvh] bg-[#0b0b0d] text-white select-text">
      <ServiceViewTracker
        serviceSlug={service.slug}
        serviceName={service.title}
        serviceCategory={service.contactArea}
      />
      <Navbar />

      <main className="pt-28 pb-16 sm:pt-36 sm:pb-24">
        <Container>
          <div className="mx-auto max-w-5xl">
            {/* Breadcrumb editorial + voltar */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-[#8a8f98]">
                <Link href="/" className="transition-colors hover:text-white">
                  Início
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-[#525660]" aria-hidden="true" />
                <Link href="/#servicos" className="transition-colors hover:text-white">
                  Serviços
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-[#525660]" aria-hidden="true" />
                <span className="text-white" aria-current="page">
                  {service.navLabel}
                </span>
              </nav>

              <Link
                href="/#servicos"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#8a8f98] transition-colors hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Todos os serviços
              </Link>
            </div>

            {/* Hero editorial da página de serviço */}
            <header className="border-b border-[#2b2d31] pb-12 sm:pb-14">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#c72c3b]">
                {service.kicker}
              </p>
              <h1 className="mt-4 font-sans text-3xl font-light leading-[1.1] tracking-[-0.03em] text-white text-balance sm:text-5xl md:text-6xl">
                {service.title}
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#b4b9c2] sm:text-lg">
                {service.opening}
              </p>
              <p className="mt-3 text-sm text-[#8a8f98]">{service.audienceNote}</p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <TrackedCtaLink
                  href={contactHref}
                  ctaText="Iniciar diagnóstico técnico"
                  buttonPosition="service_hero"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#c72c3b] px-8 py-4 text-sm font-medium text-white transition-colors hover:bg-[#a61f2c] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
                >
                  Iniciar diagnóstico técnico
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </TrackedCtaLink>
                <ServiceWhatsAppButton serviceTitle={service.title} position="service_hero" />
              </div>
            </header>

            {/* Dor do cliente & Abordagem Zuse Labs */}
            <section className="grid gap-12 border-b border-[#2b2d31] py-14 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a8f98]">
                  Cenário comum
                </p>
                <h2 className="mt-3 font-sans text-2xl font-light tracking-[-0.02em] text-white sm:text-3xl">
                  {service.painPointsTitle}
                </h2>
                <ul className="mt-6 divide-y divide-[#2b2d31] border-y border-[#2b2d31]">
                  {service.painPoints.map((point, index) => (
                    <li key={point} className="flex gap-4 py-4 text-sm leading-relaxed text-[#b4b9c2] sm:text-base">
                      <span className="shrink-0 font-mono text-xs text-[#c72c3b] pt-1">
                        0{index + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6 lg:border-l lg:border-[#2b2d31] lg:pl-12">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a8f98]">
                  Como a Zuse Labs resolve
                </p>
                <h2 className="mt-3 font-sans text-2xl font-light tracking-[-0.02em] text-white sm:text-3xl">
                  {service.approachTitle}
                </h2>
                <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#b4b9c2] sm:text-base">
                  {service.approachParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </section>

            {/* Entregas */}
            <section className="border-b border-[#2b2d31] py-14">
              <div className="max-w-3xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a8f98]">
                  Escopo e entregas
                </p>
                <h2 className="mt-3 font-sans text-2xl font-light tracking-[-0.02em] text-white sm:text-4xl">
                  {service.deliverablesTitle}
                </h2>
              </div>

              <div className="mt-10 grid gap-x-10 gap-y-8 border-t border-[#2b2d31] pt-8 sm:grid-cols-2">
                {service.deliverables.map((item, idx) => (
                  <div key={item.title} className="border-b border-[#2b2d31] pb-6">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#c72c3b]">0{idx + 1}</span>
                      <h3 className="font-sans text-lg font-normal tracking-tight text-white sm:text-xl">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#8a8f98] sm:text-base">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Método de engenharia */}
            <section className="border-b border-[#2b2d31] py-14">
              <div className="max-w-3xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a8f98]">
                  Método Zuse Labs
                </p>
                <h2 className="mt-3 font-sans text-2xl font-light tracking-[-0.02em] text-white sm:text-4xl">
                  Do diagnóstico à operação em produção, sem caixa-preta.
                </h2>
              </div>

              <ol className="mt-10 grid gap-8 border-t border-[#2b2d31] pt-8 sm:grid-cols-2 lg:grid-cols-4">
                {service.methodSteps.map((step) => (
                  <li key={step.number} className="flex flex-col">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-2xl font-light text-[#c72c3b]">
                        {step.number}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8a8f98]">
                        {step.phase}
                      </span>
                    </div>
                    <h3 className="mt-4 font-sans text-lg font-normal text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#8a8f98]">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Projetos relacionados reais */}
            {relatedProjects.length > 0 && (
              <section className="border-b border-[#2b2d31] py-14">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a8f98]">
                      Projetos em produção
                    </p>
                    <h2 className="mt-3 font-sans text-2xl font-light tracking-[-0.02em] text-white sm:text-4xl">
                      Cases relacionados
                    </h2>
                  </div>
                  <Link
                    href="/#projetos"
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#8a8f98] transition-colors hover:text-white"
                  >
                    Ver portfólio completo
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-8 border-t border-[#2b2d31]">
                  {relatedProjects.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/projetos/${project.slug}`}
                      className="group flex flex-col gap-3 border-b border-[#2b2d31] py-6 transition-colors hover:bg-[#121316] md:flex-row md:items-center md:justify-between md:gap-8"
                    >
                      <div className="md:w-1/3">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c72c3b]">
                          {CATEGORY_LABELS[project.category]}
                        </span>
                        <h3 className="mt-1 font-sans text-xl font-normal text-white transition-transform duration-300 group-hover:translate-x-1">
                          {project.name}
                        </h3>
                      </div>
                      <p className="text-sm leading-relaxed text-[#8a8f98] transition-colors group-hover:text-white md:flex-1">
                        {project.tagline}
                      </p>
                      <ArrowUpRight
                        className="h-5 w-5 shrink-0 text-[#8a8f98] transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#c72c3b]"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Perguntas Frequentes reais */}
            <section className="border-b border-[#2b2d31] py-14">
              <div className="mb-8 max-w-3xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a8f98]">
                  Dúvidas comuns
                </p>
                <h2 className="mt-3 font-sans text-2xl font-light tracking-[-0.02em] text-white sm:text-4xl">
                  Perguntas frequentes sobre {service.navLabel.toLowerCase()}
                </h2>
              </div>
              <ServiceFaqAccordion faqs={service.faqs} />
            </section>

            {/* Serviços correlatos */}
            {relatedServices.length > 0 && (
              <section className="border-b border-[#2b2d31] py-14">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a8f98]">
                  Serviços correlatos
                </p>
                <h2 className="mt-3 font-sans text-2xl font-light tracking-[-0.02em] text-white sm:text-3xl">
                  Outras frentes de engenharia da Zuse Labs
                </h2>

                <div className="mt-8 grid gap-6 sm:grid-cols-3">
                  {relatedServices.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/servicos/${rel.slug}`}
                      className="group flex flex-col justify-between border-t border-[#2b2d31] pt-5 transition-colors hover:border-[#c72c3b]"
                    >
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8a8f98]">
                          {rel.kicker}
                        </span>
                        <h3 className="mt-2 font-sans text-lg font-normal text-white group-hover:text-[#c72c3b] transition-colors">
                          {rel.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#8a8f98]">
                          {rel.opening}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#b4b9c2] group-hover:text-white">
                        Conhecer serviço
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#c72c3b]" aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Chamada final para diagnóstico */}
            <section className="pt-14">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <h2 className="font-sans text-2xl font-light tracking-[-0.02em] text-white sm:text-4xl">
                    {service.ctaTitle}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#8a8f98] sm:text-base">
                    {service.ctaDescription}
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <TrackedCtaLink
                    href={contactHref}
                    ctaText="Solicitar diagnóstico"
                    buttonPosition="service_bottom_cta"
                    className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#c72c3b] px-8 py-4 text-sm font-medium text-white transition-colors hover:bg-[#a61f2c] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
                  >
                    Solicitar diagnóstico
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </TrackedCtaLink>
                  <ServiceWhatsAppButton serviceTitle={service.title} position="service_bottom_cta" />
                </div>
              </div>
            </section>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  )
}
