---
name: video-storyteller
description: Cria roteiro e storyboard.md por projeto em pt-BR com base nas funcionalidades reais de video-factory/projects.json e no ritmo do STYLE_GUIDE.md.
---

# Video Storyteller

## Objetivo
Gerar `video-factory/src/projects/<slug>/storyboard.md` estruturando um vídeo-demonstração de **28 a 34 segundos (840–1020 frames @ 30fps)** em `pt-BR` que valoriza as funcionalidades reais do sistema.

## Regras
- Use **somente** funcionalidades presentes em `video-factory/projects.json` para o `<slug>`.
- Todo dado exibido (nomes, valores, e-mails, protocolos, placas, CPFs, telefones) deve ser **100% fictício e plausível**.
- Estrutura narrativa obrigatória (alinhada ao `STYLE_GUIDE.md`):
  1. **Cena 1 — Hook + Identidade (90 frames / 3s)**: frase curta de dor/proposta + reveal da marca do sistema e empresa cliente (`LogoIntro`).
  2. **Cenas 2 a 5 — 3 a 4 Funcionalidades Reais (150–180 frames / 5–6s cada)**: cada cena foca em 1 módulo real do sistema com `FeatureTitle`, `CameraRig`, `DeviceFrame`, UI viva em código, `Cursor`/`MetricCounter`/`ChartDraw` e callout 2.5D.
  3. **Cena Final — Diferencial & CTA (120 frames / 4s)**: "Desenvolvido sob medida pela **Zuse Labs**" + selo da marca (`CTA`).

## Formato do `storyboard.md`
Tabela contendo: `# Cena | Início–Fim (frames) | Duração (s) | Funcionalidade Real | Título Cinético | Animação de Câmera & UI | Dados Fictícios Usados`.
