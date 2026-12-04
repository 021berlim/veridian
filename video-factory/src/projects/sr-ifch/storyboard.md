# Storyboard — SR-IFCH · UERJ

- **Slug:** `sr-ifch`
- **Composition ID:** `SrIfchUerj`
- **Cliente:** IFCH — Instituto de Filosofia e Ciências Humanas (UERJ)
- **Sistema:** SR-IFCH · UERJ (Sistema de Reservas de Auditórios e Salas)
- **Resolução / FPS:** `1920x1080` · `30 fps`
- **Duração Total:** `840 frames` (`28,0 segundos`)
- **Direção de Arte:** Light mode institucional premium (`#F8FAFC` / `#FFFFFF`), primária institucional `#0F172A`, acento azul `#2563EB`, profundidade em 3 planos (grade arquitetônica + halo azul translúcido + janela 3D com `CameraRig` + cards flutuantes 2.5D).
- **Dados:** 100% fictícios e plausíveis (ex.: *Auditório Bloco F*, *Sala 9012-B*, *Prof. Ricardo Lima*, *Profa. Helena Duarte*, *Depto. de Filosofia*).

---

## Timeline Cena a Cena

| # | Cena | Intervalo (frames) | Duração | Componente Principal | Movimento de Câmera & Micro-interações |
| :-: | :--- | :---: | :---: | :--- | :--- |
| 1 | **Abertura & Marca** | `0 – 90` | `90f` (3,0s) | `LogoIntro` | Hook cinético ("Espaços acadêmicos sob controle institucional.") → reveal do monograma **SR** + wordmark **SR-IFCH · UERJ** sobre arco luminoso azul. |
| 2 | **Acesso Institucional Seguro** | `90 – 240` | `150f` (5,0s) | `CameraRig` + `DeviceFrame` + `Cursor` | Portal de login institucional (Supabase Auth, sem cadastro público). Digitação animada do e-mail institucional `ricardo.lima@ifch.uerj.br`, verificação de convite departamental e clique do cursor em **"Entrar com Segurança"**. Callout 2.5D: *"Governança por Convite · RLS Ativo"*. |
| 3 | **Calendário Mensal de Auditórios** | `240 – 405` | `165f` (5,5s) | `CameraRig` + `DeviceFrame` + `UIMockup` + `Cursor` | Calendário mensal (fuso `America/Sao_Paulo`) filtrado pelo grupo ativo *Depto. de Filosofia*. Blocos de reserva entram em stagger; cursor navega até o dia **18** e clica no slot **14:00 – 16:00** do *Auditório Bloco F*. Card flutuante 2.5D mostra taxa de ocupação com `MetricCounter`. |
| 4 | **Reserva sem Conflito em Tempo Real** | `405 – 570` | `165f` (5,5s) | `CameraRig` + `DeviceFrame` + `UIMockup` + `Cursor` | Modal/painel de **Nova Reserva** dividido com timeline de disponibilidade do *Auditório Bloco F*. O sistema detecta tentativa no horário `10:00–12:00` (ocupado por *Seminário de Sociologia*), exibe alerta preventivo, cursor ajusta para `14:00–16:00`, validação muda para **Livre · Zero Conflito** e reserva é confirmada em *Minhas Reservas*. |
| 5 | **Painel Admin & Auditoria** | `570 – 720` | `150f` (5,0s) | `CameraRig` + `DeviceFrame` + `UIMockup` + `ChartDraw` + `DonutChart` + `MetricCounter` | Gestão administrativa de **Grupos Departamentais** (Filosofia, História, Ciências Sociais, Pós-Graduação), cadastro de auditórios, convites de docentes e trilha de **Auditoria** em tempo real. Gráfico de barras de reservas por departamento e `DonutChart` de conformidade/ocupação. |
| 6 | **Encerramento & CTA** | `720 – 840` | `120f` (4,0s) | `CTA` | Selo institucional *SR-IFCH · UERJ — Entregue para IFCH (UERJ)*, headline de fechamento e lockup **ZUSE LABS · zuselabs.com.br**. |

---

## Checklist de Qualidade

- [x] Todo texto em `pt-BR` com terminologia institucional fiel ao IFCH/UERJ.
- [x] Zero screenshots crus — UI 100% vetorial React/CSS/SVG.
- [x] Dados 100% fictícios e plausíveis.
- [x] Contraste WCAG AA validado em todos os textos, badges e tabelas.
- [x] Mínimo de 2 animações simultâneas por cena (câmera 3D + cursor/digitação/stagger/gráficos).
