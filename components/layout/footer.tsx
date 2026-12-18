"use client"

import Link from "next/link"
import { Mail } from "lucide-react"
import { FaInstagram, FaLinkedinIn } from "react-icons/fa6"
import { Container } from "@/components/layout/container"
import { Logo } from "@/components/layout/logo"
import { siteConfig } from "@/data/site"
import { useWebsiteCms } from "@/components/providers/cms-provider"
import { scrollToSection } from "@/lib/scroll"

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

  return (
    <footer className="zuse-m-footer bg-[#0b0b0d] py-10 text-white sm:py-12">
      <Container>
        <div className="zuse-m-footer-grid flex flex-col gap-8 border-b border-[#2b2d31] pb-8 md:flex-row md:items-center md:justify-between">
          {/* Marca + slogan em 1 linha */}
          <div>
            <Link href="/" className="inline-block transition-opacity hover:opacity-80">
              <Logo size="default" />
            </Link>
            <p className="zuse-m-footer-desc mt-2.5 text-sm font-normal text-[#8a8f98]">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Links enxutos + ícones sociais */}
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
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
              </ul>
            </nav>

            <div className="flex items-center gap-5">
              {socialLinks.instagram && (
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram da Zuse Labs"
                  title="Instagram"
                  className="text-[#8a8f98] transition-colors hover:text-white"
                >
                  <FaInstagram className="h-[18px] w-[18px]" />
                </a>
              )}

              {socialLinks.linkedin && (
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn da Zuse Labs"
                  title="LinkedIn"
                  className="text-[#8a8f98] transition-colors hover:text-white"
                >
                  <FaLinkedinIn className="h-[18px] w-[18px]" />
                </a>
              )}

              <a
                href={`mailto:${contact.email}`}
                aria-label={`Enviar e-mail para ${contact.email}`}
                title={contact.email}
                className="text-[#8a8f98] transition-colors hover:text-white"
              >
                <Mail className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>
        </div>

        <div className="zuse-m-footer-bottom flex items-center justify-center pt-6 text-center text-xs font-mono text-[#8a8f98]">
          <p>© {currentYear} Zuse Labs. Todos os direitos reservados.</p>
        </div>
      </Container>
    </footer>
  )
}
