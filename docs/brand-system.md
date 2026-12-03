# Zuse Labs — Brand System & Identidade Visual Oficial

> Documento técnico de referência da marca **Zuse Labs** (`@getzuse`), extraído dos ativos vetoriais oficiais em `public/LOGOS-ZUSELABS/`, do feed oficial do Instagram `@getzuse` e dos tokens atuais do site (`app/globals.css`, `app/mobile-viewport.css`, `app/layout.tsx`, `components/layout/logo.tsx`, `components/ui/zuse-logo.tsx`).

---

## 1. Paleta Oficial de Cores & Análise de Contraste (WCAG 2.1)

### 1.1 Tokens Oficiais da Marca

| Token / Papel | Hex | Uso Exato |
| --- | --- | --- |
| **Background Primário (Canvas)** | `#0b0b0d` | Fundo global (`html`, `body`, seções principais, base dark). |
| **Superfície Elevada (Surface / Card)** | `#121316` *(site também usa `#111215` em `--card`)* | Superfícies elevadas sutis, hover de linhas editoriais (`services-section`), painéis/drawers. **Padronizar em `#121316`** (ou manter `#111215` como alias único, eliminando as 10+ variações avulsas). |
| **Borda / Divisor / Grafite Estrutural** | `#2b2d31` | Divisores `1px`, bordas de inputs/cards, cortes de circuito do monograma negativo, diagonal do monograma positivo e cor `--secondary`/`--border`. |
| **Acento Primário (Zuse Red)** | `#c72c3b` | Cor assinatura da marca. Uso cirúrgico: palavra-chave de destaque em headlines, traços/linhas diagonais de circuito, `LABS` no logotipo, CTAs primários com texto branco, estado hover/foco. |
| **Acento Hover / Pressed (Dark Red)** | `#a61f2c` | Estado hover/ativo de superfícies em `#c72c3b` (com texto `#ffffff`). **Nunca usar como cor de texto sobre fundo escuro.** |
| **Texto Secundário / Muted** | `#8a8f98` | Subtítulos, descrições, metadados, labels secundários, links inativos. |
| **Texto Primário** | `#ffffff` | Headlines, texto principal, CTAs sobre `#c72c3b`, diagonal do monograma negativo. |
| **Off-White Oficial (Logotipo SVG)** | `#f1f1f1` | Preenchimento do wordmark `ZUSE` no arquivo vetorial oficial `zuse-logotipo-negativo.svg`. |

### 1.2 Tabela de Contraste WCAG 2.1 (Ratios Reais Calculados)

Critérios WCAG 2.1: **AA Normal** ≥ `4.5:1` · **AA Large (≥ 24px ou ≥ 18.66px bold) / UI** ≥ `3.0:1` · **AAA Normal** ≥ `7.0:1`.

| Primeiro Plano | Fundo | Ratio Real | AA Normal | AA Large / UI | AAA Normal | Recomendação de Uso |
| --- | --- | :---: | :---: | :---: | :---: | --- |
| `#ffffff` | `#0b0b0d` | **19.66:1** | PASS | PASS | PASS | Texto primário e títulos principais. |
| `#f1f1f1` | `#0b0b0d` | **17.41:1** | PASS | PASS | PASS | Wordmark `ZUSE` e textos de alto contraste suave. |
| `#ffffff` | `#121316` | **18.58:1** | PASS | PASS | PASS | Texto primário em superfícies elevadas. |
| `#ffffff` | `#111215` | **18.73:1** | PASS | PASS | PASS | Texto primário em `--card`. |
| `#ffffff` | `#2b2d31` | **13.79:1** | PASS | PASS | PASS | Texto sobre botões/badges secundários. |
| `#8a8f98` | `#0b0b0d` | **6.05:1** | PASS | PASS | FAIL | Corpo secundário, descrições, metadados sobre canvas. |
| `#8a8f98` | `#121316` | **5.72:1** | PASS | PASS | FAIL | Corpo secundário em superfícies elevadas. |
| `#8a8f98` | `#2b2d31` | **4.25:1** | **FAIL** | PASS | FAIL | Evitar texto pequeno `#8a8f98` sobre `#2b2d31`; preferir `#ffffff` ou `#9ca3af`. |
| `#9ca3af` | `#0b0b0d` | **7.75:1** | PASS | PASS | PASS | Token `--muted-foreground` atual em `globals.css`. |
| `#c72c3b` | `#0b0b0d` | **3.61:1** | **FAIL** | PASS | FAIL | **Apenas texto grande (≥ 24px ou ≥ 19px bold), headlines, ícones e elementos gráficos.** Proibido para corpo de texto pequeno (< 18px). |
| `#c72c3b` | `#121316` | **3.41:1** | **FAIL** | PASS | FAIL | Mesma restrição: apenas display/large text ou elementos gráficos/UI. |
| `#ffffff` | `#c72c3b` | **5.45:1** | PASS | PASS | FAIL | **Combinação padrão de CTA primário vermelho.** |
| `#ffffff` | `#a61f2c` | **7.36:1** | PASS | PASS | PASS | **Combinação padrão de hover/pressed do CTA vermelho.** |
| `#a61f2c` | `#0b0b0d` | **2.67:1** | **FAIL** | **FAIL** | FAIL | Proibido como texto ou ícone informativo sobre fundo escuro. |
| `#0b0b0d` | `#ffffff` | **19.66:1** | PASS | PASS | PASS | CTA invertido (botão branco com texto escuro). |
| `#2b2d31` | `#ffffff` | **13.79:1** | PASS | PASS | PASS | Monograma positivo sobre fundo claro. |
| `#c72c3b` | `#ffffff` | **5.45:1** | PASS | PASS | FAIL | Acentos/texto vermelho sobre fundo claro. |
| `#6b7280` *(encontrado no site)* | `#0b0b0d` | **4.07:1** | **FAIL** | PASS | FAIL | Substituir por `#8a8f98` (6.05:1). |
| `#555a66` / `#525660` *(encontrados no site)* | `#0b0b0d` | **2.85:1 / 2.68:1** | **FAIL** | **FAIL** | FAIL | Contraste insuficiente; substituir por `#8a8f98`. |
| `#2b2d31` *(borda)* | `#0b0b0d` | **1.43:1** | N/A | FAIL (UI) | N/A | Adequado apenas como divisor estrutural sutil, não como indicador único de foco/estado interativo. |

---

## 2. Tipografia

### 2.1 Família Principal: Space Grotesk

Carregada via `next/font/google` em `app/layout.tsx` com a variável `--font-space-grotesk` e mapeada em `@theme inline` (`app/globals.css`) para `--font-sans` e `--font-serif`.

- **Pesos carregados**: `300` (Light), `400` (Regular), `500` (Medium), `600` (SemiBold), `700` (Bold).
- **Uso por peso**:
  - `300` (Light): Headlines editoriais no site (`Hero H1`, `Services H2`, marca d'água de fundo).
  - `400` (Regular): Corpo de texto, subtítulos, títulos de itens de serviço (`Services H3`).
  - `500` (Medium): Botões/CTAs, links de navegação, destaques intermediários.
  - `600`–`700` (SemiBold / Bold): Impacto de campanha e manifesto (`ManifestoSection` em `font-bold uppercase`, posts do Instagram `@getzuse` como *"SEU NEGÓCIO AINDA NÃO ESTÁ NO DIGITAL?"*, *"HORA DE MUDAR DE NÍVEL."*).

### 2.2 Escalas & Tracking

| Nível | Escala (Mobile → Desktop) | Peso | Line-Height | Tracking | Caixa |
| --- | --- | --- | --- | --- | --- |
| **Hero H1** | `clamp(1.5rem, min(8.6vw, 4.1dvh), 2.35rem)` → `clamp(2.75rem, min(5.2vw, 6.8dvh), 6.25rem)` | `300` (ou `700` em peças de campanha) | `1.06`–`1.10` | `-0.03em` | Sentence case no site; UPPERCASE em peças de impacto/Instagram. |
| **Section H2** | `clamp(1.5rem, ..., 2.25rem)` → `3rem`–`3.75rem` (`text-5xl`/`6xl`) | `300` | `1.15` | `-0.03em` | Sentence case. |
| **Manifesto / Display Impacto** | `clamp(1.125rem, ..., 1.65rem)` → `2.85rem`–`3.15rem` | `700` | `1.20`–`1.25` | `-0.025em` (`tracking-tight`) | **UPPERCASE**. |
| **Subtítulos / Lead** | `0.875rem`–`1rem` → `1.125rem` (`text-lg`) | `400` | `1.48`–`1.60` | `0` | Sentence case. |
| **Corpo Padrão** | `0.875rem`–`1rem` (`14px`–`16px`) | `400` | `1.5`–`1.6` | `0` | Sentence case. |
| **CTA / Navegação** | `0.75rem`–`0.9375rem` (`12px`–`15px`) | `500` | `1.0` | `0` a `0.06em` | Sentence case (ou uppercase no CTA pílula do header). |

### 2.3 Caixa Alta vs. Sentence Case

- **UPPERCASE**: Reservado para (1) logomarca `ZUSE LABS`, (2) slogans/manchetes de impacto curto estilo Instagram/Manifesto (*"VOCÊ SONHA, A GENTE COMPILA."*, *"HORA DE MUDAR DE NÍVEL."*), e (3) micro-labels técnicos em `font-mono` (`10px`–`12px`, `tracking-[0.12em]` a `0.18em`).
- **Sentence case**: Obrigatório para parágrafos, subtítulos, descrições de serviços, FAQ, formulários e títulos explicativos longos. Nunca usar caixa alta em blocos com mais de 1 linha longa de leitura.

### 2.4 Fonte Monoespaçada (`font-mono`)

- Em `app/globals.css`: `--font-mono: monospace;` (fallback do sistema, sem família mono dedicada carregada).
- **Uso aprovado**: Numeração estrutural (`01`–`04` em Serviços), labels de coluna do footer (`10px uppercase tracking-widest`), indicadores técnicos/status, códigos, tabelas e métricas numéricas com `tabular-nums` dentro de mockups/cases.
- **Restrição**: Não usar `font-mono` para parágrafos longos ou headlines institucionais.

---

## 3. Regras de Logo (Ativos Oficiais)

### 3.1 Inventário Oficial em `public/LOGOS-ZUSELABS/`

| Arquivo | Formato | Dimensões / ViewBox | Cores Reais no Arquivo | Uso Oficial |
| --- | --- | --- | --- | --- |
| `zuse-logotipo-negativo.svg` | SVG | `1920×1080` · `viewBox="0 0 1440 809.999993"` | Monograma (`#ffffff`, `#c72c3b`, `#2b2d31`) + `ZUSE` (`#f1f1f1`) + `LABS` (`#c72c3b`) | **Assinatura completa para fundos escuros** (`#0b0b0d`, `#121316`). |
| `zuse-monograma-negativo.svg` | SVG | `540×540` · `viewBox="70 140 540 540"` | Diagonal `#ffffff`, corpo `#c72c3b`, trilhas `#2b2d31` | **Símbolo isolado para fundos escuros** (header, favicon, avatar, preloader). |
| `zuse-monograma.svg` | SVG | `2000×2000` · `viewBox="0 0 1500 1499.999933"` | Diagonal `#2b2d31`, corpo `#c72c3b`, trilhas `#ffffff` | **Símbolo isolado para fundos claros** (documentos, propostas, fundos brancos). |
| `zuse-logo-negativa.png` | PNG | Raster (43.3 KB) | Versão negativa (fundo escuro) | Fallback raster / redes sociais / Open Graph. |
| `zuse-logo.png` | PNG | Raster (42.5 KB) | Versão positiva (fundo claro) | Fallback raster para fundos claros. |

### 3.2 Construção, Área Livre e Tamanho Mínimo

- **Anatomia do Monograma Z**: Barra diagonal em 45° atravessando duas bases horizontais vermelhas (`#c72c3b`) com entalhes internos em ângulo de 45° lembrando trilhas de circuito impresso (PCB).
- **Área livre (Clear Space)**: Mínimo equivalente à altura da barra horizontal superior do monograma (`~20%` da altura total do símbolo) em todos os quatro lados. Nenhum texto, borda ou ícone deve invadir essa zona.
- **Tamanho mínimo**:
  - Monograma isolado (`ZuseMonogram`): **24px** de altura em tela (28px–36px recomendado em headers mobile/desktop; atualmente `h-8 sm:h-9` = 32px–36px).
  - Logotipo completo (`ZuseFullLogo` / `zuse-logotipo-negativo.svg`): **110px** de largura mínima para manter legibilidade de `LABS`.
- **Proibições absolutas**:
  - **PROIBIDO redesenhar, regenerar por IA, alterar proporções, distorcer o `viewBox` ou recolorir o monograma.**
  - Sempre utilizar os SVGs oficiais de `public/LOGOS-ZUSELABS/` ou os componentes derivados diretamente deles (`ZuseMonogram`, `ZuseLogotype`, `ZuseFullLogo` em `components/ui/zuse-logo.tsx`).
  - Não adicionar sombras neon vermelhas artificiais, contornos extras ou fundos em gradiente colorido atrás da logo.
  - Não escrever `Zuse Lab's` com apóstrofo (erro pontual visto em 1 post antigo do Instagram); a grafia oficial é sempre **Zuse Labs** (ou **ZUSE LABS**).

---

## 4. Linguagem Gráfica (`@getzuse` + Site)

Observada diretamente no grid do Instagram `@getzuse` e na arquitetura visual do site:

1. **Fundo escuro absoluto e atmosférico**: Base `#0b0b0d` com vinhetas sutis e eventuais halos vermelhos muito contidos atrás de objetos 3D/mockups (nunca fundos vermelhos chapados em tela inteira).
2. **Linhas finas vermelhas com dobra diagonal em 45°**: Assinatura gráfica central do tríptico fixado do `@getzuse` — linhas horizontais de `1px`–`2px` em `#c72c3b` que quebram em 45° (ecoando as trilhas de circuito do monograma Z), além de filetes verticais finos em `#c72c3b` marcando o início de headlines.
3. **Vermelho `#c72c3b` como acento cirúrgico**: Usado para destacar **1 a 3 palavras-chave** por headline (*"compila."*, *"NÃO ESTÁ NO DIGITAL?"*, *"DE NÍVEL."*, *"GOOGLE"*, *"não paga / boleto"*) e em micro-interações (linha expansível de `1px` no hover de Serviços, setas e estados ativos). Nunca usado como cor dominante de grandes blocos de texto.
4. **Mockups de hardware escuros em perspectiva**: Smartphones e notebooks pretos/grafite sobre fundo escuro exibindo interfaces reais em dark mode com métricas e gráficos em `#c72c3b` e `#ffffff` (presente tanto no Hero do site com `PhoneMockup` quanto nos posts fixados e de métricas do Instagram).
5. **Objetos 3D vermelhos e pretos metálicos sobre fundo escuro**: Utilizados em peças editoriais e destaques do Instagram (megafones preto/vermelho, foguete metálico vermelho/preto, ícones 3D dos destaques com aro fino vermelho).
6. **Layout limpo, sem excesso de pílulas ou cards decorativos**: O site adota estrutura editorial aberta (ex.: lista de serviços separada por fios `1px` em `#2b2d31`, sem caixas/cards desnecessários ou chuva de badges/pílulas coloridas).

---

## 5. Tom de Voz & Mensagens Oficiais

- **Personalidade**: Direto, técnico, pragmático e confiante — sem jargão corporativo vazio, sem promessas genéricas de agência de marketing, focado em engenharia que gera resultado operacional real.
- **Estrutura frasal**: Frases curtas, contraste claro entre problema e solução, verbos de ação concretos (*compilar, digitalizar, eliminar retrabalho, escalar, aparecer*).

### Slogans e Headlines Reais do Instagram `@getzuse`

- **"Você sonha, a gente compila."** *(slogan oficial da marca — presente no post central fixado e no H1 do site)*
- **"Hora de mudar de nível."** *(post fixado à direita)*
- **"Seu negócio ainda não está no digital?"** *(post fixado à esquerda)*
- **"Sua empresa precisa aparecer no Google"** *(com subtítulo: "Quem não é visto não é lembrado.")*
- **"Alcance não paga seu boleto"** *(posicionamento pragmático orientado a resultado real, não vaidade)*
- **"Métricas principais"** *(foco em dados e performance mensurável)*

---

## 6. Inconsistências Encontradas (Site Atual vs. Instagram `@getzuse` & Ativos Oficiais)

Lista objetiva baseada na inspeção direta do código-fonte e do print do `@getzuse`:

1. **Wordmark recriado em HTML no `<Logo />` vs. SVG oficial**:
   - Em `components/layout/logo.tsx`, o texto `ZUSE` / `LABS` é renderizado como `<span>` em Space Grotesk (`font-bold` / `font-semibold`), em vez de usar a geometria vetorial oficial de `zuse-logotipo-negativo.svg` / `ZuseFullLogo`. Além disso, `zuse-logo.tsx` alterou o fill de `ZUSE` de `#f1f1f1` (SVG oficial) para `#ffffff`.
2. **Fragmentação de cores escuras e cinzas fora da paleta oficial**:
   - O código usa 10+ tons de fundo escuro avulsos (`#0b0b0d`, `#111215`, `#121316`, `#101114`, `#0e0e10`, `#0c0d10`, `#141416`, `#16161a`, `#1a1b20`, `#09090b`, `#0a0a0b`) e múltiplos cinzas para texto (`#8a8f98`, `#9ca3af`, `#a1a1a6`, `#6b7280`, `#555a66`, `#525660`), enquanto `globals.css` define `--card: #111215` e `--muted-foreground: #9ca3af` (mas o resto do site usa majoritariamente `#8a8f98` — 155 ocorrências — e `#121316`).
3. **Falhas pontuais de contraste WCAG AA no código atual**:
   - Uso de `#6b7280` (4.07:1), `#555a66` (2.85:1) e `#525660` (2.68:1) sobre `#0b0b0d` falha WCAG AA para texto normal.
   - Uso de `#c72c3b` em textos pequenos (`text-xs` / `11px`–`12px`) sobre `#0b0b0d` (3.61:1) falha WCAG AA Normal (ex.: labels em `font-mono text-xs text-[#c72c3b]` em páginas de cases/mockups).
4. **Ausência das linhas diagonais 45° / filetes vermelhos do `@getzuse` no site**:
   - No Instagram, a linha fina `#c72c3b` com dobra diagonal 45° e o filete vertical vermelho ao lado de títulos são os elementos gráficos mais reconhecíveis da marca; no site atual, praticamente não aparecem (há apenas a linha horizontal de hover em `services-section.tsx`).
5. **CTAs principais do Hero em branco/transparente vs. acento vermelho do `@getzuse`**:
   - No `hero.tsx`, o botão principal ("Conhecer serviços") é branco chapado (`bg-white text-black`) e o secundário é contorno branco translúcido, deixando o vermelho `#c72c3b` ausente dos CTAs do Hero (enquanto no `@getzuse` e no hover da `navbar.tsx` o `#c72c3b` ancora a ação principal).
6. **Tom de voz mais institucional/formal no site vs. mais direto e provocativo no `@getzuse`**:
   - No Instagram, o tom é afiado e pragmático (*"Alcance não paga seu boleto"*, *"Hora de mudar de nível."*). Em trechos do site (`data/site.ts`), o copy fica mais genérico/corporativo (*"Atuação especializada nas camadas críticas da tecnologia empresarial"*, *"Vamos projetar o próximo capítulo da sua tecnologia?"*).
7. **Uso de cores de status externas (`emerald-400` / `emerald-500`) e pílulas dentro de mockups/cases**:
   - Embora o site principal seja limpo, telas de cases/mockups introduzem `emerald-400`, `#f87171` e pílulas `rounded-full` com borda/fundo translúcido, destoando da disciplina bicromática estrita (preto/grafite + branco + `#c72c3b`) vista no `@getzuse`.
8. **Fonte monoespaçada genérica (`--font-mono: monospace`)**:
   - O site usa `font-mono` em dezenas de pontos (footer, números de serviço, formulários, cases), mas depende do `monospace` padrão do SO em vez de uma fonte mono consistente ou de restringir seu uso a dados técnicos.
9. **Grafia inconsistente em post isolado do Instagram**:
   - Um post do feed (`"O web design feio vence o bonito?"`) grafou `Zuse Lab's` com apóstrofo; o site e os arquivos oficiais usam corretamente **Zuse Labs**.
