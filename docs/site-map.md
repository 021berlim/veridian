# Mapa de Arquitetura e Auditoria Técnica — Zuse Labs

> **Workspace:** `C:\Users\joao.motta\Documents\Sistemas\veridian`  
> **Stack:** Next.js `16.0.10` (App Router) · React `19.2.0` · TypeScript `5` · Tailwind CSS `4.1.9` · GSAP `3.15.0` · Framer Motion `12.41.0` · Lenis `1.3.24` · Vercel Analytics `1.3.1`  
> **Domínio configurado (`data/site.ts`):** `process.env.NEXT_PUBLIC_SITE_URL || "https://zuselabs.com"`  
> **Contato configurado:** E-mail `atendimento.zuse@gmail.com` (`data/site.ts`) · WhatsApp `+55 (21) 97129-8668` (`lib/whatsapp.ts`)

---

## 1. Árvore Completa de Rotas

### 1.1 Rotas Públicas (App Router)

| Rota | Arquivo | Tipo de Renderização | `title` atual | `canonical` atual | Indexação (`robots` / `sitemap.xml`) |
|---|---|---|---|---|---|
| `/` | `app/page.tsx` | Server Component (com filhos 100% Client) | `Zuse Labs \| Engenharia de Software, TI e Inteligência Artificial` | `https://zuselabs.com` (via `RootLayout`) | `index, follow` · Presente em `public/sitemap.xml` |
| `/contato` | `app/contato/page.tsx` | Server Component + `<Suspense>` + `ContactOnboarding` (Client) | `Iniciar Projeto \| Zuse Labs` | **Ausente** (herda `https://zuselabs.com` do `RootLayout`) | `index, follow` (herdado) · **Ausente** em `public/sitemap.xml` |
| `/projetos/[slug]` (16 rotas estáticas) | `app/projetos/[slug]/page.tsx` | SSG via `generateStaticParams()` (16 slugs) | `{project.name} \| Zuse Labs` | **Ausente** (herda `https://zuselabs.com` do `RootLayout`) | `index, follow` (herdado) · **Todas as 16 ausentes** em `public/sitemap.xml` |

#### Slugs gerados estaticamente em `/projetos/[slug]` (`data/projects.ts`)

| # | Slug | Nome | Categoria | Editorial completo? | Mídias reais vs mock |
|---|---|---|---|---|---|
| 1 | `/projetos/fernanda-talavera` | Fernanda Talavera | `software` | Sim (2 seções + 3 stats) | Reais (`.webp` + `walkthrough.webm`) |
| 2 | `/projetos/erp-multiusuario` | ERP multiusuário | `software` | Sim (3 seções + 4 stats) | Reais (`.png`) |
| 3 | `/projetos/e-ppgfil` | e-PPGFIL | `software` | Sim (2 seções + 4 stats) | Reais (`.png`) |
| 4 | `/projetos/fila-cadunico` | Fila CadÚnico | `software` | Sim (2 seções + 4 stats) | Reais (`.png`) |
| 5 | `/projetos/cortana` | Cortana | `ia` | Sim (2 seções + 4 stats) | Reais (`.png`) |
| 6 | `/projetos/nexus-telemetry` | Nexus Telemetry | `software` | **Não** (`editorial` omitido) | Mock (`/projects/mock/nexus-telemetry.svg`) |
| 7 | `/projetos/medcore-prontuario` | MedCore Prontuário | `software` | **Não** | Mock (`/projects/mock/medcore-prontuario.svg`) |
| 8 | `/projetos/veritas-aml` | Veritas AML Engine | `ia` | **Não** | Mock (`/projects/mock/veritas-aml.svg`) |
| 9 | `/projetos/sentinel-soc` | Sentinel SOC 360 | `seguranca` | **Não** | Mock (`/projects/mock/sentinel-soc.svg`) |
| 10 | `/projetos/agroflow-erp` | AgroFlow Gestão Agrícola | `software` | **Não** | Mock (`/projects/mock/agroflow-erp.svg`) |
| 11 | `/projetos/aura-copilot-juridico` | Aura Copiloto Jurídico | `ia` | **Não** | Mock (`/projects/mock/aura-copilot-juridico.svg`) |
| 12 | `/projetos/vortex-fleet` | Vortex Gestão de Frotas | `software` | **Não** | Mock (`/projects/mock/vortex-fleet.svg`) |
| 13 | `/projetos/aegis-vault-iam` | Aegis Vault & IAM | `seguranca` | **Não** | Mock (`/projects/mock/aegis-vault-iam.svg`) |
| 14 | `/projetos/pulse-noc-monitor` | Pulse NOC Sustentação | `suporte` | **Não** | Mock (`/projects/mock/pulse-noc-monitor.svg`) |
| 15 | `/projetos/lumen-fintech-core` | Lumen Core Bancário | `software` | **Não** | Mock (`/projects/mock/lumen-fintech-core.svg`) |
| 16 | `/projetos/synth-vision-qa` | SynthVision Inspeção | `ia` | **Não** | Mock (`/projects/mock/synth-vision-qa.svg`) |
| 17 | `/projetos/atlas-gov-compras` | Atlas Compras Públicas | `software` | **Não** | Mock (`/projects/mock/atlas-gov-compras.svg`) |
| 18 | `/projetos/bastion-pentest-hub` | Bastion AppSec Hub | `seguranca` | **Não** | Mock (`/projects/mock/bastion-pentest-hub.svg`) |
| 19 | `/projetos/echo-voice-agent` | Echo Central de Voz IA | `ia` | **Não** | Mock (`/projects/mock/echo-voice-agent.svg`) |
| 20 | `/projetos/helios-service-desk` | Helios Enterprise Desk | `suporte` | **Não** | Mock (`/projects/mock/helios-service-desk.svg`) |

> **Observação crítica:** São **20 projetos** em `data/projects.ts` (5 com `editorial` completo e screenshots reais; 15 sem `editorial`, usando SVGs em `public/projects/mock/`). Nos 15 projetos sem `editorial`, `CaseArticle` (`components/projects/case/case-article.tsx`) **não renderiza** os campos `context`, `challenge`, `solution` e `result` — apenas o cabeçalho (`name`, `tagline`, `stack`), a imagem hero e a galeria de 1 imagem (páginas extremamente rasas/"thin content" para SEO).

### 1.2 Rotas Privadas, Internas e APIs

| Rota | Arquivo | Método / Proteção | Finalidade |
|---|---|---|---|
| `/api/leads` | `app/api/leads/route.ts` | `POST` · Bearer opcional via `TYPEBOT_WEBHOOK_SECRET` | Recebe leads do WhatsApp/Typebot, valida via `normalizeWhatsAppLead` (`lib/leads/validation.ts`) e encaminha para `LEAD_CRM_WEBHOOK_URL` (se configurado) ou apenas faz `console.log`. **Sem persistência em banco** (código Prisma/Drizzle comentado). |
| `/dev/screens/[slug]/[device]` | `app/dev/screens/[slug]/[device]/page.tsx` | `GET` · Retorna `notFound()` quando `NODE_ENV === "production"` | Renderiza telas sintéticas (`1920x1200` laptop / `1170x2532` phone) para captura de screenshots de `erp-multiusuario`, `e-ppgfil`, `fila-cadunico` (apenas phone) e `cortana` via `scripts/capture-screens.mjs`. |

### 1.3 Endpoints Estáticos de Descoberta e Identidade (`public/` e `app/`)

- `public/robots.txt`: permite `User-agent: *` e crawlers de IA (`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `Amazonbot`, `CCBot`). Aponta `Sitemap: https://zuselabs.com/sitemap.xml` e `Host: zuselabs.com`. **Não** possui `Disallow: /api/` nem `Disallow: /dev/`.
- `public/sitemap.xml`: estático, contém **apenas 1 URL** (`https://zuselabs.com/`, `lastmod: 2026-10-27`).
- `public/llms.txt`: resumo estruturado em Markdown para LLMs. Contém **3 inconsistências reais** (ver Seção 4.2).
- `public/site.webmanifest`: PWA manifest (`name: "Zuse Labs"`, `short_name: "Zuse"`, `theme_color: "#c72c3b"`).
- `app/opengraph-image.png`, `app/twitter-image.png`, `app/icon.svg`, `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico` (duplicados também em `public/`).

---

## 2. Seções por Página, Hierarquia de Headings (H1–H3), Textos e Links

### 2.1 Home (`/`) — `app/page.tsx`

Envolvida por `RootLayout` (`<Intro />`, `<SmoothScroll>`, `<WhatsAppButton />`, `<Analytics />`) e injeta `<JsonLd data={getHomeStructuredData()} />` (Organization, WebSite, WebPage, 4× Service, FAQPage).

#### Ordem real das seções e headings

| Ordem | Componente | ID / Âncora | Headings reais (H1–H3) | Textos principais |
|---|---|---|---|---|
| Global | `Navbar` | `#zuse-main-header` | *(nenhum)* | Links de navegação + CTA "Iniciar projeto" |
| 1 | `Hero` | `#hero` | **H1:** `Você sonha, a gente compila.` | Subtítulo: *"Desenvolvimento de software sob medida e plataformas digitais para digitalizar processos, eliminar retrabalho e acelerar sua operação."* · CTAs: `Conhecer serviços` (scroll `#servicos`), `Iniciar conversa` (`/contato`) · `PhoneMockup` rotacionando 11 telas em AVIF/WebP |
| 2 | `ClientsCarousel` | `#tecnologias` | *(nenhum — apenas `<span>`)* | Rótulo: `Empresas que confiam na ZUSE` · 8 marcas fictícias/ilustrativas em carrossel contínuo (`VALKORA INDUSTRIES`, `KRONOS CAPITAL`, `AETHERIS BIOSCIENCE`, `MONOLITH INFRASTRUCTURE`, `VERDANTIA GLOBAL AGRO`, `NEXAERO LOGISTICS`, `SOLARIS ENERGY GRID`, `OBSIDIAN HOLDINGS`). **Atenção:** o `id="tecnologias"` está neste carrossel de clientes, não na `techStack` (que existe em `data/site.ts` mas não é renderizada em nenhuma seção). |
| 3 | `KeynoteSection` | *(sem `id`)* | *(nenhum — usa `<span>` e `<p>`)* | 4 pilares com pin/scrub GSAP: `Software.`, `Suporte.`, `Segurança.`, `IA.` + descrições curtas. |
| 4 | `ManifestoSection` | `#manifesto` | *(nenhum — usa `<div>` com 29 `<span>` por palavra)* | Texto completo: *"VOCÊ SONHA, A GENTE COMPILA. TRANSFORMAMOS DESAFIOS OPERACIONAIS EM SISTEMAS SOB MEDIDA. DA DIGITALIZAÇÃO À RETAGUARDA CRÍTICA, CONSTRUÍMOS PLATAFORMAS QUE ELIMINAM RETRABALHO E LEVAM SEU NEGÓCIO AO PRÓXIMO NÍVEL."* |
| 5 | `ProjectsSection` | `#projetos` | **H2:** `Projetos que já estão em produção.` <br> **H3 (×N cards):** `{project.name}` | Subtítulo: *"Sistemas reais, construídos sob medida."* · Filtros: `Todos`, `Software`, `Suporte`, `Segurança`, `IA` · Desktop exibe `DesktopBentoGrid` (lote inicial de 6 cards; botão expande para carrossel com todos os 20) · Mobile exibe `MobileProjectsCarousel`. |
| 6 | `ProcessSection` | `#processo` | **H2:** `Método de engenharia transparente e orientado a resultados.` <br> **H3 (×4):** `Mapeamento rigoroso e requisitos` · `Desenvolvimento modular` · `Testes e segurança` · `Monitoramento contínuo` | Subtítulo: *"Da concepção técnica à sustentação em produção, cada etapa é executada com critério e transparência."* · 4 fases (`01 DIAGNÓSTICO`, `02 CONSTRUÇÃO`, `03 HOMOLOGAÇÃO`, `04 SUSTENTAÇÃO`) em trilha horizontal GSAP ScrollTrigger. |
| 7 | `ServicesSection` | `#servicos` | **H2:** `Serviços` <br> **H3 (×4):** `Desenvolvimento de Software sob medida` · `Suporte e Manutenção de TI` · `Cibersegurança` · `Automação e Inteligência Artificial` | Subtítulo: *"Atuação especializada nas camadas críticas da tecnologia empresarial."* · Cada linha é um `<Link>` para `/contato?area={software\|suporte\|seguranca\|ia}` com `summary` + `description`. |
| 8 | `FAQSection` | `#faq` | **H2:** `Perguntas Frequentes` <br> *(perguntas dentro de `AccordionTrigger` renderizam `<h3>` do Radix UI)* | Subtítulo: *"Esclarecimentos diretos sobre nossa atuação e formato de trabalho."* · 5 perguntas/respostas em Radix Accordion (fechadas por padrão). |
| 9 | `ContactSection` | `#contato` | **H2:** `Vamos projetar o próximo capítulo da sua tecnologia?` | Kicker `DIAGNÓSTICO TÉCNICO` · Descrição + CTAs (`Iniciar diagnóstico do projeto` → `/contato` e `Falar direto no WhatsApp` → evento `zuse-open-whatsapp` / `api.whatsapp.com`) · `<dl>` com 3 specs (`Em até 1 dia útil`, `Menos de 2 minutos`, `Sigilo sob NDA`). |
| Global | `Footer` | *(sem `id`)* | *(nenhum — usa `<span>`)* | Descrição da marca, 3 colunas (`Navegação`, `Serviços`, `Presença`), ícones sociais, copyright dinâmico `© {currentYear} Zuse Labs. Todos os direitos reservados.` |

#### Links Internos e Externos da Home

- **Internos via `<Link>` (rastreáveis por crawlers):**
  - `/contato` (Navbar CTA, Hero CTA, ContactSection CTA, Footer "Contato")
  - `/contato?area=software`, `/contato?area=suporte`, `/contato?area=seguranca`, `/contato?area=ia` (`ServicesSection`)
  - `/projetos/{slug}` (`DesktopBentoGrid` / `MobileProjectsCarousel` — apenas os cards montados no DOM atual)
  - `/` (Footer Logo)
- **Navegação via `<button onClick>` (NÃO são `<a href>`):**
  - **Todos os itens da Navbar** (`Início`, `Sobre`, `Tecnologias`, `Manifesto`, `Serviços`, `Método`, `Projetos`, `FAQ`, `Contato`) usam `<button>` + `scrollToSection()` ou `window.location.href = "/contato"`.
  - **Todos os links de âncora do Footer** (`#hero`, `#tecnologias`, `#projetos`, `#processo`, `#servicos`, `#faq` e os 4 itens de `Serviços`) também usam `<button>` + `scrollToSection()`.
  - Botão `Conhecer serviços` no Hero usa `<button>` + `scrollToSection("#servicos")`.
  - Botão `Falar direto no WhatsApp` (`ContactSection` e `WhatsAppButton`) dispara `CustomEvent("zuse-open-whatsapp")` no desktop e `window.location.href` no mobile.
- **Externos (`<a target="_blank" rel="noopener noreferrer">`):**
  - `https://www.instagram.com/getzuse/` (Footer)
  - `https://www.linkedin.com/company/zuselabs/` (Footer)
  - `mailto:atendimento.zuse@gmail.com` (Footer)
  - `https://api.whatsapp.com/send?phone=5521971298668&text=...` (dentro do modal do `WhatsAppButton`, apenas quando aberto via estado JS)
  - **Nota:** `https://github.com/zuselabs` consta em `data/site.ts` (`socialLinks` e `sameAs` do JSON-LD) e `llms.txt`, mas **não** é exibido no `Footer`.

---

### 2.2 Página de Contato (`/contato`) — `app/contato/page.tsx`

Renderiza `ContactOnboarding` (Client Component em 4 etapas + tela de sucesso), com `Navbar`, `ContactContextCard` (coluna lateral) e `Footer`. Aceita query param `?area=software|suporte|seguranca|ia` para pré-selecionar o pilar na etapa 2.

- **Hierarquia de Headings (1 `H1` por etapa ativa + 1 `H2` no card lateral):**
  - Etapa 1 (padrão no SSR/primeiro paint): **H1:** `Dados de contato` · **H2 (lateral):** `Seu projeto começa aqui.`
  - Etapa 2 (apenas após avançar): **H1:** `Frentes e cenário técnico` · **H2:** `Engenharia sob medida.`
  - Etapa 3 (apenas após avançar): **H1:** `Escala e horizonte` · **H2:** `Escala e ritmo ideais.`
  - Etapa 4 (apenas após avançar): **H1:** `Briefing técnico` · **H2:** `Pronto para compilar.`
  - Sucesso (`SubmissionSuccess`): **H1:** confirmação de envio.
- **Links:** `Navbar`, `Footer` e acionamento de WhatsApp personalizado após envio.

---

### 2.3 Páginas de Case (`/projetos/[slug]`) — `app/projetos/[slug]/page.tsx`

Renderiza `Navbar`, `<main>` com `CaseHeader`, `CaseArticle`, `CaseNext` e `Footer`.

- **Hierarquia de Headings:**
  - **H1:** `{project.name}` (`CaseArticle`)
  - **H2 (0 a 3×):** `{sec.title}` para cada seção em `project.editorial.sections` (presente apenas em 5 de 20 projetos)
  - **H2 (condicional):** `Vídeos` (quando há vídeo em `media`, ex.: `fernanda-talavera`)
  - **H2:** `Galeria ({galleryImages.length})`
  - *(Nenhum `H3` usado no artigo)*
- **Links:**
  - `CaseHeader`: botão `Voltar aos projetos` usa `<button onClick={() => scrollToSection("#projetos")}>` (não é `<Link href="/#projetos">`).
  - `CaseNext`: `<Link href="/projetos/{nextProject.slug}">` (navegação circular entre os 20 cases).
  - `Navbar` e `Footer`.

---

## 3. Inventário de Componentes-Chave (`"use client"` vs Server Components)

### 3.1 App Router (`app/`)

| Arquivo | Tipo | Observação |
|---|---|---|
| `app/layout.tsx` | **Server** | Carrega fonte `Space_Grotesk`, `metadata = getPageMetadata("home")`, envolve app com `Intro`, `SmoothScroll`, `WhatsAppButton`, `Analytics`. |
| `app/page.tsx` | **Server** | Compõe `JsonLd` + 11 componentes (todos Client). |
| `app/contato/page.tsx` | **Server** | Exporta `metadata` parcial (sem `canonical`/OG) e renderiza `<Suspense><ContactOnboarding /></Suspense>`. |
| `app/projetos/[slug]/page.tsx` | **Server** | `generateStaticParams` (20 slugs), `generateMetadata` (sem `canonical` nem `og:image`), compõe `CaseHeader`, `CaseArticle`, `CaseNext`. |
| `app/api/leads/route.ts` | **Route Handler** | `POST` para leads WhatsApp/Typebot. |
| `app/dev/screens/[slug]/[device]/page.tsx` | **Server** | Bloqueada em produção (`notFound()`). |

### 3.2 Layout, SEO e UI Global

| Componente | Arquivo | Tipo | Status de Uso |
|---|---|---|---|
| `JsonLd` | `components/seo/json-ld.tsx` | **Server** | Ativo na Home (`/`) |
| `Container` | `components/layout/container.tsx` | **Server** | Ativo em todas as páginas |
| `Logo` | `components/layout/logo.tsx` | **Server** | Ativo em `Navbar`, `Footer`, `MobileMenu` |
| `SectionLabel` | `components/layout/section-label.tsx` | **Server** | Auxiliar |
| `Navbar` | `components/layout/navbar.tsx` | **Client** | Ativo globalmente |
| `NavLink` | `components/layout/nav-link.tsx` | **Client** | Ativo em `Navbar` |
| `MobileMenu` | `components/layout/mobile-menu.tsx` | **Client** | Ativo em `Navbar` |
| `Footer` | `components/layout/footer.tsx` | **Client** | Ativo globalmente (precisa de Client só por causa de `scrollToSection` nos `<button>`) |
| `SmoothScroll` | `components/layout/smooth-scroll.tsx` | **Client** | Ativo no `RootLayout` (Lenis + GSAP ticker) |
| `Intro` | `components/ui/intro.tsx` | **Client** | Ativo no `RootLayout` (overlay `z-[999]` na Home) |
| `WhatsAppButton` | `components/ui/whatsapp-button.tsx` | **Client** | Ativo no `RootLayout` (inclui `qrcode.react` e `framer-motion`) |
| `AnimatedText` / `Reveal` | `components/layout/animated-text.tsx`, `reveal.tsx` | **Client** | Auxiliares |

### 3.3 Seções da Home (`components/sections/`)

| Componente | Arquivo | Tipo | Status |
|---|---|---|---|
| `Hero` | `components/sections/hero.tsx` | **Client** | Ativo (`#hero`) |
| `PhoneMockup` | `components/sections/phone-mockup.tsx` | **Client** | Ativo no `Hero` |
| `ClientsCarousel` | `components/sections/clients-carousel.tsx` | **Client** | Ativo (`#tecnologias`) |
| `ClientLogoMark` | `components/sections/client-logos.tsx` | **Client** | Ativo no `ClientsCarousel` |
| `KeynoteSection` | `components/sections/keynote-section.tsx` | **Client** | Ativo (sem `id`) |
| `ManifestoSection` | `components/sections/manifesto-section.tsx` | **Client** | Ativo (`#manifesto`) |
| `ProjectsSection` | `components/sections/projects/projects-section.tsx` | **Client** | Ativo (`#projetos`) |
| `DesktopBentoGrid` | `components/sections/projects/desktop-bento-grid.tsx` | **Client** | Ativo em `ProjectsSection` (desktop) |
| `MobileProjectsCarousel` | `components/sections/projects/mobile-projects-carousel.tsx` | **Client** | Ativo em `ProjectsSection` (mobile) |
| `FilterTabs` / `CustomCursor` | `components/sections/projects/filter-tabs.tsx`, `custom-cursor.tsx` | **Client** | Ativos em `ProjectsSection` |
| `ProcessSection` | `components/sections/process-section.tsx` | **Client** | Ativo (`#processo`) |
| `ServicesSection` | `components/sections/services-section.tsx` | **Client** | Ativo (`#servicos`) — **não usa hooks/estado**, poderia ser Server Component |
| `FAQSection` | `components/sections/faq-section.tsx` | **Client** | Ativo (`#faq`) |
| `ContactSection` | `components/sections/contact-section.tsx` | **Client** | Ativo (`#contato`) |

### 3.4 Contato e Cases (`components/contact/`, `components/projects/case/`)

| Componente | Arquivo | Tipo | Status |
|---|---|---|---|
| `ContactOnboarding` | `components/contact/contact-onboarding.tsx` | **Client** | Ativo em `/contato` |
| `ContactContextCard` | `components/contact/contact-context-card.tsx` | **Client** | Ativo em `/contato` |
| `ContactDropdown` | `components/contact/contact-dropdown.tsx` | **Client** | Ativo em `/contato` |
| `SubmissionSuccess` | `components/contact/submission-success.tsx` | **Client** | Ativo em `/contato` |
| `CaseHeader` | `components/projects/case/case-header.tsx` | **Client** | Ativo em `/projetos/[slug]` |
| `CaseArticle` | `components/projects/case/case-article.tsx` | **Client** | Ativo em `/projetos/[slug]` |
| `MediaZoomModal` | `components/projects/case/media-zoom-modal.tsx` | **Client** | Ativo em `CaseArticle` |
| `CaseNext` | `components/projects/case/case-next.tsx` | **Server** | Ativo em `/projetos/[slug]` |

### 3.5 Componentes Legados / Não Montados (0 referências em `app/` e `components/`)

Foram detectados **9 componentes órfãos** sem nenhuma importação ativa:
- `components/sections/portfolio-section.tsx`
- `components/sections/testimonials-section.tsx`
- `components/sections/systems-showcase-picture.tsx`
- `components/sections/projects/mobile-poster-deck.tsx`
- `components/sections/projects/project-index.tsx`
- `components/projects/case/case-content.tsx`
- `components/projects/case/case-hero.tsx`
- `components/projects/case/case-media-gallery.tsx`
- `components/projects/case/case-stage-wrapper.tsx`

---

## 4. Auditoria Técnica Objetiva

### 4.1 Imagens: `alt`, `<img>` vs `next/image` e Configuração Global

1. **Otimização do Next.js desabilitada globalmente (`next.config.mjs`):**
   - `images: { unoptimized: true }` desativa redimensionamento automático, geração de `srcSet` responsivo e conversão automática para AVIF/WebP mesmo onde `<Image>` de `next/image` é usado (`CaseArticle`, `MediaZoomModal`).
2. **Uso de `<img>` nativo em vez de `next/image` em componentes ativos:**
   - `components/sections/phone-mockup.tsx:40` — `<img src="/images/iphone-frame.png" alt="" aria-hidden="true" />`: sem `width`/`height` explícitos (potencial CLS) e PNG de `121.3 KB` servido acima da dobra.
   - `components/sections/phone-mockup.tsx:93` — `<img src={currentScreen.webp} alt={currentScreen.name} width={540} height={1140} />` (dentro de `<picture>` com AVIF/WebP — `alt` presente e dimensões corretas).
   - `components/sections/projects/desktop-bento-grid.tsx:147` — `<img src={previewSrc} alt="Interface do sistema {project.name}" />`: usa `<img>` sem `width`/`height` (preenche container absoluto).
   - `components/sections/projects/mobile-projects-carousel.tsx:331` — `<img src={previewSrc} alt="Interface do sistema {project.name}" />`: usa `<img>` sem `width`/`height`.
3. **Atributo `alt`:**
   - **Nenhuma imagem ativa está sem atributo `alt`.** Todas possuem `alt` descritivo (ou `alt=""` com `aria-hidden="true"` para moldura decorativa `iphone-frame.png`).
   - Ponto de melhoria semântica: nos cards de projeto, o `alt` é genérico (`Interface do sistema ${project.name}`); pode incorporar categoria/contexto.

### 4.2 Metadados, Canonical, Sitemap, `llms.txt` e Dados Estruturados

| Problema | Local | Impacto SEO / GEO |
|---|---|---|
| **`canonical` ausente em `/contato` e `/projetos/[slug]`** | `app/contato/page.tsx`, `app/projetos/[slug]/page.tsx` | Como `app/layout.tsx` define `alternates: { canonical: "https://zuselabs.com" }`, todas as rotas filhas que não sobrescrevem `alternates.canonical` **herdam a canonical da Home**, sinalizando ao Google para **desindexar `/contato` e os 20 cases** em favor de `/`. |
| **`sitemap.xml` incompleto** | `public/sitemap.xml` | Lista apenas `https://zuselabs.com/` (com `lastmod` estático `2026-10-27`). Faltam `/contato` e os 20 URLs de `/projetos/[slug]`. |
| **OG / Twitter incompletos em `/contato` e `/projetos/[slug]`** | `app/contato/page.tsx`, `app/projetos/[slug]/page.tsx` | `/contato` não define `openGraph`/`twitter` (herda título/descrição da Home). `/projetos/[slug]` não define `openGraph.url`, `openGraph.images` (imagem do projeto) nem `twitter.images`. |
| **JSON-LD ausente em `/contato` e `/projetos/[slug]`** | `app/contato/page.tsx`, `app/projetos/[slug]/page.tsx` | Apenas a Home injeta `<JsonLd>`. Os cases não têm `CreativeWork`/`SoftwareApplication` + `BreadcrumbList`; `/contato` não tem `ContactPage`. |
| **`SearchAction` quebrada no `WebSite` Schema** | `lib/seo.ts:103-110` | Declara `urlTemplate: https://zuselabs.com/?q={search_term_string}`, mas o site **não possui busca** nem lê `?q=`. Pode gerar erro/aviso em validadores de Rich Results. |
| **Inconsistências no `public/llms.txt`** | `public/llms.txt` | (1) Link do LinkedIn está incorreto (`company/zuse-labs` em vez de `company/zuselabs/`); (2) aponta para `#capacidades`, que **não existe no DOM**; (3) não lista `/contato` nem os cases `/projetos/[slug]`. |
| **`public/robots.txt` sem `Disallow` interno** | `public/robots.txt` | Não explicita `Disallow: /api/` e `Disallow: /dev/`. |
| **15 de 20 cases são "thin content"** | `data/projects.ts` + `case-article.tsx` | 15 projetos não têm `editorial` e o `CaseArticle` ignora `context`, `challenge`, `solution` e `result`, renderizando quase só título, 1 linha de tagline e 1 SVG mock. |

### 4.3 Visibilidade para Crawlers e IAs (Client-Side, Animações, `opacity-0`, Interação)

1. **Overlay de `<Intro />` bloqueando a viewport na Home (`components/ui/intro.tsx`):**
   - Renderizado no SSR com `fixed inset-0 z-[999] bg-[#0b0b0d]` (`active = true` inicial) e só some após **3.3s–4.2s** de timeline GSAP (exceto se `prefers-reduced-motion`, hash na URL ou rota != `/`).
   - Crawlers com renderização curta ou ferramentas de captura visual enxergam uma tela preta com o monograma Z nos primeiros segundos.
2. **Hero inteiramente com `opacity-0` no HTML inicial (`components/sections/hero.tsx`):**
   - `<h1>`, `<p>`, CTAs e `PhoneMockup` têm `className="... opacity-0 translate-y-6"` no SSR e só recebem `opacity: 1` via GSAP após o evento `intro-complete` (~3.3s). Embora o texto esteja no HTML, motores que avaliam visibilidade computada (Googlebot WRS, Lighthouse LCP) veem o H1 invisível até o fim da intro.
3. **Seções com texto oculto ou parcialmente oculto até scroll/interação:**
   - `KeynoteSection`: pilares 2, 3 e 4 (`Suporte.`, `Segurança.`, `IA.`) nascem com `opacity-0` empilhados em `absolute inset-0` e só ficam visíveis com scroll GSAP.
   - `ManifestoSection`: todas as 29 palavras nascem com `opacity-20` e quebradas em `<span>` individuais (sem tag semântica de heading ou parágrafo).
   - `ProjectsSection`: `<h2>` e `<p>` nascem com `opacity: 0, y: "100%"` via Framer Motion (`useInView`). Além disso, no desktop (`isDesktop` inicia `true`), o `DesktopBentoGrid` monta **apenas 6 dos 20 projetos** no DOM inicial (`DESKTOP_BENTO_BATCH_SIZE = 6`) — os outros 14 links `/projetos/[slug]` **não existem no HTML inicial da Home** até o usuário clicar para expandir o carrossel ou filtrar!
   - `FAQSection`: respostas do Radix Accordion começam fechadas (conteúdo recolhido no DOM do Radix até clique), embora estejam duplicadas no JSON-LD `FAQPage`.
   - `ContactOnboarding` (`/contato`): etapas 2, 3 e 4 só são montadas no DOM quando o usuário preenche e avança.
4. **Navegação por `<button>` em vez de `<a href>`:**
   - `Navbar`, `Footer` e `CaseHeader` usam `<button onClick={() => scrollToSection(...)}>` para todas as âncoras (`#hero`, `#tecnologias`, `#manifesto`, `#projetos`, `#processo`, `#servicos`, `#faq`) e `window.location.href = "/contato"` no item `Contato` da `Navbar`. Crawlers não seguem `<button>` como links de grafo interno.
5. **Mapeamento semântico confuso de IDs:**
   - `#tecnologias` está em `ClientsCarousel` (que mostra 8 marcas fictícias, não a `techStack`).
   - `#capacidades` (citado em `llms.txt`) não existe no DOM.
   - `KeynoteSection` não possui `id`.

### 4.4 Performance (LCP, CLS, Assets em `public/`, Fontes, Scripts)

1. **LCP (Largest Contentful Paint) severamente penalizado na Home:**
   - O overlay `Intro` (`3.3s–4.2s`) + `opacity-0` no `Hero` adiam a pintura visível do H1 e do `PhoneMockup` para **> 3.3 segundos** no primeiro acesso.
2. **Assets pesados em `public/`:**
   - **Em uso ativo:**
     - `public/projects/fernanda-talavera/walkthrough.webm` — **1.72 MB** (`autoPlay loop muted` em `CaseArticle`, sem `preload="none"`).
     - `public/images/iphone-frame.png` — **121.3 KB** (carregado acima da dobra no Hero via `<img>`, sem `width`/`height` e sem versão WebP/AVIF).
     - `public/projects/erp-multiusuario/screen-laptop.png` (`117.6 KB`), `e-ppgfil/screen-laptop.png` (`95.7 KB`), `cortana/screen-laptop.png` (`92.7 KB`) — PNGs sem compressão WebP/AVIF e com `images.unoptimized: true`.
   - **Órfãos no repositório (não referenciados em páginas ativas, totalizando ~6.4 MB em `public/images/`):**
     - `public/images/sistemas-mobile-10apps.png` (**2.00 MB** — só referenciado no componente órfão `systems-showcase-picture.tsx`)
     - `public/images/7aecbceb-cbd3-4cbd-901c-dd0125d41525.png` (**1.62 MB** — 0 refs)
     - `public/images/hero-bg.png` (**1.40 MB** — 0 refs)
     - `public/images/footer-bg.png` (**1.38 MB** — 0 refs)
3. **Bundle JS pesado na Home (toda a Home é Client-side):**
   - Carrega simultaneamente **GSAP + ScrollTrigger**, **Framer Motion**, **Lenis**, **Embla Carousel**, **Radix Accordion**, **Lucide**, **react-icons** e **`qrcode.react`** (via `WhatsAppButton` no `RootLayout`, mesmo com o modal fechado).
   - `package.json` inclui dezenas de pacotes Radix UI, `recharts`, `cmdk`, `vaul`, `react-day-picker`, `zod`, `react-hook-form` (muitos vindos de scaffold shadcn/ui não utilizados nas rotas ativas).
   - `ClientsCarousel` roda um `requestAnimationFrame` contínuo mutando `scrollLeft += 0.55` a cada frame (força layout/scroll na main thread; CSS animation em `transform: translateX` seria compositor-only).
4. **Fontes (`app/layout.tsx` e `app/globals.css`):**
   - `Space_Grotesk` via `next/font/google` com `display: "swap"` — bem configurado, mas carrega **5 pesos** (`300, 400, 500, 600, 700`). `--font-mono` usa `monospace` do sistema (0 KB extra).
5. **UX / Acessibilidade (`app/globals.css` e `app/layout.tsx`):**
   - `html` e `body` têm `user-select: none` (`select-none`) global — impede que usuários (e ferramentas de apoio) selecionem e copiem textos, e-mails ou descrições de serviços/cases.
   - `next.config.mjs` tem `typescript: { ignoreBuildErrors: true }`, o que pode mascarar erros de tipagem no build de produção.

---

## 5. Taxonomia de Serviços da Zuse Labs e Arquitetura de Âncoras / Páginas

Atualmente, `data/site.ts` lista **4 serviços** (`01` a `04`) todos apontando no JSON-LD para a mesma URL genérica `https://zuselabs.com/#servicos` e no `Footer` para `#servicos`. Dois serviços comerciais estratégicos da empresa — **Sites e Landing Pages de Alta Conversão** (já comprovado pelo case `fernanda-talavera` e pela tela `landing-page` do `PhoneMockup`) e **Sistemas de Gestão / ERP / CRM** (já comprovado pelos cases `erp-multiusuario`, `agroflow-erp`, `medcore-prontuario` e telas `crm-b2b`, `real-estate-sales`, `finance` do `PhoneMockup`) — estão diluídos dentro do item `01` sem visibilidade própria para SEO/IA.

### 5.1 Mapeamento da Taxonomia Real (6 Frentes)

| # | Serviço Real da Zuse Labs | Situação Atual no Site | Âncora Indexável Sugerida (sem quebrar layout) | Rota Dedicada Futura (Opcional — Fase SEO) | Cases Relacionados Existentes |
|---|---|---|---|---|---|
| 01 | **Desenvolvimento de Software sob Medida** | Item `01` em `#servicos` (`area=software`) | `#servico-software` | `/servicos/software-sob-medida` | `e-ppgfil`, `fila-cadunico`, `nexus-telemetry`, `lumen-fintech-core`, `atlas-gov-compras` |
| 02 | **Sistemas de Gestão, ERP e CRM** | Diluído no item `01` e visível apenas nos cases e `PhoneMockup` | `#servico-erp-crm` *(ou sub-bloco/tag semântica em `#servicos`)* | `/servicos/sistemas-erp-crm` | `erp-multiusuario`, `agroflow-erp`, `medcore-prontuario`, `vortex-fleet` |
| 03 | **Sites Institucionais e Landing Pages** | Diluído no Hero/item `01` e comprovado pelo case `fernanda-talavera` | `#servico-sites-landing-pages` | `/servicos/sites-e-landing-pages` | `fernanda-talavera` |
| 04 | **Suporte e Manutenção de TI** | Item `02` em `#servicos` (`area=suporte`) | `#servico-suporte-ti` | `/servicos/suporte-manutencao-ti` | `pulse-noc-monitor`, `helios-service-desk` |
| 05 | **Cibersegurança** | Item `03` em `#servicos` (`area=seguranca`) | `#servico-ciberseguranca` | `/servicos/ciberseguranca` | `sentinel-soc`, `aegis-vault-iam`, `bastion-pentest-hub` |
| 06 | **Automação e Inteligência Artificial** | Item `04` em `#servicos` (`area=ia`) | `#servico-automacao-ia` | `/servicos/automacao-inteligencia-artificial` | `cortana`, `veritas-aml`, `aura-copilot-juridico`, `synth-vision-qa`, `echo-voice-agent` |

### 5.2 Recomendações de Implementação Sem Quebrar o Layout Atual

1. **Âncoras diretas nos itens de `#servicos` (`components/sections/services-section.tsx`):**
   - Adicionar `id="servico-software"`, `id="servico-suporte-ti"`, `id="servico-ciberseguranca"`, `id="servico-automacao-ia"` (e, caso expandido para 6 linhas ou sub-âncoras, `#servico-erp-crm` e `#servico-sites-landing-pages`) diretamente em cada item da lista editorial, espelhando os mesmos `@id` e `url` em `getServiceSchemas()` (`lib/seo.ts`), `public/llms.txt` e links reais `<a href="/#servico-...">` no `Footer`.
2. **Alinhamento de `knowsAbout` e `Service` Schema (`lib/seo.ts`):**
   - Incluir explicitamente *"Criação de sites e landing pages"*, *"Sistemas de gestão empresarial (ERP e CRM)"* e *"Modernização de sistemas legados"* no `Organization.knowsAbout` e nos `Service` schemas, conectando cada serviço aos cases reais via `hasOfferCatalog`.
3. **Rotas dedicadas `/servicos/[slug]` (quando evoluir além de one-page):**
   - Mantém a Home intacta e cria landing pages indexáveis por intenção de busca (ex.: *"desenvolvimento de software sob medida"*, *"sistema ERP sob medida"*, *"criação de landing page de alto padrão"*, *"suporte de TI corporativo"*, *"cibersegurança empresarial"*, *"automação com inteligência artificial"*), cada uma com `canonical` próprio, `Service` + `FAQPage` + `BreadcrumbList` JSON-LD e cross-linking com os cases em `/projetos/[slug]`.
