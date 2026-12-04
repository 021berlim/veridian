# Storyboard — Zuse Labs ERP (`erp-multiusuario`)

- **Composição Remotion:** `ZuseLabsErp`
- **Resolução & FPS:** `1920x1080` @ `30 fps`
- **Duração Total:** `870 frames` (`29,0 segundos`)
- **Identidade Visual:** Dark corporativo (`#0B0B0D` fundo, `#121316` superfície, `#C72C3B` crimson primário, `#10B981` esmeralda secundário, tipografia `Space Grotesk` + `Inter` + `JetBrains Mono`)
- **Dados:** 100% fictícios e plausíveis em `pt-BR` (ex.: `NovaTech Indústria Ltda`, `Horizonte Logística S.A.`, `Vértice Engenharia PJ`, `Solaris Energia Tech`)

---

## Linha do Tempo Cena a Cena

| # | Cena | Frames | Duração | Objetivo Narrativo | Elementos Animados |
| :-: | :--- | :---: | :---: | :--- | :--- |
| 0 | **LogoIntro** | `0 – 90` | `90f (3,0s)` | Hook de impacto + reveal da marca **Zuse Labs ERP** | Feixe de luz vertical crimson, arco luminoso inferior, texto cinético `"Controle financeiro e fiscal em tempo real."`, badge do segmento e monograma `ZL` |
| 1 | **Dashboard Executivo & Alerta Fiscal** | `90 – 255` | `165f (5,5s)` | Mostrar visão consolidada de receita, MRR, margem líquida e monitoramento preventivo do teto fiscal | `CameraRig` 3D com zoom suave, 4 KPIs com `MetricCounter` (`R$ 148.900,00`, `R$ 112.400,00`, `R$ 41.250,00`, `72,3%`), barra de teto fiscal Simples Nacional animando até `74,8%`, `DonutChart` de margem, callout 2.5D flutuante e `Cursor` |
| 2 | **Carteira de Clientes PJ & Health Score** | `255 – 420` | `165f (5,5s)` | Demonstrar gestão B2B de contratos recorrentes e saúde da carteira | Lista de clientes PJ entrando em stagger, `Cursor` clicando em `NovaTech Indústria Ltda` (`R$ 48.900,00/mês`), painel lateral de detalhes com `DonutChart` de Health Score (`96%`) e callout 2.5D de retenção (`98,4% NRR`) |
| 3 | **Financeiro & Central de Notas Fiscais (NFS-e / XML)** | `420 – 585` | `165f (5,5s)` | Integrar fluxo de caixa visual com emissão e gestão de NFS-e / XML | Gráfico de barras `ChartDraw` (evolução 6 meses Out–Mar), lista de NFS-e com badges `XML`/`PDF`, `Cursor` clicando em `"Emitir NFS-e"` alterando status da nota `#2026-0416` para `Autorizada ✓`, callout 2.5D fiscal |
| 4 | **Cofre de Credenciais, Logs & Busca Ctrl+K** | `585 – 750` | `165f (5,5s)` | Destacar segurança corporativa, auditoria multiusuário e agilidade desktop Electron | Painel dividido (Cofre AES-256 + trilha de Logs Administrativos em stagger), abertura animada do modal glassmorphism `Ctrl+K` com digitação caractere por caractere (`"NovaTech"`) e seleção instantânea pelo `Cursor` |
| 5 | **CTA Final Zuse Labs** | `750 – 870` | `120f (4,0s)` | Encerramento institucional e conversão | Dual glow crimson, selo do sistema entregue, headline de engenharia sob medida e botão pill `ZUSE LABS · zuselabs.com.br` |

---

## Checklist de Direção de Arte (`STYLE_GUIDE.md`)
- [x] Nenhum screenshot cru — toda UI Electron recriada em React/CSS/SVG vetorial.
- [x] Profundidade em 3 planos: grade arquitetural + halos radiais + `DeviceFrame` em perspectiva 3D (`CameraRig`) + callouts 2.5D e `Cursor` em primeiro plano.
- [x] Física de mola consistente (`PREMIUM_SPRING` / `FAST_SPRING`).
- [x] Contraste WCAG AA em todos os textos, rótulos, badges e gráficos.
- [x] Dados 100% fictícios em `pt-BR`.
