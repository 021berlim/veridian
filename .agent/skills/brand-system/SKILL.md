---
name: brand-system
description: Extrai a identidade visual do projeto cliente a partir de video-factory/projects.json e gera theme.ts com paleta, tipografia e validação de contraste WCAG AA.
---

# Brand System

## Objetivo
Criar `video-factory/src/projects/<slug>/theme.ts` exportando o objeto `ProjectTheme` tipado com as cores, gradientes, tipografia e identidade verbal do cliente.

## Regras
- Respeite a paleta real documentada em `video-factory/projects.json`.
- Garanta **contraste mínimo WCAG AA (4.5:1 para texto normal, 3:1 para títulos grandes)** entre `text`/`surface`, `textOnPrimary`/`primary` e `muted`/`background`.
- Inclua no `theme.ts`:
  - `slug`, `systemName`, `clientName`, `segment`, `domainTag`
  - `mode`: `"dark"` | `"light"`
  - `colors`: `bg`, `bgElevated`, `surface`, `surfaceGlass`, `border`, `primary`, `primaryGlow`, `secondary`, `accent`, `text`, `textMuted`, `textOnPrimary`, `success`, `warning`
  - `fonts`: `heading`, `body`, `mono`
  - `monogram`: iniciais estilizadas (2–4 caracteres) para o logotipo vetorial limpo quando `logo === null`.
