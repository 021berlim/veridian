import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Container } from "@/components/layout/container"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { JsonLd } from "@/components/seo/json-ld"
import { TrackedEmailLink } from "@/components/analytics/tracked-links"
import { getLegalStructuredData, getPageMetadata } from "@/lib/seo"

export const metadata = getPageMetadata("termos")

const SECTIONS = [
  {
    title: "1. Aceitação dos Termos",
    body: [
      "Ao acessar o site institucional da Zuse Labs (www.zuselabs.com.br) ou utilizar o aplicativo corporativo ZUSE//SHADE ERP, você concorda integralmente com estes Termos de Serviço e com nossa Política de Privacidade.",
      "O uso do ZUSE//SHADE ERP é restrito a colaboradores, gestores e usuários expressamente autorizados pela Zuse Labs.",
    ],
  },
  {
    title: "2. Uso da Plataforma e Responsabilidades",
    body: [
      "Cada usuário é responsável pela confidencialidade de suas credenciais de acesso, código 2FA e PIN mestre do Cofre de Senhas, sendo vedado o compartilhamento de contas entre pessoas distintas.",
      "Todas as ações relevantes realizadas no sistema são registradas em trilha imutável de auditoria (WORM) para fins de segurança, governança e conformidade.",
    ],
  },
  {
    title: "3. Integrações de Terceiros (Google Agenda e Google Meet)",
    body: [
      "O ZUSE//SHADE oferece integração opcional com o Google Agenda e o Google Meet mediante autorização expressa via OAuth 2.0.",
      "A disponibilidade dos serviços de calendário e videoconferência de terceiros está sujeita aos termos e políticas da Google LLC. O usuário pode desconectar sua conta a qualquer momento na tela Minha Conta do ERP.",
    ],
  },
  {
    title: "4. Propriedade Intelectual",
    body: [
      "Todo o código-fonte, marcas, logotipos, interfaces, textos e ativos visuais do site www.zuselabs.com.br e do ZUSE//SHADE ERP são de propriedade exclusiva da Zuse Labs, protegidos pela legislação brasileira de direitos autorais e propriedade industrial.",
    ],
  },
  {
    title: "5. Limitação de Responsabilidade e Disponibilidade",
    body: [
      "A Zuse Labs emprega boas práticas de engenharia, criptografia e backups automatizados para manter a continuidade dos serviços, mas não garante disponibilidade ininterrupta em caso de falhas de terceiros, provedores de rede ou força maior.",
    ],
  },
  {
    title: "6. Alterações e Foro",
    body: [
      "Estes Termos de Serviço podem ser atualizados a qualquer momento, com a data de revisão exibida no topo desta página.",
      "Fica eleito o foro da comarca do Rio de Janeiro, RJ, sede da Zuse Labs no Brasil, para dirimir quaisquer controvérsias oriundas destes Termos.",
    ],
  },
] as const

export default function TermosPage() {
  return (
    <div className="min-h-[100dvh] bg-[#0b0b0d] text-white select-text">
      <JsonLd data={getLegalStructuredData("termos")} />
      <Navbar />

      <main className="pt-28 pb-20 sm:pt-36 sm:pb-28">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#8a8f98] transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Voltar ao início
            </Link>

            <header className="border-b border-[#2b2d31] pb-8">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#8a8f98]">
                Documento legal · Zuse Labs
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Termos de Serviço
              </h1>
              <p className="mt-3 text-sm text-[#8a8f98]">
                Última atualização: 18 de dezembro de 2026 · Zuse Labs
              </p>
            </header>

            <div className="mt-10 space-y-10">
              {SECTIONS.map((section) => (
                <section key={section.title} className="space-y-3">
                  <h2 className="text-lg font-medium tracking-tight text-white">
                    {section.title}
                  </h2>
                  <div className="space-y-3 text-sm leading-relaxed text-[#b4b9c2]">
                    {section.body.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-12 border-t border-[#2b2d31] pt-8 text-sm text-[#8a8f98]">
              Consulte também nossa{" "}
              <Link
                href="/privacidade"
                className="text-white underline underline-offset-4 hover:opacity-80"
              >
                Política de Privacidade
              </Link>{" "}
              ou fale conosco pelo e-mail{" "}
              <TrackedEmailLink
                href="mailto:contato@zuselabs.com.br"
                buttonPosition="terms_page"
                className="text-white underline underline-offset-4 hover:opacity-80"
              >
                contato@zuselabs.com.br
              </TrackedEmailLink>
              .
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  )
}
