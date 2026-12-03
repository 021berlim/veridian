"use client"

import Link from "next/link"
import { Mail } from "lucide-react"
import { FaInstagram, FaLinkedinIn } from "react-icons/fa6"
import { Container } from "@/components/layout/container"
import { Logo } from "@/components/layout/logo"
import { siteConfig } from "@/data/site"
import { scrollToSection } from "@/lib/scroll"

const footerSections = [
  {
    title: "Navegação",
    links: [
      { label: "Início", href: "#hero" },
      { label: "Tecnologias", href: "#tecnologias" },
      { label: "Projetos", href: "#projetos" },
      { label: "Método", href: "#processo" },
      { label: "Serviços", href: "#servicos" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Serviços",
    links: [
      { label: "Software sob medida", href: "#servicos" },
      { label: "Suporte e Manutenção", href: "#servicos" },
      { label: "Cibersegurança", href: "#servicos" },
      { label: "Inteligência Artificial", href: "#servicos" },
    ],
  },
  {
    title: "Presença",
    links: [
      { label: "Instagram", href: "https://www.instagram.com/getzuse/" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/zuselabs/" },
      { label: "Contato", href: "/contato" },
    ],
  },
] as const

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="zuse-m-footer bg-[#0b0b0d] py-16 text-white sm:py-20">
      <Container>
        {/* Barra Superior da Marca + Ícones de Contato */}
        <div className="flex flex-col gap-6 border-b border-[#2b2d31] pb-10 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="inline-block transition-opacity hover:opacity-80">
            <Logo size="lg" />
          </Link>

          <div className="flex items-center gap-5">
            <a
              href="https://www.instagram.com/getzuse/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Zuse Labs"
              title="Instagram"
              className="text-[#8a8f98] transition-colors hover:text-white"
            >
              <FaInstagram className="h-5 w-5" />
            </a>

            <a
              href="https://www.linkedin.com/company/zuselabs/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn da Zuse Labs"
              title="LinkedIn"
              className="text-[#8a8f98] transition-colors hover:text-white"
            >
              <FaLinkedinIn className="h-5 w-5" />
            </a>

            <a
              href={`mailto:${siteConfig.contact.email}`}
              aria-label={`Enviar e-mail para ${siteConfig.contact.email}`}
              title={siteConfig.contact.email}
              className="text-[#8a8f98] transition-colors hover:text-white"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="zuse-m-footer-grid grid gap-12 border-b border-[#2b2d31] py-12 lg:grid-cols-12 lg:gap-16 lg:py-14">
          {/* Descrição da Marca */}
          <div className="lg:col-span-5">
            <p className="zuse-m-footer-desc max-w-sm text-sm font-normal leading-relaxed text-[#8a8f98]">
              {siteConfig.description}
            </p>
          </div>

          {/* Colunas de Links Textuais Limpos */}
          <div className="zuse-m-footer-cols grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {footerSections.map((section) => (
              <div key={section.title}>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#8a8f98]">
                  {section.title}
                </span>
                <ul className="mt-4 space-y-3">
                  {section.links.map((link) => {
                    const isHash = link.href.startsWith("#")
                    const isExternal = link.href.startsWith("http")
                    return (
                      <li key={link.label}>
                        {isHash ? (
                          <button
                            type="button"
                            onClick={() => scrollToSection(link.href)}
                            className="text-sm font-light text-[#8a8f98] transition-colors hover:text-white"
                          >
                            {link.label}
                          </button>
                        ) : isExternal ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-light text-[#8a8f98] transition-colors hover:text-white"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <Link
                            href={link.href}
                            className="text-sm font-light text-[#8a8f98] transition-colors hover:text-white"
                          >
                            {link.label}
                          </Link>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Linha Inferior com Copyright Centralizado e Ano Dinâmico */}
        <div className="zuse-m-footer-bottom flex items-center justify-center pt-8 text-center text-xs font-mono text-[#8a8f98]">
          <p>© {currentYear} Zuse Labs. Todos os direitos reservados.</p>
        </div>
      </Container>
    </footer>
  )
}
