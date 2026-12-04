# Storyboard — CORTANA (`CortanaAi`)

- **Projeto:** CORTANA — Assistente Pessoal por IA Local & Privacidade
- **Cliente / Divisão:** Zuse Labs — Divisão de IA Local-First
- **Resolução & FPS:** `1920x1080` @ `30 fps`
- **Duração Total:** `870 frames` (`29,0 segundos`)
- **Idioma:** `pt-BR` (100% dados fictícios)
- **Direção de Arte:** Dark Cyber Holográfico (`#040B24`, `#071A4D`, `#1E6BFF`, `#4DE3FF`, `#8A7BFF`, `#3DFFB5`), profundidade em 3 planos (grid atmosférico + dispositivo 3D em `CameraRig` + callouts 2.5D), sem screenshots crus.

---

## Timeline Cena a Cena

| Cena | Nome | Frames | Tempo | Duração |
| :--- | :--- | :---: | :---: | :---: |
| **0** | LogoIntro — Hook & Reveal CORTANA | `0 – 90` | `00:00 – 00:03` | `90f` (3,0s) |
| **1** | HUD Espacial com Orbe Volumétrico 3D | `90 – 255` | `00:03 – 00:08.5` | `165f` (5,5s) |
| **2** | Pipeline de Voz 100% Local | `255 – 420` | `00:08.5 – 00:14` | `165f` (5,5s) |
| **3** | Visão Computacional em CPU & AES-256-GCM | `420 – 585` | `00:14 – 00:19.5` | `165f` (5,5s) |
| **4** | Ecossistema `@cortana/plugin-sdk` & `@cortana/ui-kit` | `585 – 750` | `00:19.5 – 00:25` | `165f` (5,5s) |
| **5** | CTA Final — Zuse Labs | `750 – 870` | `00:25 – 00:29` | `120f` (4,0s) |

---

## Detalhamento das Cenas

### Cena 0 — LogoIntro (`0–90f`)
- **Hook cinético (0–42f):** *"Inteligência artificial pessoal com"* + destaque luminoso *"privacidade absoluta."*
- **Brand Reveal (38–90f):** Pílula `ZUSE LABS — DIVISÃO DE IA LOCAL-FIRST · ASSISTENTE PESSOAL POR IA LOCAL & PRIVACIDADE`, monograma `CT` + wordmark **CORTANA** e subtítulo *"HUD 3D em tempo real, voz neural offline e visão computacional cifrada no seu dispositivo."*

### Cena 1 — HUD Espacial com Orbe Volumétrico 3D (`90–255f`)
- **FeatureTitle:** Kicker `HUD CIBERNÉTICA · THREE.JS`, Título `Orbe volumétrico em` + destaque `tempo real`
- **UI Recriada em Código:**
  - Janela desktop `DeviceFrame` (`cortana.local · HUD Espacial`) em perspectiva 3D via `CameraRig`.
  - Centro: Orbe volumétrico vetorial em SVG/CSS com núcleo luminescente azul-ciano, 3 anéis orbitais rotacionando em eixos inclinados, 22 filamentos sinápticos pulsantes e partículas orbitais animadas por `frame`.
  - Painéis laterais de telemetria: `2.400` partículas core + `700` halo (`MetricCounter`), `22` filamentos sinápticos, latência de render `16,6 ms (60 FPS)`, tráfego externo `0 KB`.
  - Cursor interage clicando no botão de estado neural **"Modo Sináptico"**, acendendo pulso ciano no orbe.
  - Callout 2.5D flutuante à direita: `Runtime Electron Sandboxed · 100% Offline`.

### Cena 2 — Pipeline de Voz 100% Local (`255–420f`)
- **FeatureTitle:** Kicker `VOZ NEURAL OFFLINE`, Título `Transcrição e síntese` + destaque `sem nuvem`
- **UI Recriada em Código:**
  - `UIMockup` com sidebar CORTANA (item ativo: `Voz Local`, badge `LIVE`) e usuário fictício `Marina Duarte`.
  - Visualizador de espectro sonoro animado (28 barras reativas em gradiente `#1E6BFF → #4DE3FF → #8A7BFF`) + transcrição digitada em tempo real: *"Cortana, resuma a pauta de arquitetura e agende a revisão às 15h."*
  - Fluxo em 4 estágios acesos sequencialmente: `1. Captura PCM` → `2. whisper.cpp AVX2 (6,2x)` → `3. Contexto Local` → `4. Piper TTS (88 ms)`.
  - KPIs com `MetricCounter` (`6,2x` velocidade realtime e `88 ms` resposta vocal) + gráfico `ChartDraw` comparando latência local vs. nuvem.
  - Callout 2.5D flutuante: `Áudio processado em RAM · Zero telemetria`.

### Cena 3 — Visão Computacional em CPU & Criptografia Local (`420–585f`)
- **FeatureTitle:** Kicker `VISÃO OPT-IN · AES-256-GCM`, Título `Reconhecimento local` + destaque `cifrado na fonte`
- **UI Recriada em Código:**
  - `UIMockup` (item ativo: `Visão & Cofre`) dividido em 2 colunas:
    - Esquerda: Scanner biométrico vetorial (rosto geométrico estilizado com cantoneiras neon `#4DE3FF`, linha de varredura vertical animada, pontos de referência RetinaFace + vetor `512-D ArcFace ONNX` rodando em CPU).
    - Direita: Cofre criptográfico com `DonutChart` (`99%` confiança de identidade local), fluxo de segurança `Vetor 512-D → AES-256-GCM → Electron safeStorage → Fastify Core Supervisor`, e logs de auditoria local fictícios.
  - Cursor clica no toggle **Câmera Opt-In (Somente Sob Demanda)** destacando o selo verde `#3DFFB5`.
  - Callout 2.5D flutuante: `Chaves protegidas por safeStorage`.

### Cena 4 — Ecossistema `@cortana/plugin-sdk` & `@cortana/ui-kit` (`585–750f`)
- **FeatureTitle:** Kicker `ARQUITETURA MODULAR`, Título `Plugins isolados e` + destaque `design system`
- **UI Recriada em Código:**
  - `UIMockup` (item ativo: `Plugins & UI Kit`, badge `4`) dividido em:
    - Esquerda: Catálogo de plugins fictícios (`@cortana/agenda-local`, `@cortana/leitor-pdf`, `@cortana/git-assist`, `@cortana/monitor-cpu`) com manifesto de permissões explícitas (`voice.hook`, `fs.read`, `ui.panel`, `net.deny`).
    - Direita: Preview ao vivo do `@cortana/ui-kit` com tokens cromáticos (`#1E6BFF`, `#4DE3FF`, `#8A7BFF`, `#3DFFB5`), componentes interativos e status do manifesto verificado.
  - Cursor clica em **"Ativar Plugin"** no card `@cortana/git-assist`, mudando o badge para `ATIVO · SANDBOX` com destaque em `#3DFFB5`.
  - Callout 2.5D flutuante: `Manifesto assinado · Zero acesso não autorizado`.

### Cena 5 — CTA Final (`750–870f`)
- Componente `CTA` com headline *"IA sob medida com privacidade e controle total."* e subline *"Engenharia local-first, interfaces 3D e automação inteligente desenvolvidas pela Zuse Labs."* + lockup `ZUSE LABS · zuselabs.com.br`.
