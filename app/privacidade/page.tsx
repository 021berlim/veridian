import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Container } from "@/components/layout/container"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { JsonLd } from "@/components/seo/json-ld"
import { CookieSettingsTrigger } from "@/components/analytics/cookie-settings-trigger"
import { TrackedEmailLink } from "@/components/analytics/tracked-links"
import { getLegalStructuredData, getPageMetadata } from "@/lib/seo"

export const metadata = getPageMetadata("privacidade")

const SECTIONS = [
  {
    title: "1. Controlador e Escopo",
    body: [
      "Esta Política de Privacidade descreve como a Zuse Labs coleta, utiliza, armazena e protege dados pessoais em seu site institucional (www.zuselabs.com.br) e em seus aplicativos corporativos, incluindo o ZUSE//SHADE ERP.",
      "O tratamento de dados segue integralmente a Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018) e os padrões internacionais de segurança da informação.",
    ],
  },
  {
    title: "2. Dados Coletados",
    body: [
      "Site institucional: nome, e-mail corporativo, telefone, empresa e informações fornecidas voluntariamente no formulário de contato ou diagnóstico técnico, além de parâmetros de origem de campanha (UTM, página de entrada e referenciador) para identificar qual canal originou o contato.",
      "Dados de navegação e medição (mediante consentimento): páginas visitadas, interações com botões de contato e origem do tráfego, sempre sem inclusão de dados pessoais em URLs ou eventos de camada de dados.",
      "Aplicativo ZUSE//SHADE ERP: credenciais de autenticação corporativa, cargo/setor organizacional, registros operacionais de projetos, clientes, lançamentos financeiros e trilha imutável de auditoria.",
      "Integração opcional com Google Agenda e Google Meet: quando autorizada explicitamente pelo usuário via OAuth 2.0, acessamos apenas o endereço de e-mail da conta Google (userinfo.email) e a permissão para listar, criar e atualizar eventos de calendário (calendar.events).",
    ],
  },
  {
    title: "3. Cookies, Medição e Consentimento (LGPD e Consent Mode v2)",
    body: [
      "Utilizamos o Google Tag Manager como gerenciador central de tags, operando sob o Modo de Consentimento do Google (Consent Mode v2). Por padrão, cookies de medição (analytics_storage) e de anúncios (ad_storage, ad_user_data e ad_personalization) permanecem negados até que você registre sua escolha no aviso de cookies.",
      "Ferramentas empregadas mediante consentimento: (a) Google Analytics 4 — medição de audiência, páginas acessadas, origem de tráfego e desempenho do site; (b) Meta Pixel e Meta Conversions API (API de Conversões) — mensuração de conversões (envio de formulário e clique em WhatsApp) com deduplicação por identificador técnico de evento; (c) Google Ads — preparação de medição de conversões para futuras campanhas.",
      "Também utilizamos Vercel Analytics para telemetria agregada de desempenho sem cookies de rastreamento individual.",
      "Quando você consente expressamente com a categoria de Anúncios e envia o formulário de diagnóstico, o e-mail e o telefone informados podem ser convertidos em hash criptográfico irreversível (SHA-256) no servidor exclusivamente para correspondência técnica de conversão na Meta Conversions API ou em conversões otimizadas do Google Ads. Sem consentimento de anúncios, esses envios são integralmente bloqueados.",
      "Você pode aceitar, recusar ou alterar suas preferências de cookies a qualquer momento clicando no botão \"Gerenciar preferências de cookies\" nesta página ou em \"Cookies\" no rodapé do site.",
    ],
  },
  {
    title: "4. Uso de Dados das APIs do Google (Limited Use)",
    body: [
      "O uso e a transferência pelo ZUSE//SHADE de informações recebidas das APIs do Google obedecem integralmente à Política de Dados de Usuário dos Serviços de API do Google (Google API Services User Data Policy), incluindo os requisitos de Uso Limitado (Limited Use).",
      "Os dados obtidos do Google Agenda são utilizados exclusivamente para: (a) exibir os próximos compromissos do usuário conectado dentro do ERP; (b) agendar reuniões comerciais ou técnicas com geração automática de link do Google Meet; e (c) enviar convites oficiais aos participantes informados pelo próprio usuário.",
      "A Zuse Labs não vende, não aluga, não compartilha dados do Google com terceiros para fins publicitários e não utiliza dados obtidos das APIs do Google para treinar modelos generalizados de inteligência artificial ou machine learning.",
    ],
  },
  {
    title: "5. Segurança e Armazenamento",
    body: [
      "Tokens de atualização (refresh tokens) do Google OAuth 2.0 são criptografados em repouso no banco de dados PostgreSQL utilizando criptografia de envelope AES-256-GCM, protegida por chave mestra isolada no servidor.",
      "Todas as comunicações trafegam sob HTTPS/TLS, com controle de acesso baseado em funções e permissões (IAM/PBAC) e registro imutável de auditoria para eventos críticos.",
    ],
  },
  {
    title: "6. Revogação e Direitos do Titular (LGPD)",
    body: [
      "Cookies e medição do site: você pode revogar ou ajustar seu consentimento a qualquer momento pelo controle \"Gerenciar preferências de cookies\" abaixo ou no rodapé do site, com efeito imediato sobre as tags de medição e anúncios.",
      "O usuário pode desconectar sua conta do Google Agenda a qualquer momento na tela Minha Conta do ZUSE//SHADE, o que revoga imediatamente o token junto ao Google e exclui o vínculo armazenado em nossos servidores. Também é possível revogar o acesso diretamente em myaccount.google.com/permissions.",
      "Nos termos da LGPD, você pode solicitar confirmação de tratamento, acesso, correção, portabilidade ou eliminação de dados pessoais enviando e-mail para contato@zuselabs.com.br.",
    ],
  },
  {
    title: "7. Retenção e Atualizações",
    body: [
      "Os dados são mantidos apenas pelo período necessário ao cumprimento das finalidades operacionais, contratuais ou obrigações legais aplicáveis.",
      "Esta política pode ser atualizada periodicamente. A data da última revisão estará sempre indicada no topo desta página.",
    ],
  },
] as const

export default function PrivacidadePage() {
  return (
    <div className="min-h-[100dvh] bg-[#0b0b0d] text-white select-text">
      <JsonLd data={getLegalStructuredData("privacidade")} />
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
                Última atualização: 23 de dezembro de 2026 · Zuse Labs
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

            <div className="mt-12 flex flex-col gap-5 border-t border-[#2b2d31] pt-8 text-sm text-[#8a8f98] sm:flex-row sm:items-center sm:justify-between">
              <p>
                Dúvidas sobre privacidade ou proteção de dados? Entre em contato pelo e-mail{" "}
                <TrackedEmailLink
                  href="mailto:contato@zuselabs.com.br"
                  buttonPosition="privacy_page"
                  className="text-white underline underline-offset-4 hover:opacity-80"
                >
                  contato@zuselabs.com.br
                </TrackedEmailLink>
                .
              </p>
              <CookieSettingsTrigger
                label="Gerenciar preferências de cookies"
                className="inline-flex shrink-0 items-center justify-center rounded-full border border-[#2b2d31] px-5 py-2.5 text-xs font-medium text-[#d4d7dd] transition-colors hover:border-[#c72c3b] hover:text-white"
              />
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  )
}
