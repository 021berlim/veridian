"use client"

import Link from "next/link"
import { Mail, Phone } from "lucide-react"
import { FaInstagram, FaLinkedinIn } from "react-icons/fa6"
import { Container } from "@/components/layout/container"
import { Logo } from "@/components/layout/logo"
import { siteConfig } from "@/data/site"
import { useWebsiteCms } from "@/components/providers/cms-provider"
import { CookieSettingsTrigger } from "@/components/analytics/cookie-settings-trigger"
import { scrollToSection } from "@/lib/scroll"
import { trackEmailClick, trackPhoneClick } from "@/lib/analytics/events"

const footerLinks = [
  { label: "Início", href: "#hero" },
  { label: "Projetos", href: "#projetos" },
  { label: "Serviços", href: "#servicos" },
  { label: "FAQ", href: "#faq" },
  { label: "Contato", href: "/contato" },
  { label: "Privacidade", href: "/privacidade" },
  { label: "Termos", href: "/termos" },
] as const

export function Footer() {
  const { contact, socialLinks } = useWebsiteCms()
  const currentYear = new Date().getFullYear()
  const phoneHref = `tel:+${siteConfig.contact.whatsapp}`

  return (
    <footer className="zuse-m-footer bg-[#0b0b0d] py-10 text-white sm:py-12">
      <Container>
        <div className="zuse-m-footer-grid flex flex-col gap-8 border-b border-[#2b2d31] pb-8 md:flex-row md:items-start md:justify-between">
          {/* Marca, slogan e dados oficiais */}
          <div className="space-y-2.5">
            <Link
              href="/"
              aria-label="Zuse Labs — Página inicial"
              className="inline-block transition-opacity hover:opacity-80"
            >
              <Logo size="default" />
            </Link>
            <p className="zuse-m-footer-desc text-sm font-normal text-[#8a8f98]">
              {siteConfig.name} · {siteConfig.tagline}
            </p>
            <p className="text-xs text-[#8a8f98]">
              {siteConfig.location.label} · {siteConfig.location.coverage}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-[#b4b9c2]">
              <a
                href={phoneHref}
                onClick={() => trackPhoneClick("footer")}
                aria-label={`Ligar para Zuse Labs no ${siteConfig.contact.phoneDisplay}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-[#8a8f98]" aria-hidden="true" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${contact.email}`}
                onClick={() => trackEmailClick("footer")}
                aria-label={`Enviar e-mail para ${contact.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-[#8a8f98]" aria-hidden="true" />
                <span>{contact.email}</span>
              </a>
            </div>
          </div>

          {/* Links enxutos + ícones sociais */}
          <div className="flex flex-col gap-6 md:items-end">
            <nav aria-label="Navegação do rodapé">
              <ul className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
                {footerLinks.map((link) => {
                  const isHash = link.href.startsWith("#")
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
                <li>
                  <CookieSettingsTrigger
                    label="Cookies"
                    className="text-sm font-light text-[#8a8f98] transition-colors hover:text-white"
                  />
                </li>
              </ul>
            </nav>

            <div className="flex flex-wrap items-center gap-5">
              {socialLinks.instagram && (
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram oficial da Zuse Labs (@getzuse)"
                  title="Instagram @getzuse"
                  className="inline-flex items-center gap-1.5 text-xs text-[#8a8f98] transition-colors hover:text-white"
                >
                  <FaInstagram className="h-[17px] w-[17px]" aria-hidden="true" />
                  <span>@getzuse</span>
                </a>
              )}

              {socialLinks.linkedin && (
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn oficial da Zuse Labs"
                  title="LinkedIn Zuse Labs"
                  className="inline-flex items-center gap-1.5 text-xs text-[#8a8f98] transition-colors hover:text-white"
                >
                  <FaLinkedinIn className="h-[17px] w-[17px]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="zuse-m-footer-bottom flex flex-col items-center justify-between gap-2 pt-6 text-center text-xs font-mono text-[#8a8f98] sm:flex-row sm:text-left">
          <p>© {currentYear} {siteConfig.name}. Todos os direitos reservados.</p>
          <p>CNPJ {siteConfig.cnpj}</p>
        </div>
      </Container>
    </footer>
  )
}
