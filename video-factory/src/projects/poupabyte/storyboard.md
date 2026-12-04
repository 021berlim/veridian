# Storyboard — PoupaByte (Zuse Labs Video Factory)

- **Slug:** `poupabyte`
- **Composition ID:** `PoupaByte`
- **Cliente:** PoupaByte Finanças Inteligentes
- **Segmento:** Fintech — Inteligência Financeira Web & Android
- **Resolução & FPS:** `1920x1080` · `30 fps`
- **Duração Total:** `870 frames` (`29,0 segundos`)
- **Identidade Visual:** Dark Mode Fintech (`#14161A` background, `#1E2128` surface, `#C72C3B` primária carmesim, `#166534` / `#22C55E` verde saldo e crescimento, `#F5F7FB` texto principal, contraste WCAG AA).
- **Dados Fictícios:** Usuário `Lucas Oliveira`, empresa fictícia `TechCorp`, banco fictício `Banco Horizonte`, saldo `R$ 6.420,00`, patrimônio `R$ 48.750,00`. Nenhum dado real.

---

## Linha do Tempo Cena a Cena

| # | Cena | Frames | Tempo | Duração | Componentes Principais |
| :-: | :--- | :--- | :--- | :-: | :--- |
| 0 | **LogoIntro & Hook Cinético** | `0 – 89` | `00:00 – 00:03` | `90f` | `LogoIntro` |
| 1 | **Dashboard Mensal & Saldo Disponível** | `90 – 254` | `00:03 – 00:08.5` | `165f` | `Transition`, `FeatureTitle`, `CameraRig`, `DeviceFrame`, `UIMockup`, `MetricCounter`, `Cursor` |
| 2 | **Importação de Extrato PDF & Categorização** | `255 – 419` | `00:08.5 – 00:14` | `165f` | `Transition`, `FeatureTitle`, `CameraRig`, `DeviceFrame`, `UIMockup`, `Cursor` |
| 3 | **Planejamento de Fluxo de Caixa & Metas** | `420 – 584` | `00:14 – 00:19.5` | `165f` | `Transition`, `FeatureTitle`, `CameraRig`, `DeviceFrame`, `UIMockup`, `ChartDraw`, `DonutChart`, `MetricCounter` |
| 4 | **Assistente IA P.E.N.N.Y. (Web + Android)** | `585 – 749` | `00:19.5 – 00:25` | `165f` | `Transition`, `FeatureTitle`, `CameraRig`, `DeviceFrame` (Desktop + Mobile), `UIMockup` |
| 5 | **CTA Final Zuse Labs** | `750 – 869` | `00:25 – 00:29` | `120f` | `Transition`, `CTA` |

---

## Detalhamento das Cenas

### Cena 0 — LogoIntro (`0 – 89`, 90 frames)
- **Hook (0–42f):** *"Controle financeiro real, **sem planilhas manuais.**"* em tipografia cinética com glow carmesim `#C72C3B` e arco luminoso inferior.
- **Reveal da Marca (38–90f):** Pill `POUPABYTE FINANÇAS INTELIGENTES · FINTECH — INTELIGÊNCIA FINANCEIRA WEB & ANDROID`, monograma `PB`, wordmark `PoupaByte` e subtítulo *"Inteligência financeira pessoal na Web e Android com assistente IA P.E.N.N.Y."*

### Cena 1 — Dashboard Mensal & Saldo Disponível (`90 – 254`, 165 frames)
- **Título:** Kicker `VISÃO MENSAL` · *"Seu saldo disponível **em tempo real.**"*
- **Câmera:** `CameraRig` com zoom-in suave (`scale 0.94 → 1.02`, `rotateY -4° → 2°`, `rotateX 3° → 1°`).
- **UI em Código:**
  - Sidebar PoupaByte (`Visão Geral` ativo, `Lançamentos`, `Importar PDF`, `Fluxo & Metas`, `P.E.N.N.Y. IA`) e rodapé com `Lucas Oliveira`.
  - Card hero de **Saldo Disponível** em gradiente verde (`#166534` → `#0F3D21`) com `MetricCounter` animando até `R$ 6.420,00` e badge `+18,4% vs out`.
  - 3 KPIs em stagger: Receitas (`R$ 11.850,00`), Despesas (`R$ 5.430,00`) e Sobra do Mês (`R$ 2.890,00`).
  - Resumo por categoria com barras de progresso animadas + lista de movimentações recentes.
  - Callout 2.5D flutuante destacando a sobra mensal + cursor clicando no seletor de período.

### Cena 2 — Importação de Extrato PDF (`255 – 419`, 165 frames)
- **Título:** Kicker `IMPORTAÇÃO AUTOMATIZADA` · *"Extrato bancário PDF **categorizado em segundos.**"*
- **Câmera:** `CameraRig` (`scale 0.95 → 1.03`, `rotateY 4° → -2°`).
- **UI em Código:**
  - Esquerda: Prévia vetorial de `extrato_nov_2026.pdf` (`Banco Horizonte`) com cantoneiras de scanner e feixe luminoso varrendo 5 linhas de extrato.
  - Direita: Lista de lançamentos categorizados automaticamente em stagger (`Salário TechCorp`, `Mercado Verde`, `AutoPosto Central`, `CloudStream Pro`, `Aluguel Residencial`) com badges de categoria e acurácia `99%`.
  - Cursor navega até `"Confirmar 14 lançamentos"` e dispara clique com confirmação verde `"✓ Importação concluída"`.

### Cena 3 — Fluxo de Caixa, Limites & Metas (`420 – 584`, 165 frames)
- **Título:** Kicker `FLUXO DE CAIXA & METAS` · *"Limites claros e **evolução patrimonial.**"*
- **Câmera:** `CameraRig` (`scale 0.94 → 1.02`, `rotateY -3° → 3°`).
- **UI em Código:**
  - Gráfico `ChartDraw` com evolução patrimonial de 6 meses (`Jun` a `Nov`) e `MetricCounter` totalizando `R$ 48.750,00`.
  - `DonutChart` exibindo `68%` do orçamento mensal utilizado + alertas de limite por categoria (destaque preventivo `Lazer · 91%`).
  - 3 cards de objetivos financeiros (Reserva de Emergência `90%`, Viagem Patagônia `68%`, Troca de Notebook `65%`) com barras animadas em spring.
  - Callout flutuante 2.5D com alerta preventivo de orçamento.

### Cena 4 — Assistente Virtual IA P.E.N.N.Y. em Web + Android (`585 – 749`, 165 frames)
- **Título:** Kicker `IA P.E.N.N.Y. · WEB & ANDROID` · *"Converse com sua **assistente financeira.**"*
- **Câmera:** `CameraRig` (`scale 0.93 → 1.01`, `rotateY -2° → 2°`) enquadrando simultaneamente Desktop Web e Mobile Android (Capacitor).
- **UI em Código:**
  - **Desktop (`DeviceFrame`):** Chat da P.E.N.N.Y. (OpenRouter) com digitação caractere por caractere do prompt de Lucas Oliveira, pulso de processamento IA e card de resposta com 3 ações práticas totalizando `R$ 620,00/mês` de economia projetada.
  - **Mobile (`DeviceFrame kind="mobile"`):** App Android nativo sincronizado exibindo saldo `R$ 6.420,00`, status `Android · Capacitor Sync`, resposta resumida da P.E.N.N.Y. e notificação push `"Plano de economia ativado ✓"`.

### Cena 5 — CTA Final (`750 – 869`, 120 frames)
- **Componente:** `CTA` oficial Zuse Labs com headline *"Inteligência financeira sob medida na Web e no Android."* e selo `ZUSE LABS · zuselabs.com.br`.
