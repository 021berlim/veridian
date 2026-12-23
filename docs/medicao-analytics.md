# Medição Completa — Zuse Labs (`https://www.zuselabs.com.br`)

Documento operacional e técnico da arquitetura de medição da **Zuse Labs** (Google Tag Manager, Google Analytics 4, Meta Pixel + Conversions API, Google Ads, Consent Mode v2 / LGPD, padronização de UTMs e Looker Studio).

---

## 1. Arquitetura Implementada no Código

- **Google Tag Manager como centro**: instalado em [google-tag-manager.tsx](file:///home/joaomotta/Documentos/Projetos/veridian/components/analytics/google-tag-manager.tsx) e montado em [app/layout.tsx](file:///home/joaomotta/Documentos/Projetos/veridian/app/layout.tsx) via `next/script` (`strategy="afterInteractive"`), sem render-blocking e sem iframes no conteúdo.
- **Google Consent Mode v2 antes do GTM**: inicializado via `strategy="beforeInteractive"` com `ad_storage`, `ad_user_data`, `ad_personalization` e `analytics_storage` em `denied` por padrão (`wait_for_update: 500`, `url_passthrough: true`, `ads_data_redaction: true`). Se o visitante já salvou sua preferência, o estado é restaurado antes do disparo das tags.
- **Aviso de cookies LGPD**: implementado em [cookie-consent-banner.tsx](file:///home/joaomotta/Documentos/Projetos/veridian/components/analytics/cookie-consent-banner.tsx) no padrão visual dark editorial do site, com **Aceitar**, **Recusar** e **Personalizar** reais, além de reabertura a qualquer momento pelo rodapé (`Cookies`) e pela página `/privacidade`.
- **Camada de dados tipada (`dataLayer`)**: definida em [lib/analytics/types.ts](file:///home/joaomotta/Documentos/Projetos/veridian/lib/analytics/types.ts) e emitida via [lib/analytics/events.ts](file:///home/joaomotta/Documentos/Projetos/veridian/lib/analytics/events.ts), em inglês técnico (`snake_case`) e **sem dados pessoais (PII)**.
- **Meta Conversions API (server-side) com deduplicação**: implementada em [lib/analytics/meta-capi.ts](file:///home/joaomotta/Documentos/Projetos/veridian/lib/analytics/meta-capi.ts), integrada ao envio de formulário em [app/api/leads/route.ts](file:///home/joaomotta/Documentos/Projetos/veridian/app/api/leads/route.ts) (`Lead`) e ao endpoint [app/api/analytics/meta-capi/route.ts](file:///home/joaomotta/Documentos/Projetos/veridian/app/api/analytics/meta-capi/route.ts) (`Contact`). Só dispara com consentimento explícito de marketing e aplica hash **SHA-256** em e-mail e telefone.
- **Persistência de UTM e atribuição até o lead**: implementada em [lib/analytics/utm.ts](file:///home/joaomotta/Documentos/Projetos/veridian/lib/analytics/utm.ts), gravando `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `gclid`, `fbclid`, `landing_page`, `initial_referrer` e `entry_service` por 30 dias e anexando tudo ao payload de `/api/leads`.

---

## 2. Variáveis de Ambiente (`.env.local` e Vercel)

Nunca commite IDs ou tokens reais no repositório. Configure nas variáveis de ambiente da Vercel (Production e Preview) e no `.env.local`:

| Variável | Escopo | Obrigatória | Onde obter |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Pública | Sim | Fixar em `https://www.zuselabs.com.br` |
| `NEXT_PUBLIC_GTM_ID` | Pública | Sim | Google Tag Manager (`tagmanager.google.com`) → Contêiner Web da Zuse Labs → ID no topo (`GTM-XXXXXXX`) |
| `META_PIXEL_ID` | Servidor | Para CAPI | Gerenciador de Eventos da Meta (`business.facebook.com/events_manager`) → Conjunto de dados → Configurações → ID do conjunto de dados |
| `META_CONVERSIONS_API_TOKEN` | Servidor | Para CAPI | Gerenciador de Eventos da Meta → Configurações → API de Conversões → Gerar token de acesso |
| `META_TEST_EVENT_CODE` | Servidor | Opcional (teste) | Gerenciador de Eventos da Meta → Eventos de teste → Código `TESTXXXXX` (remover após validar) |

---

## 3. Mapa de Eventos, Parâmetros e Conversões

> **Nota sobre rolagem e tempo engajado**: não foram duplicados no código porque a **Medição Aprimorada do GA4** já coleta `scroll` (90%) e `user_engagement` automaticamente.

| Evento (`dataLayer`) | Onde dispara no site | Parâmetros enviados (sem PII) | GA4 | Meta (Pixel + CAPI) | Google Ads |
|---|---|---|---|---|---|
| `virtual_page_view` | Transições de rota SPA ([analytics-route-tracker.tsx](file:///home/joaomotta/Documentos/Projetos/veridian/components/analytics/analytics-route-tracker.tsx)) | `page_path`, `page_title`, `page_location` | `page_view` | `PageView` | — |
| `whatsapp_click` | Botão flutuante, link WhatsApp Web do modal, seção contato da home, páginas de serviço (hero + CTA final) e tela pós-envio do formulário | `event_id`, `source_page`, `button_position`, `related_service?` | **Evento principal** (`whatsapp_click`) | `Contact` (deduplicado via `event_id`) | Conversão WhatsApp (pronta) |
| `generate_lead` | Formulário `/contato` **somente após HTTP 2xx real** de `/api/leads` ([contact-onboarding.tsx](file:///home/joaomotta/Documentos/Projetos/veridian/components/contact/contact-onboarding.tsx)) | `event_id`, `interest_area`, `service_pillars_count`, `preferred_channel`, `utm_source?`, `utm_medium?`, `utm_campaign?` | **Evento principal** (`generate_lead`) | `Lead` (deduplicado via `event_id`, e-mail/telefone SHA-256 na CAPI com consentimento) | Conversão Lead (pronta) |
| `phone_click` | Link `tel:` no rodapé ([footer.tsx](file:///home/joaomotta/Documentos/Projetos/veridian/components/layout/footer.tsx)) | `source_page`, `button_position` | `phone_click` | — | — |
| `email_click` | Links `mailto:` no rodapé, `/privacidade` e `/termos` | `source_page`, `button_position` | `email_click` | — | — |
| `service_view` | Carregamento de qualquer página `/servicos/[slug]` ([service-view-tracker.tsx](file:///home/joaomotta/Documentos/Projetos/veridian/components/analytics/service-view-tracker.tsx)) | `service_slug`, `service_name`, `service_category` | `service_view` | `ViewContent` | — |
| `cta_click` | Botões principais ("Iniciar conversa", "Conhecer serviços", "Iniciar projeto", "Iniciar diagnóstico técnico", "Solicitar diagnóstico") | `cta_text`, `destination`, `source_page`, `button_position` | `cta_click` | — | — |
| `consent_updated` | Ao clicar em Aceitar, Recusar ou Salvar preferências no aviso de cookies | `analytics_consent`, `marketing_consent`, `page_path` | — (gatilho de consentimento no GTM) | — | — |

---

## 4. Configuração nas Contas Oficiais (Checklist do Dono)

Como estas etapas exigem login autenticado nas contas da Zuse Labs, siga a ordem abaixo:

### 4.1 Google Tag Manager (GTM)
1. Acesse `tagmanager.google.com` na conta oficial da Zuse Labs e crie/abra o contêiner Web para `www.zuselabs.com.br`.
2. Em **Administrador → Configurações do contêiner**, habilite **Ativar a visão geral de consentimento**.
3. Em **Administrador → Importar contêiner**, importe o arquivo pronto [gtm-container-zuse-labs.json](file:///home/joaomotta/Documentos/Projetos/veridian/docs/gtm-container-zuse-labs.json) usando a opção **Mesclar** (ou **Substituir** se o contêiner estiver vazio).
4. Em **Variáveis → Constantes**, preencha os IDs reais:
   - `CONST - GA4 Measurement ID` (`G-XXXXXXXXXX`)
   - `CONST - Meta Pixel ID` (`123456789012345`)
   - `CONST - Google Ads Conversion ID` (`AW-XXXXXXXXXX`)
   - `CONST - Google Ads Lead Label` (rótulo da conversão de formulário)
   - `CONST - Google Ads WhatsApp Label` (rótulo da conversão de WhatsApp)
5. Salve o `GTM-XXXXXXX` em `NEXT_PUBLIC_GTM_ID` na Vercel e faça o redeploy.

### 4.2 Google Analytics 4 (GA4)
1. Crie/abra a propriedade **Zuse Labs** em `analytics.google.com` com:
   - **Fuso horário**: `(GMT-03:00) Horário de Brasília (America/Sao_Paulo)`
   - **Moeda**: `Real brasileiro (BRL)`
   - **Idioma**: `Português (Brasil) - pt-BR`
2. Crie o fluxo de dados Web apontando para `https://www.zuselabs.com.br` com **Medição aprimorada** ativada (Visualizações de página, Rolagens, Cliques de saída, Pesquisa no site, Engajamento com vídeo, Downloads de arquivos).
3. Em **Administrador → Coleta e modificação de dados → Retenção de dados**: altere a retenção de dados de eventos para **14 meses** (máximo permitido no GA4 padrão).
4. **Google Signals**: ative em *Coleta de dados* somente após confirmar que o aviso de cookies e o Consent Mode v2 estão publicados em produção.
5. **Vínculo com Search Console**: em **Administrador → Links de produtos → Links do Search Console**, vincule a propriedade de domínio `zuselabs.com.br`.
6. **Eventos principais (conversões)**: em **Administrador → Exibição de dados → Eventos**, marque como **Evento principal**:
   - `generate_lead`
   - `whatsapp_click`
7. **Públicos (Audiences)** — em **Administrador → Exibição de dados → Públicos**, crie os 5 públicos:
   - `Todos os visitantes` (padrão do GA4)
   - `Viram página de serviço`: condição `event_name = service_view` (ou `page_path` contém `/servicos/`)
   - `Clicaram no WhatsApp`: condição `event_name = whatsapp_click`
   - `Enviaram formulário`: condição `event_name = generate_lead`
   - `Visitantes recorrentes`: condição `session_number > 1`

### 4.3 Meta Business Manager (Pixel + Conversions API)
1. Em `business.facebook.com/settings/owned-domains`, verifique o domínio `www.zuselabs.com.br` (via registro DNS TXT no provedor de DNS).
2. No **Gerenciador de Eventos**, copie o `META_PIXEL_ID` e gere o token da **API de Conversões** (`META_CONVERSIONS_API_TOKEN`), salvando ambos na Vercel.
3. Confirme que os eventos mapeados são `Lead` (formulário) e `Contact` (WhatsApp), ambos recebendo o mesmo `event_id` pelo navegador (GTM) e pelo servidor (CAPI) para deduplicação automática.
4. Na aba de **Mensuração de eventos agregados** (se exibida na conta), priorize na ordem: `1. Lead`, `2. Contact`, `3. ViewContent`.

### 4.4 Google Ads (Pronto sem anunciar)
- **Escolha arquitetural recomendada**: vincular a conta do **Google Ads ao GA4** e importar os eventos principais `generate_lead` (Categoria: *Enviar formulário de lead*) e `whatsapp_click` (Categoria: *Contato*), mantendo o **Conversion Linker** e as tags diretas de conversão do Google Ads prontas no GTM (pausadas até a primeira campanha ou ativadas como ação secundária se preferir medição direta).
- **Por quê?**: evita contagem duplicada entre GA4 e Google Ads enquanto não há campanhas, centraliza a fonte de verdade no GA4 e permite ativar otimização de lances no dia em que a primeira campanha for criada.
- **Conversões Otimizadas**: ativar nas configurações de conversão do Google Ads **somente** na modalidade baseada em consentimento (Consent Mode v2) e envio de dados com hash SHA-256.
- **Nenhuma campanha deve ser criada agora** (gasto R$ 0,00).

---

## 5. Convenção Oficial de UTM

Regras obrigatórias para **todos os links divulgados fora do site**:
- Sempre em **minúsculas**, **sem acentos**, **sem espaços** (usar `_` ou `-`).
- Nunca colocar dados pessoais (nome, e-mail, telefone) em parâmetros de URL.
- Sempre apontar para o domínio canônico `https://www.zuselabs.com.br`.

| Canal | `utm_source` | `utm_medium` | `utm_campaign` (exemplo) | URL pronta de exemplo |
|---|---|---|---|---|
| **Perfil da Empresa no Google** | `google` | `organic_local` | `gbp_perfil` | `https://www.zuselabs.com.br/?utm_source=google&utm_medium=organic_local&utm_campaign=gbp_perfil` |
| **Instagram (Bio `@getzuse`)** | `instagram` | `social` | `bio_perfil` | `https://www.zuselabs.com.br/?utm_source=instagram&utm_medium=social&utm_campaign=bio_perfil` |
| **Instagram (Story/Post serviço)** | `instagram` | `social` | `software_sob_medida` | `https://www.zuselabs.com.br/servicos/desenvolvimento-de-software-sob-medida?utm_source=instagram&utm_medium=social&utm_campaign=software_sob_medida` |
| **LinkedIn (`company/zuselabs`)** | `linkedin` | `social` | `perfil_empresa` | `https://www.zuselabs.com.br/?utm_source=linkedin&utm_medium=social&utm_campaign=perfil_empresa` |
| **WhatsApp (link compartilhado)** | `whatsapp` | `referral` | `atendimento_comercial` | `https://www.zuselabs.com.br/contato?utm_source=whatsapp&utm_medium=referral&utm_campaign=atendimento_comercial` |
| **Propostas comerciais (PDF/e-mail)** | `proposta` | `commercial` | `apresentacao_institucional` | `https://www.zuselabs.com.br/?utm_source=proposta&utm_medium=commercial&utm_campaign=apresentacao_institucional` |
| **Futuro Google Ads (Pesquisa)** | `google` | `cpc` | `search_software_sob_medida` | `https://www.zuselabs.com.br/servicos/desenvolvimento-de-software-sob-medida?utm_source=google&utm_medium=cpc&utm_campaign=search_software_sob_medida` |
| **Futuro Meta Ads (IG/FB)** | `meta` | `paid_social` | `diagnostico_ia_sob_medida` | `https://www.zuselabs.com.br/servicos/inteligencia-artificial-sob-medida?utm_source=meta&utm_medium=paid_social&utm_campaign=diagnostico_ia_sob_medida` |

---

## 6. Painel de Métricas no Looker Studio

Crie o relatório em `lookerstudio.google.com` conectado a **duas fontes de dados**:
1. **Google Analytics 4** — Propriedade `Zuse Labs`
2. **Google Search Console** — Propriedade de domínio `zuselabs.com.br` (tabelas *Impressão do site* e *Impressão de URL*)

### Estrutura recomendada (1 página executiva + 1 página de busca orgânica)

- **Controle global no topo**: Seletor de período com padrão **Últimos 28 dias** e comparação **Período anterior** ativada em todos os cartões.
- **Linha 1 — Cartões de resumo (GA4)**:
  - Sessões (vs. período anterior)
  - Usuários ativos (vs. período anterior)
  - Cliques no WhatsApp (`event_name = whatsapp_click`)
  - Leads do formulário (`event_name = generate_lead`)
  - Taxa de conversão comercial (`(generate_lead + whatsapp_click) / Sessões`)
- **Linha 2 — Origem e conversão por canal (GA4)**:
  - Tabela: *Grupo de canais padrão da sessão* + *Origem / Mídia da sessão* → Sessões, `whatsapp_click`, `generate_lead`, Taxa de conversão da sessão.
- **Linha 3 — Páginas e serviços (GA4)**:
  - Tabela: *Caminho da página* → Visualizações, Usuários, Tempo médio de engajamento.
  - Tabela filtrada (`Caminho da página` começa com `/servicos/`): *Página de serviço* → Visualizações (`service_view`), `whatsapp_click`, `generate_lead`.
- **Linha 4 — Busca Orgânica no Google (Search Console)**:
  - Tabela: *Consulta (Query)* → Cliques, Impressões, CTR, Posição média (com comparação ao período anterior).

### Como acessar e ler (linguagem simples)
- **Acesso**: abra o link salvo do Looker Studio na conta Google da Zuse Labs (adicione aos favoritos como *Painel Zuse Labs*).
- **Leitura semanal (5 minutos)**:
  1. Olhe os **cartões do topo**: subiram ou caíram leads e cliques no WhatsApp frente aos 28 dias anteriores?
  2. Olhe a **tabela de canais**: qual canal (Google Orgânico, Instagram, LinkedIn, Direto ou UTM específica) trouxe mais conversas reais, não apenas visitas?
  3. Olhe as **páginas de serviço**: qual frente (Software sob medida, Sistemas, Sites, TI, Cibersegurança, IA) gera mais interesse?
  4. Olhe as **consultas do Google**: quais buscas reais estão trazendo visitantes qualificados para o site?

---

## 7. Roteiro de Validação Obrigatória

1. **Consentimento recusado (LGPD)**:
   - Abra `https://www.zuselabs.com.br` em aba anônima e clique em **Recusar** no aviso de cookies.
   - No Tag Assistant (GTM Preview), confirme que `analytics_storage`, `ad_storage`, `ad_user_data` e `ad_personalization` permanecem `denied` e que tags de Meta Pixel / Google Ads **não disparam**.
   - Clique no WhatsApp e confirme que `/api/analytics/meta-capi` **não é chamado**.
2. **Consentimento aceito + eventos no GTM Preview & GA4 DebugView**:
   - Clique em **Cookies** no rodapé e selecione **Aceitar**.
   - Valide em tempo real no GTM Preview e no **GA4 → Administrador → DebugView**:
     - `page_view` / `virtual_page_view` (navegando entre Home, `/servicos/desenvolvimento-de-software-sob-medida` e `/contato`)
     - `service_view` (com `service_name` preenchido)
     - `cta_click` (com `cta_text` e `destination`)
     - `whatsapp_click` (com `source_page`, `button_position` e `related_service` na página de serviço)
     - `phone_click` e `email_click` (no rodapé)
     - `generate_lead` (enviando um teste completo em `/contato` e confirmando que só dispara após resposta HTTP 200 de `/api/leads`)
3. **Meta Events Manager (Deduplicação)**:
   - Configure temporariamente `META_TEST_EVENT_CODE` na Vercel.
   - Abra **Gerenciador de Eventos → Eventos de teste**, clique no WhatsApp (`Contact`) e envie um formulário teste (`Lead`).
   - Confirme que cada evento aparece com origem **Navegador** e **Servidor** e status **Desduplicado** pelo mesmo `event_id`.
   - Remova `META_TEST_EVENT_CODE` após validar.
