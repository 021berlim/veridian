# Storyboard — e-PPGFIL · UERJ

- **Slug:** `e-ppgfil`
- **Composition ID:** `EPpgfilUerj`
- **Cliente:** PPGFIL — Programa de Pós-Graduação em Filosofia (UERJ)
- **Segmento:** GovTech / EdTech — Gestão Acadêmica e Protocolos
- **Formato:** `1920x1080` · `30 fps` · **870 frames (29,0 segundos)**
- **Identidade Visual:** Modo claro institucional (`#F9F8F6` fundo, `#FFFFFF` superfície, `#7A1C32` bordô institucional PPGFIL/UERJ, `#1E293B` slate secundário, `#171717` texto principal, tipografia `Nunito / Inter`).

---

## Mapa de Cenas (Timeline)

| Cena | Intervalo (frames) | Duração | Componente / Tela | Objetivo Narrativo |
| :--- | :--- | :--- | :--- | :--- |
| **0. Abertura** | `0 – 90` | 90f (3,0s) | `LogoIntro` | Hook de dor institucional ("Burocracia acadêmica em papel? **Nunca mais.**") + reveal da marca **e-PPGFIL · UERJ** |
| **1. Portal Público sem Cadastro** | `90 – 255` | 165f (5,5s) | `CameraRig` + `DeviceFrame` + `UIMockup` + `Cursor` + `MetricCounter` | Abertura de protocolo sem senha via CPF fictício (`000.111.222-33`, Mariana Souza), checklist documental e upload seguro AWS S3 |
| **2. Consulta Pública & PDF/QR** | `255 – 420` | 165f (5,5s) | `CameraRig` + `DeviceFrame` + `UIMockup` + `Cursor` + `DonutChart` | Consulta em tempo real do `Protocolo #2026-0412` com timeline de tramitação e prévia do comprovante PDF com QR Code |
| **3. Catálogo dos 15 Formulários** | `420 – 585` | 165f (5,5s) | `CameraRig` + `DeviceFrame` + `UIMockup` + `Cursor` + `MetricCounter` | Catálogo centralizado dos 15 formulários oficiais filtrável por categoria + dúvidas frequentes regimentais |
| **4. Kanban da Secretaria & Auditoria** | `585 – 750` | 165f (5,5s) | `CameraRig` + `DeviceFrame` + `UIMockup` + `Cursor` + `ChartDraw` | Quadro Kanban drag-and-drop movendo `#2026-0412` de *Em Análise* para *Deferidos* com registro instantâneo na trilha de auditoria |
| **5. Encerramento & CTA** | `750 – 870` | 120f (4,0s) | `CTA` | Fechamento institucional + assinatura **Zuse Labs** (`zuselabs.com.br`) |

---

## Detalhamento Cena a Cena

### Cena 0 — Abertura (`0–90f`)
- **Texto Hook (0–44f):** `"Protocolos acadêmicos no papel?"` + destaque bordô `"Agora são 100% digitais."`
- **Brand Reveal (38–90f):** Pill `PPGFIL — Programa de Pós-Graduação em Filosofia (UERJ) · GovTech / EdTech`, monograma `eP` em gradiente bordô/slate, wordmark `e-PPGFIL · UERJ` e subtítulo `"Portal de serviços acadêmicos sem senha, consulta pública em tempo real e secretaria digital."`

### Cena 1 — Portal Público sem Cadastro (`90–255f`)
- **Título:** Kicker `PORTAL SEM SENHA · CPF` · `"Solicitações acadêmicas"` + destaque `"sem cadastro"`
- **Ação na UI:** Digitação animada do CPF fictício `000.111.222-33` com validação instantânea, seleção do requerimento *Prorrogação de Defesa* para a discente fictícia *Mariana Souza*, upload em barra animada dos 3 documentos obrigatórios via AWS S3 Presigned URLs e clique do cursor em `"Enviar Protocolo"`, gerando o `Protocolo #2026-0412`.
- **Callout 2.5D:** Card flutuante destacando `"45s"` tempo médio de abertura (`MetricCounter`).

### Cena 2 — Consulta Pública em Tempo Real (`255–420f`)
- **Título:** Kicker `TRANSPARÊNCIA EM TEMPO REAL` · `"Acompanhe cada etapa com"` + destaque `"PDF e QR Code"`
- **Ação na UI:** Cursor clica em `"Consultar"` com o CPF `000.111.222-33` e `Protocolo #2026-0412`. A linha do tempo de tramitação ilumina as etapas concluídas e destaca a etapa atual na Coordenação. Ao lado, renderiza o comprovante PDF oficial com hash SHA-256 e QR Code vetorial SVG.
- **Callout 2.5D:** Card flutuante com `DonutChart` exibindo `98%` de resoluções no prazo regimental.

### Cena 3 — Catálogo dos 15 Formulários Oficiais (`420–585f`)
- **Título:** Kicker `CATÁLOGO CENTRALIZADO` · `"Todos os 15 formulários"` + destaque `"em um só lugar"`
- **Ação na UI:** Cursor filtra por `"Defesa & Banca"` destacando os requerimentos oficiais em grid animado em stagger (`FORM-01` a `FORM-15`), acompanhado da seção de dúvidas frequentes regimentais expandindo uma resposta oficial.
- **Callout 2.5D:** Card flutuante com `MetricCounter` (`15`) formulários padronizados e selo `"Regimento PPGFIL"`.

### Cena 4 — Kanban da Secretaria & Trilha de Auditoria (`585–750f`)
- **Título:** Kicker `PAINEL ADMINISTRATIVO` · `"Kanban da Secretaria com"` + destaque `"auditoria completa"`
- **Ação na UI:** Quadro Kanban com colunas *Novos*, *Em Análise* e *Deferidos*. O cursor arrasta o card `Protocolo #2026-0412 — Mariana Souza` de *Em Análise* para *Deferidos*, atualizando o status para verde e disparando um novo evento no topo da trilha de auditoria (`Sec. Beatriz Lima · Moveu #2026-0412 para Deferidos`).
- **Callout 2.5D:** Card flutuante com `ChartDraw` mostrando a evolução semanal de protocolos concluídos.

### Cena 5 — CTA Zuse Labs (`750–870f`)
- **Headline:** `"Gestão pública e acadêmica com engenharia sob medida."`
- **Subline:** `"Desenvolvido pela Zuse Labs para o PPGFIL/UERJ — transparência, agilidade e auditoria de ponta a ponta."`
- **Lockup:** Selo `ZUSE LABS · zuselabs.com.br`.

---

## Dados Fictícios Utilizados (LGPD / Zero Dados Reais)
- **Discentes fictícios:** Mariana Souza, Rafael Mendes, Camila Ferreira, Lucas Andrade
- **CPF fictício:** `000.111.222-33`
- **Protocolos fictícios:** `#2026-0412`, `#2026-0415`, `#2026-0411`, `#2026-0408`
- **Operadora fictícia da Secretaria:** Sec. Beatriz Lima
