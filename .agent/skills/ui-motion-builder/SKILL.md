---
name: ui-motion-builder
description: Recria as telas reais do sistema animadas em código React/Remotion dentro de video-factory/src/projects/<slug>/ usando os componentes compartilhados e theme.ts.
---

# UI Motion Builder

## Objetivo
Implementar a composição principal do projeto em `video-factory/src/projects/<slug>/Composition.tsx` (e subcomponentes internos em `src/projects/<slug>/scenes/` se necessário) recriando as telas reais em código limpo.

## Regras Estritas
- **Escopo exclusivo**: edite APENAS arquivos em `video-factory/src/projects/<slug>/**` e `video-factory/out/<slug>/**`. Nunca edite `src/Root.tsx` nem `src/components/**`.
- **Nunca use screenshots crus**; construa interfaces reais em HTML/CSS/SVG vetorial com a identidade do cliente (sidebar/topbar, tabelas, cards, modais, gráficos, fluxos).
- Reutilize os componentes compartilhados de `../../components`: `LogoIntro`, `DeviceFrame`, `UIMockup`, `CameraRig`, `FeatureTitle`, `MetricCounter`, `ChartDraw`, `Cursor`, `Transition`, `CTA`.
- Exporte:
  - `COMPOSITION_ID` (ex.: `"MaricaFcEcommerce"`)
  - `DURATION_IN_FRAMES` (entre `780` e `1020`, múltiplo limpo a 30fps)
  - `ProjectVideo: React.FC`
- Ao concluir, grave o manifesto em `video-factory/registry/<slug>.json`:
  ```json
  {
    "slug": "<slug>",
    "compositionId": "<COMPOSITION_ID>",
    "durationInFrames": 870,
    "fps": 30,
    "width": 1920,
    "height": 1080,
    "status": "approved",
    "entry": "./projects/<slug>/Composition"
  }
  ```
