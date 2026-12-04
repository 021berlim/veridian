# Storyboard — BackStage · V.A.U.L.T (`backstage-site`)

- **COMPOSITION_ID:** `BackstageVault`
- **Cliente:** BackStage City
- **Segmento:** Plataforma Web de Alta Concorrência & Economia Digital
- **Resolução / FPS:** `1920x1080` @ `30fps`
- **Duração Total:** `870 frames` (`29,0 segundos`)
- **Identidade Visual:** Dark Obsidian (`#090504` / `#16100D`), Laranja Neon (`#FB6018` / `#DD4C07`), Texto Quente (`#FFF7F2` / `#D9B5A2`), contraste WCAG AA validado (`textOnPrimary: #090504`).
- **Dados:** 100% fictícios (jogadores, protocolos, tickets, códigos PIX e logs sintéticos).

---

## Estrutura de Cenas

| # | Cena | Frames | Duração | Componentes Principais |
| :-: | :--- | :---: | :---: | :--- |
| 0 | **LogoIntro — Hook & Brand Reveal** | `0 – 90` | `90f (3,0s)` | `LogoIntro` |
| 1 | **Portal V.A.U.L.T, Jogadores Online, Discord OAuth2 & Allowlist** | `90 – 255` | `165f (5,5s)` | `Transition`, `FeatureTitle`, `CameraRig`, `DeviceFrame`, `UIMockup`, `MetricCounter`, `Cursor` |
| 2 | **Checkout PIX AbacatePay Anti-Overselling (`SKIP LOCKED`)** | `255 – 420` | `165f (5,5s)` | `Transition`, `FeatureTitle`, `CameraRig`, `DeviceFrame`, `UIMockup`, `MetricCounter`, `Cursor` |
| 3 | **Suporte em Tempo Real (Socket.IO + Redis Adapter)** | `420 – 585` | `165f (5,5s)` | `Transition`, `FeatureTitle`, `CameraRig`, `DeviceFrame`, `UIMockup`, `MetricCounter`, `Cursor` |
| 4 | **Painel Admin (Staff/Root) & Observabilidade Pino + Loki** | `585 – 750` | `165f (5,5s)` | `Transition`, `FeatureTitle`, `CameraRig`, `DeviceFrame`, `UIMockup`, `MetricCounter`, `ChartDraw`, `DonutChart` |
| 5 | **CTA Final — Zuse Labs** | `750 – 870` | `120f (4,0s)` | `Transition`, `CTA` |

---

## Detalhamento Cena a Cena

### Cena 0 — LogoIntro (`0–90f`)
- **Atmosfera:** Fundo obsidian `#090504`, grade arquitetural sutil, feixe de luz vertical laranja neon (`#FB6018`) e arco de horizonte luminoso.
- **0–42f (Hook):** *"Alta concorrência"* + destaque neon *"em tempo real."*
- **38–90f (Brand Reveal):** Pílula `BACKSTAGE CITY · PLATAFORMA WEB DE ALTA CONCORRÊNCIA & ECONOMIA DIGITAL`, monograma `BS` em gradiente `#FB6018 → #DD4C07`, wordmark `BackStage · V.A.U.L.T` e subtítulo explicando o ecossistema.

### Cena 1 — Portal V.A.U.L.T & Discord OAuth2 + Allowlist (`90–255f`)
- **Título:** Kicker `01 · PORTAL & IDENTIDADE` — *"Acesso unificado via **Discord OAuth2**"*
- **Câmera:** `CameraRig` entrando com perspectiva 3D suave (`rotateY -5° → 2°`, `scale 0.94 → 1.03`).
- **UI Recriada:**
  - Hero do Portal V.A.U.L.T com status `SERVIDOR ONLINE · 14ms`, contador `MetricCounter` de jogadores online (`1.428 / 2.000`), fila prioritária (`12`) e patch notes `v4.8.2`.
  - Módulo de Identidade: sessão Discord OAuth2 + JWT (`Rafa_Vega#4821`), vínculo Steam (`STEAM_0:1:88421094`) e pipeline de Allowlist com sincronização Outbox.
  - **Micro-interação:** `Cursor` navega e clica em `"Sincronizar Allowlist"` no frame local `72`, alternando o badge para `"Allowlist Aprovada · Cargo @Cidadão ativo"` e revelando o card flutuante 2.5D `"Outbox Sync · 0ms drift"`.

### Cena 2 — Checkout PIX AbacatePay Anti-Overselling (`255–420f`)
- **Título:** Kicker `02 · ECONOMIA DIGITAL & PIX` — *"Checkout instantâneo **anti-overselling**"*
- **Câmera:** `CameraRig` angulado pela direita (`rotateY 5° → -2°`, `scale 0.95 → 1.04`).
- **UI Recriada:**
  - Resumo do item digital fictício (`Passe Temporada Obsidian · V.A.U.L.T`), estoque limitado (`3 restantes`), cupom `VAULT15 (-15%)` e valor animado `R$ 127,50`.
  - Bloco visual do lock transacional MySQL `FOR UPDATE SKIP LOCKED` com 3 etapas progressivas (Reserva de Estoque → Lock de Cupom → Zero Overselling).
  - Painel AbacatePay PIX à direita com QR Code SVG vetorial, Copia e Cola fictício e confirmação em tempo real após clique do `Cursor` no frame local `68` (`Webhook 180ms · Ativo entregue`).
  - Callout 2.5D flutuante: `"SKIP LOCKED · 0 conflitos"`.

### Cena 3 — Suporte em Tempo Real Socket.IO (`420–585f`)
- **Título:** Kicker `03 · SUPORTE LIVE · SOCKET.IO` — *"Atendimento instantâneo **em tempo real**"*
- **Câmera:** `CameraRig` suave (`rotateY -4° → 3°`).
- **UI Recriada:**
  - Lista de tickets ativos fictícios (`#TK-9412 Lucas_Mendes`, `#TK-9408 Marina_Silva`, `#TK-9401 Bruno_Keller`).
  - Chat ao vivo conectado via `Socket.IO + Redis Adapter`: mensagem do jogador entra no frame `14`, indicador de digitação animado (`36–58f`), resposta da equipe staff (`58f`) e evento automático de confirmação de entrega no inventário (`92f`).
  - `Cursor` clica em `"Marcar Resolvido"` no frame `124`.
  - Callout 2.5D: `"SLA Médio · 18s"` e `"412 conexões ativas"`.

### Cena 4 — Painel Admin & Observabilidade Pino + Loki (`585–750f`)
- **Título:** Kicker `04 · ADMIN & OBSERVABILIDADE` — *"Controle total com **Pino + Loki**"*
- **Câmera:** `CameraRig` (`rotateY 4° → -3°`).
- **UI Recriada:**
  - 3 KPIs com `MetricCounter`: `18.420 req/min`, `24 ms` latência P95 e `99,98%` uptime.
  - `ChartDraw` exibindo volume de requisições e webhooks por hora em barras neon + `DonutChart` (`98% Saúde do Cluster`).
  - Stream de logs estruturados Pino → Loki em monospace entrando em stagger (`INFO`, `AUTH`, `PIX`, `OK`).
  - Callout 2.5D: `"Pino JSON → Loki · 0 erros críticos"`.

### Cena 5 — CTA Final (`750–870f`)
- `CTA` padrão Zuse Labs com glow dual (laranja neon `#FB6018` + carmesim Zuse `#C72C3B`), selo `BackStage · V.A.U.L.T · Entregue para BackStage City`, headline *"Engenharia de alta concorrência sob medida."* e pílula `ZUSE LABS | zuselabs.com.br`.
