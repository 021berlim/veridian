# Zuse Labs — Catálogo de Imagens de Prévia, OG, Favicons e Divulgação (`@getzuse`)

> Inventário técnico oficial dos ativos gráficos gerados a partir do Brand System (`docs/brand-system.md`), dos vetores oficiais da marca em `public/LOGOS-ZUSELABS/` (`zuse-logotipo-negativo.svg` e `zuse-monograma-negativo.svg`, sem redesenho) e de capturas reais do site via Playwright.

---

## 1. Open Graph & Compartilhamento Social (`public/og/` e fallbacks)

Renderizados em `2x` (`2400×1260`) via Playwright com fonte **Space Grotesk** oficial e downsampling Lanczos3 para `1200×630` PNG, seguindo paleta `#0b0b0d` / `#2b2d31` / `#c72c3b` e linha diagonal 45°.

| Caminho | Dimensões | Formato | Peso | Finalidade | Texto `alt` sugerido (PT-BR) | Vínculo em `lib/seo.ts` / Next.js |
| --- | :---: | :---: | :---: | --- | --- | --- |
| `public/og/zuse-labs-home.png` | `1200×630` | PNG | `162.3 KB` | OG / Twitter Card principal da Home (*"VOCÊ SONHA, A GENTE COMPILA."*) | `Zuse Labs — Você sonha, a gente compila. Engenharia de software, TI e inteligência artificial.` | `PAGE_FALLBACKS.home.ogImage`, `getProfessionalServiceSchema().image`, `getWebPageSchema().primaryImageOfPage` |
| `public/og/zuse-labs-contato.png` | `1200×630` | PNG | `154.5 KB` | OG / Twitter Card da página `/contato` (*"HORA DE MUDAR DE NÍVEL."*) | `Iniciar Projeto na Zuse Labs — Hora de mudar de nível com diagnóstico técnico em 4 etapas.` | `PAGE_FALLBACKS.contato.ogImage` (`getPageMetadata("contato")`) |
| `public/og/zuse-labs-projetos.png` | `1200×630` | PNG | `157.8 KB` | OG / Twitter Card fallback para páginas de projetos (*"ENGENHARIA EM PRODUÇÃO."*) | `Zuse Labs — Engenharia em produção: sistemas sob medida, ERPs, portais e automações.` | `getProjectOgImage(project)` fallback em `lib/seo.ts` |
| `public/og-image.png` | `1200×630` | PNG | `162.3 KB` | Fallback legado da Home (cópia exata de `zuse-labs-home.png`) | `Zuse Labs — Engenharia de Software, TI e Inteligência Artificial` | Compatibilidade com crawlers legados (`/og-image.png`) |
| `app/opengraph-image.png` | `1200×630` | PNG | `162.3 KB` | Convenção App Router sincronizada com `zuse-labs-home.png` | `Zuse Labs — Você sonha, a gente compila.` | File-based metadata fallback do Next.js App Router |
| `app/twitter-image.png` | `1200×630` | PNG | `162.3 KB` | Convenção App Router Twitter Card sincronizada com `zuse-labs-home.png` | `Zuse Labs — Você sonha, a gente compila.` | File-based metadata fallback do Next.js App Router |

---

## 2. Favicons e Ícones de Aplicativo (`public/` e `app/`)

Rasterizados diretamente via `sharp` (`density: 400`) a partir de `public/LOGOS-ZUSELABS/zuse-monograma-negativo.svg` sobre canvas `#0b0b0d`, respeitando área livre e safe-zone de ícones maskable.

| Caminho | Dimensões | Formato | Peso | Finalidade | Texto `alt` sugerido (PT-BR) | Vínculo em `lib/seo.ts` / Manifest |
| --- | :---: | :---: | :---: | --- | --- | --- |
| `public/favicon-32x32.png` | `32×32` | PNG | `0.6 KB` | Favicon padrão de aba de navegador (padding 10%, fundo `#0b0b0d`) | `Monograma Z da Zuse Labs` | `getPageMetadata().icons.icon` (`32x32`) |
| `public/apple-touch-icon.png` | `180×180` | PNG | `1.4 KB` | Ícone de atalho iOS/Safari (padding 16%, fundo `#0b0b0d`) | `Ícone da Zuse Labs para tela inicial iOS` | `getPageMetadata().icons.apple` (`180x180`) |
| `app/apple-icon.png` | `180×180` | PNG | `1.4 KB` | Convenção App Router sincronizada com `apple-touch-icon.png` | `Ícone da Zuse Labs para tela inicial iOS` | File-based metadata do Next.js App Router |
| `public/icon-192.png` | `192×192` | PNG | `1.5 KB` | Ícone PWA padrão (padding 14%, fundo `#0b0b0d`) | `Ícone PWA da Zuse Labs (192x192)` | `getPageMetadata().icons.icon` e `public/site.webmanifest` (`purpose: "any"`) |
| `public/icon-512.png` | `512×512` | PNG | `4.0 KB` | Ícone PWA alta resolução / splash screen (padding 14%, fundo `#0b0b0d`) | `Ícone PWA da Zuse Labs (512x512)` | `getPageMetadata().icons.icon` e `public/site.webmanifest` (`purpose: "any"`) |
| `public/icon-512-maskable.png` | `512×512` | PNG | `3.6 KB` | Ícone PWA adaptativo Android com safe-zone ~22% de margem | `Ícone adaptativo maskable da Zuse Labs` | `public/site.webmanifest` (`purpose: "maskable"`) |

---

## 3. Mockups Escuros do Site Real (`public/previews/`)

Compostos a partir de capturas reais do site (`http://localhost:3000`, `deviceScaleFactor: 2`, `reducedMotion: "reduce"` para pular a intro, sem indicador de desenvolvimento do Next.js) em hardware escuro grafite sobre `#0b0b0d` com brilho `#c72c3b` discreto e linha diagonal 45°.

| Caminho | Dimensões | Formato | Peso | Finalidade | Texto `alt` sugerido (PT-BR) | Uso Recomendado |
| --- | :---: | :---: | :---: | --- | --- | --- |
| `public/previews/zuse-labs-site-desktop.webp` | `1600×1000` | WebP | `36.6 KB` | Mockup de notebook escuro exibindo captura real Desktop (`1440×900`) do Hero da Zuse Labs | `Prévia do site da Zuse Labs em notebook escuro exibindo o Hero desktop "Você sonha, a gente compila."` | Propostas comerciais, apresentações, portfólio, LinkedIn |
| `public/previews/zuse-labs-site-mobile.webp` | `1080×1350` | WebP | `33.5 KB` | Mockup de smartphone escuro exibindo captura real Mobile (`390×844`) do Hero da Zuse Labs | `Prévia do site da Zuse Labs em smartphone escuro exibindo a versão mobile responsiva.` | Feed `@getzuse`, WhatsApp Business, deck comercial |
| `public/previews/zuse-labs-site-showcase.webp` | `1600×1000` | WebP | `51.4 KB` | Composição combinada notebook + smartphone com capturas reais e logotipo oficial | `Apresentação completa do site da Zuse Labs em notebook e smartphone escuros sobre fundo grafite.` | Capa de portfólio, README, mídia kit, LinkedIn |

---

## 4. Peças de Divulgação `@getzuse` (`public/previews/`)

Alinhadas ao tom de voz, headlines reais e linguagem gráfica do grid oficial `@getzuse` (`docs/brand-system.md`), otimizadas em WebP (`quality: 88`).

| Caminho | Dimensões | Formato | Peso | Finalidade | Texto `alt` sugerido (PT-BR) | Formato / Canal |
| --- | :---: | :---: | :---: | --- | --- | --- |
| `public/previews/zuse-labs-feed-digital.webp` | `1080×1350` | WebP | `49.0 KB` | Post de feed 4:5 — *"SEU NEGÓCIO AINDA NÃO ESTÁ NO DIGITAL?"* com mockup real mobile | `Peça de divulgação da Zuse Labs: "Seu negócio ainda não está no digital?" com prévia mobile do site oficial.` | Instagram Feed (`4:5`) / LinkedIn |
| `public/previews/zuse-labs-feed-google.webp` | `1080×1350` | WebP | `44.1 KB` | Post de feed 4:5 — *"SUA EMPRESA PRECISA APARECER NO GOOGLE."* + *"Quem não é visto não é lembrado."* com mockup desktop | `Peça de divulgação da Zuse Labs: "Sua empresa precisa aparecer no Google. Quem não é visto não é lembrado." com prévia desktop.` | Instagram Feed (`4:5`) / LinkedIn |
| `public/previews/zuse-labs-story-nivel.webp` | `1080×1920` | WebP | `50.7 KB` | Story 9:16 — *"HORA DE MUDAR DE NÍVEL."* + *"Você sonha, a gente compila."* + CTA `zuselabs.com/contato` | `Story da Zuse Labs: "Hora de mudar de nível. Você sonha, a gente compila." com prévia mobile e link para diagnóstico técnico.` | Instagram Stories (`9:16`) / WhatsApp Status |

---

## 5. Regeneração e Manutenção

Todos os ativos listados acima são gerados de forma determinística pelo script reutilizável [`scripts/generate-brand-assets.mjs`](../scripts/generate-brand-assets.mjs):

```bash
# Com o servidor Next.js rodando em http://localhost:3000 (ou defina BRAND_CAPTURE_URL)
npm run generate:brand
```

### Regras de Conformidade Aplicadas
- **Logos oficiais preservadas**: o script lê diretamente `public/LOGOS-ZUSELABS/zuse-logotipo-negativo.svg` e `public/LOGOS-ZUSELABS/zuse-monograma-negativo.svg` sem alteração de paths, proporções ou cores.
- **Paleta e contraste**: base `#0b0b0d`, divisores `#2b2d31`, acento cirúrgico `#c72c3b` apenas em texto display grande / filetes / elementos gráficos, texto principal `#ffffff` / `#f1f1f1` e secundário `#b4b8c2` / `#8a8f98` (WCAG AA/AAA).
- **Sem ruído visual**: zero pílulas decorativas acima de títulos, zero cards desnecessários e sem indicador de desenvolvimento do Next.js nas capturas.
