import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Container } from "@/components/layout/container"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

export const metadata: Metadata = {
  title: "Política de Privacidade | Zuse Labs",
  description:
    "Política de Privacidade da Zuse Labs e do sistema ZUSE//SHADE ERP, incluindo tratamento de dados conforme a LGPD e a Política de Dados de Usuário dos Serviços de API do Google.",
  alternates: {
    canonical: "/privacidade",
  },
}

const SECTIONS = [
  {
    title: "1. Controlador e Escopo",
    body: [
      "Esta Política de Privacidade descreve como a Zuse Labs coleta, utiliza, armazena e protege dados pessoais em seu site institucional (zuselabs.com.br) e em seus aplicativos corporativos, incluindo o ZUSE//SHADE ERP.",
      "O tratamento de dados segue integralmente a Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018) e os padrões internacionais de segurança da informação.",
    ],
  },
  {
    title: "2. Dados Coletados",
    body: [
      "Site institucional: nome, e-mail corporativo, telefone, empresa e informações fornecidas voluntariamente no formulário de contato ou diagnóstico técnico.",
      "Aplicativo ZUSE//SHADE ERP: credenciais de autenticação corporativa, cargo/setor organizacional, registros operacionais de projetos, clientes, lançamentos financeiros e trilha imutável de auditoria.",
      "Integração opcional com Google Agenda e Google Meet: quando autorizada explicitamente pelo usuário via OAuth 2.0, acessamos apenas o endereço de e-mail da conta Google (userinfo.email) e a permissão para listar, criar e atualizar eventos de calendário (calendar.events).",
    ],
  },
  {
    title: "3. Uso de Dados das APIs do Google (Limited Use)",
    body: [
      "O uso e a transferência pelo ZUSE//SHADE de informações recebidas das APIs do Google obedecem integralmente à Política de Dados de Usuário dos Serviços de API do Google (Google API Services User Data Policy), incluindo os requisitos de Uso Limitado (Limited Use).",
      "Os dados obtidos do Google Agenda são utilizados exclusivamente para: (a) exibir os próximos compromissos do usuário conectado dentro do ERP; (b) agendar reuniões comerciais ou técnicas com geração automática de link do Google Meet; e (c) enviar convites oficiais aos participantes informados pelo próprio usuário.",
      "A Zuse Labs não vende, não aluga, não compartilha dados do Google com terceiros para fins publicitários e não utiliza dados obtidos das APIs do Google para treinar modelos generalizados de inteligência artificial ou machine learning.",
    ],
  },
  {
    title: "4. Segurança e Armazenamento",
    body: [
      "Tokens de atualização (refresh tokens) do Google OAuth 2.0 são criptografados em repouso no banco de dados PostgreSQL utilizando criptografia de envelope AES-256-GCM, protegida por chave mestra isolada no servidor.",
      "Todas as comunicações trafegam sob HTTPS/TLS, com controle de acesso baseado em funções e permissões (IAM/PBAC) e registro imutável de auditoria para eventos críticos.",
    ],
  },
  {
    title: "5. Revogação e Direitos do Titular (LGPD)",
    body: [
      "O usuário pode desconectar sua conta do Google Agenda a qualquer momento na tela Minha Conta do ZUSE//SHADE, o que revoga imediatamente o token junto ao Google e exclui o vínculo armazenado em nossos servidores. Também é possível revogar o acesso diretamente em myaccount.google.com/permissions.",
      "Nos termos da LGPD, você pode solicitar confirmação de tratamento, acesso, correção, portabilidade ou eliminação de dados pessoais enviando e-mail para contato@zuselabs.com.br.",
    ],
  },
  {
    title: "6. Retenção e Atualizações",
    body: [
      "Os dados são mantidos apenas pelo período necessário ao cumprimento das finalidades operacionais, contratuais ou obrigações legais aplicáveis.",
      "Esta política pode ser atualizada periodicamente. A data da última revisão estará sempre indicada no topo desta página.",
    ],
  },
] as const

export default function PrivacidadePage() {
  return (
    <div className="min-h-[100dvh] bg-[#0b0b0d] text-white select-text">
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
                Documento legal · LGPD &amp; Google APIs
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Política de Privacidade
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
              Dúvidas sobre privacidade ou proteção de dados? Entre em contato pelo e-mail{" "}
              <a
                href="mailto:contato@zuselabs.com.br"
                className="text-white underline underline-offset-4 hover:opacity-80"
              >
                contato@zuselabs.com.br
              </a>
              .
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  )
}
