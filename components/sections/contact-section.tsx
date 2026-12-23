"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa6"
import { Container } from "@/components/layout/container"
import { landingContent } from "@/data/site"
import { openWhatsApp } from "@/lib/whatsapp"
import { trackCtaClick, trackWhatsAppClick } from "@/lib/analytics/events"

const ENGAGEMENT_SPECS = [
  {
    label: "Retorno técnico",
    value: "Em até 1 dia útil",
    detail: "Análise direta por um líder de engenharia, sem triagem comercial.",
  },
  {
    label: "Briefing guiado",
    value: "Menos de 2 minutos",
    detail: "Mapeamento objetivo de cenário, escala e contexto arquitetural.",
  },
  {
    label: "Confidencialidade",
    value: "Sigilo sob NDA",
    detail: "Proteção integral de dados, infraestrutura e propriedade intelectual.",
  },
] as const

export function ContactSection() {
  return (
    <section
      id="contato"
      className="zuse-m-contact border-b border-[#2b2d31] bg-[#0b0b0d] py-16 text-white md:py-24"
    >
      <Container>
        <div className="zuse-m-contact-grid grid items-start gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Coluna Esquerda — Chamada Editorial */}
          <div className="lg:col-span-7">
            <h2 className="zuse-m-contact-h2 font-sans text-3xl font-light leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
              {landingContent.contact.title}
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#8a8f98] md:text-lg">
              {landingContent.contact.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contato"
                onClick={() =>
                  trackCtaClick({
                    ctaText: "Iniciar diagnóstico do projeto",
                    destination: "/contato",
                    buttonPosition: "home_contact_section",
                  })
                }
                className="zuse-m-contact-btn group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#c72c3b] px-8 py-4 text-sm font-medium text-white transition-colors hover:bg-[#a61f2c]"
              >
                Iniciar diagnóstico do projeto
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <button
                type="button"
                onClick={() => {
                  trackWhatsAppClick({ buttonPosition: "home_contact_section" })
                  openWhatsApp()
                }}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#2b2d31] px-7 py-4 text-sm font-medium text-[#d4d7dd] transition-colors hover:border-[#c72c3b] hover:text-white"
              >
                <FaWhatsapp className="h-4 w-4 text-[#c72c3b]" />
                Falar direto no WhatsApp
              </button>
            </div>
          </div>

          {/* Coluna Direita — Ficha Editorial de Atendimento (sem cards) */}
          <div className="lg:col-span-5 lg:border-l lg:border-[#2b2d31] lg:pl-12">
            <ul className="divide-y divide-[#2b2d31] border-y border-[#2b2d31]">
              {ENGAGEMENT_SPECS.map((spec) => (
                <li key={spec.label} className="py-5 first:pt-5 last:pb-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8a8f98]">
                      {spec.label}
                    </span>
                    <span className="font-sans text-base font-light tracking-tight text-white sm:text-lg">
                      {spec.value}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#8a8f98]">
                    {spec.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}
