# Storyboard — Maricá FC Store (`maricafc-ecommerce`)

- **Composition ID:** `MaricaFcEcommerce`
- **Resolução / FPS:** `1920x1080` @ `30 fps`
- **Duração Total:** `870 frames` (`29,0 segundos`)
- **Identidade Oficial:** Azul-marinho `#0A1E46`, Grená `#9E1B32`, Dourado `#D5B576`
- **Idioma:** `pt-BR` (100% dados fictícios)

---

## Mapa de Cenas

| # | Cena | Frames | Duração | Componentes Principais | Foco Visual & Interação |
| :-: | :--- | :---: | :---: | :--- | :--- |
| 1 | **LogoIntro** | `0 – 90` | `90f` (3,0s) | `LogoIntro` | Hook cinético `"O manto oficial, em experiência de clube."` → Reveal da marca **Maricá FC Store** (Maricá Futebol Clube) sobre fundo azul-marinho `#0A1E46`, feixe grená `#9E1B32` e horizonte dourado `#D5B576`. |
| 2 | **Hero Coleção Manto Oficial 26/27** | `90 – 255` | `165f` (5,5s) | `Transition`, `FeatureTitle`, `CameraRig`, `DeviceFrame`, `Cursor` | Vitrine Hero da Coleção 26/27 com camisa vetorial SVG de alta fidelidade. O `Cursor` clica na variação **Jogo II (Branca & Dourada)** (troca ao vivo do manto SVG), seleciona o tamanho **G** e clica em **Adicionar à Sacola** (+1 no carrinho + toast de confirmação). Callout 2.5D de envio em 24h. |
| 3 | **Mega Menu & Prateleiras Dinâmicas** | `255 – 420` | `165f` (5,5s) | `Transition`, `FeatureTitle`, `CameraRig`, `DeviceFrame`, `Cursor`, `ChartDraw` | Mega Menu hierárquico aberto (`Uniforme de Jogo`, `Treino`, `Torcedor`, `Outlet`). O `Cursor` seleciona **Lançamentos**, recolhendo o menu e revelando em stagger as prateleiras dinâmicas (**Lançamentos**, **Mais Vendidos**, **Para Você**) com 4 cards oficiais e selo `10% OFF PIX`. Callout 2.5D com `ChartDraw` de performance por coleção. |
| 4 | **Compre por Jogador (Elenco Fictício)** | `420 – 585` | `165f` (5,5s) | `Transition`, `FeatureTitle`, `CameraRig`, `DeviceFrame`, `Cursor` | Seção interativa **Compre por Jogador** com 4 atletas 100% fictícios (`#10 Caio Tavares`, `#09 Lucas Mendonça`, `#07 Rafael Coutinho`, `#01 Bruno Almeida`). O `Cursor` clica em `#10 Caio Tavares`, iluminando o card em dourado e deslizando o painel de personalização com as costas da camisa SVG (`10 · TAVARES`) pronta para compra. |
| 5 | **Página de Produto (10% OFF PIX) + Mobile Checkout** | `585 – 750` | `165f` (5,5s) | `Transition`, `FeatureTitle`, `CameraRig`, `DeviceFrame` (Desktop + Mobile), `MetricCounter` | Composição dual-device: no Desktop, ficha completa da Camisa Jogo I 26/27 com grade de estoque, destaque **10% OFF no PIX** (`R$ 269,91`) e `MetricCounter` de economia/conversão; no Mobile (2.5D à direita), checkout PIX do pedido fictício `#MFC-26841` com QR Code vetorial transicionando ao vivo para **Pagamento Aprovado**. |
| 6 | **CTA Zuse Labs** | `750 – 870` | `120f` (4,0s) | `CTA` | Encerramento institucional de alto contraste: `"E-commerce oficial sob medida para clubes e marcas."` + lockup **Zuse Labs** (`zuselabs.com.br`). |

---

## Checklist de Direção de Arte & Dados Fictícios

- **Contraste WCAG AA/AAA:** Texto branco `#FFFFFF` sobre `#0A1E46` (>14:1), dourado `#D5B576` sobre `#0A1E46` (8.3:1), texto branco `#FFFFFF` sobre grená `#9E1B32` (7.3:1).
- **Zero dados reais:** Todos os nomes de jogadores (`Caio Tavares`, `Lucas Mendonça`, `Rafael Coutinho`, `Bruno Almeida`), pedidos (`#MFC-26841`), estoques e preços são 100% fictícios.
- **Zero screenshots:** Todas as telas, escudos, camisas (frente e costas), Mega Menu, cards de elenco e QR Code são renderizados em React/CSS/SVG vetorial puro.
