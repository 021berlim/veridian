# Storyboard — C.H.A.V.E. (`chave-crm`)

- **Composition ID:** `ChaveCrm`
- **Resolução / FPS:** `1920x1080` @ `30 fps`
- **Duração Total:** `870 frames` (`29,0 segundos`)
- **Identidade Visual:** Dark Tech Imobiliário (`#0B0F17` fundo, `#121826` superfície, `#22C55E` verde esmeralda primário, `#38BDF8` ciano secundário, contraste WCAG AA+).
- **Dados:** 100% fictícios (ex.: *Carlos Mendes*, *Renata Silva*, *Parque das Acácias*, *Residencial Mirante do Bosque*, *Reserva Alto da Serra*, *Vila das Palmeiras*).

---

## Estrutura de Cenas (870 frames)

| # | Cena | Frames | Duração | Componente / Foco Visual |
| :--- | :--- | :--- | :--- | :--- |
| 0 | **LogoIntro** | `0 – 90` | 3,0s (90f) | Hook cinético `"Vendas imobiliárias no piloto inteligente."` → Reveal do monograma `CH` + `C.H.A.V.E.` + subtítulo sobre feixe esmeralda e horizonte luminoso. |
| 1 | **Hub de Empreendimentos** | `90 – 255` | 5,5s (165f) | `FeatureTitle` + `CameraRig` 3D + `DeviceFrame` (`UIMockup`). Filtros interativos de bairro (`Tijuca & Região`), raio (`≤ 4,5 km do Metrô`) e faixa de financiamento. `Cursor` clica no filtro e seleciona o card **Parque das Acácias**, iluminando o callout 2.5D de Match Instantâneo (`MetricCounter`). |
| 2 | **Funil Kanban 6 Estágios** | `255 – 420` | 5,5s (165f) | `FeatureTitle` + `CameraRig` 3D + `DeviceFrame` (`UIMockup`). Pipeline em 6 colunas (*Novo Lead, Qualificação, Visita Agendada, Proposta, Análise Crédito, Fechado*) com KPIs animados (`MetricCounter`). `Cursor` agarra o card **Carlos Mendes** em *Visita Agendada*, arrasta em rotação leve com brilho esmeralda e solta em *Proposta*, disparando toast de sincronização WhatsApp. |
| 3 | **Central WhatsApp + Ficha CRM + IA RAG** | `420 – 585` | 5,5s (165f) | `FeatureTitle` + `CameraRig` 3D + `DeviceFrame` (`UIMockup`). Layout 3 colunas: fila de conversas, chat WhatsApp de **Carlos Mendes** perguntando sobre FGTS no Parque das Acácias, motor RAG consultando `1.584` documentos (`MetricCounter`) com fontes citadas e resposta sugerida digitada em streaming; `Cursor` clica em *Enviar resposta*. À direita, Ficha CRM (renda, FGTS, score, interesse). |
| 4 | **Rodízio Multi-Provedor de IA + OCR Local** | `585 – 750` | 5,5s (165f) | `FeatureTitle` + `CameraRig` 3D + `DeviceFrame` (`UIMockup`). Painel de orquestração com failover automático em tempo real (`Gemini 2.5 Flash` → `OpenRouter · Claude Sonnet` em `180 ms`), gráfico de barras `ChartDraw` de requisições/hora, scanner laser de OCR local sobre PDF (`Tabela_Acacias_Q4.pdf`) extraindo campos em stagger e dois `DonutChart` (`99%` Precisão OCR e `94%` Economia API). |
| 5 | **CTA Final (Zuse Labs)** | `750 – 870` | 4,0s (120f) | `CTA` institucional: selo `C.H.A.V.E.`, headline de impacto, subline de engenharia sob medida e pílula `ZUSE LABS · zuselabs.com.br`. |

---

## Checklist de Acabamento Premium (`STYLE_GUIDE.md`)

- [x] Fundo dark `#0B0F17` com grade arquitetural sutil, dual glow esmeralda/ciano e profundidade em 3 planos.
- [x] UI 100% vetorial em React/CSS/SVG (zero screenshots crus).
- [x] Perspectiva 3D contínua via `CameraRig` em todas as cenas de produto.
- [x] Transições suaves (`Transition` `zoom-fade` / `slide-left`) entre todas as cenas.
- [x] Pelo menos 2 elementos animados simultâneos em cada cena (câmera + cursor/stagger/contadores/gráficos/scanner).
- [x] 100% em `pt-BR` e dados estritamente fictícios.
