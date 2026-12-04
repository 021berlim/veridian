# Storyboard — Fernanda Talavera · Vitrine Imobiliária

- **Slug:** `fernanda-talavera`
- **Composition ID:** `FernandaTalavera`
- **Cliente:** Fernanda Talavera Corretora
- **Segmento:** Mercado Imobiliário de Alto Padrão
- **Resolução / FPS:** `1920x1080` @ `30 fps`
- **Duração Total:** `840 frames` (`28,0 segundos`)
- **Idioma:** `pt-BR`
- **Dados Fictícios:** Residencial Alameda Jardins, Casa Mirante do Lago, Edifício Atelier Aurora, Ana Beatriz Nogueira (`fernandatalavera.com.br`).

---

## Timeline Cena a Cena

| # | Cena | Frames | Duração | Componentes Principais | Objetivo Narrativo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **0** | **LogoIntro** | `0–90` | `90f (3,0s)` | `LogoIntro` | Hook cinético editorial ("Imóveis de alto padrão merecem uma vitrine à altura.") e reveal da marca Fernanda Talavera Corretora. |
| **1** | **Hero Editorial & Arquitetura Inteligente** | `90–245` | `155f (5,17s)` | `Transition`, `FeatureTitle`, `CameraRig`, `DeviceFrame`, `DonutChart` | Apresentar o hero editorial arquitetural com fachada vetorial iluminada por luz natural e performance sub-segundo (`LCP 0,6s`, `98%`). |
| **2** | **Vitrine de Empreendimentos & Plantas** | `245–410` | `165f (5,50s)` | `Transition`, `FeatureTitle`, `CameraRig`, `DeviceFrame`, `Cursor` | Exibir a curadoria de empreendimentos fictícios com clique interativo no *Residencial Alameda Jardins*, planta baixa vetorial desenhando em tempo real e diferenciais construtivos. |
| **3** | **Simulador de Financiamento Consultivo** | `410–570` | `160f (5,33s)` | `Transition`, `FeatureTitle`, `CameraRig`, `DeviceFrame`, `MetricCounter`, `ChartDraw`, `Cursor` | Demonstrar a simulação de financiamento em tempo real (sliders animados, parcela estimada, amortização SAC) e agendamento consultivo para Ana Beatriz. |
| **4** | **Jornada Mobile Consultiva** | `570–720` | `150f (5,00s)` | `Transition`, `FeatureTitle`, `CameraRig`, `DeviceFrame` (desktop + mobile), `MetricCounter`, `ChartDraw`, `Cursor` | Mostrar a experiência mobile calibrada para conversão de leads vindos do Instagram diretamente para o atendimento consultivo no WhatsApp. |
| **5** | **CTA Zuse Labs** | `720–840` | `120f (4,00s)` | `Transition`, `CTA` | Encerramento institucional reforçando a entrega sob medida pela Zuse Labs (`zuselabs.com.br`). |

---

## Direção de Arte & Ritmo

- **Paleta:** Obsidian arquitetural (`#0E0E10`), superfícies elevadas (`#16161A`), ouro arquitetural (`#C9A86A`) e respiros editoriais claros (`#FAF8F4` / `#FFFFFF`) nos cartões de planta e detalhes.
- **Iluminação:** Radial glow dourado suave (`rgba(201, 168, 106, 0.24)`) atrás dos dispositivos + rim light metálico no topo das janelas.
- **Profundidade:** Grade arquitetural ao fundo → Dispositivo em perspectiva 3D (`CameraRig`) → Callouts glassmórficos 2.5D e `Cursor` em primeiro plano.
- **Movimento:** Springs suaves (`damping: 20, stiffness: 140, mass: 0.9`), micro-interações contínuas em todas as cenas e zero screenshots crus.
