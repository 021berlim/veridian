---
name: premium-art-direction
description: Aplica a direção de arte premium definida em video-factory/references/STYLE_GUIDE.md para vídeos SaaS em Remotion e valida o checklist de acabamento cinematográfico.
---

# Premium Art Direction

## Referência Obrigatória
Antes de aprovar ou ajustar qualquer cena, leia `video-factory/references/STYLE_GUIDE.md`. Ele tem prioridade absoluta sobre qualquer padrão genérico.

## Princípios Visuais
1. **Profundidade em 3 planos**:
   - Fundo atmosférico (gradiente radial da cor primária em 18%–35% de opacidade + grid sutil ou orbes suaves).
   - Plano médio: dispositivo (`DeviceFrame`) com perspectiva 3D leve (`CameraRig`: `rotateY(-6..6deg)`, `rotateX(2..5deg)`), borda luminosa (`rim light`) e sombra profunda.
   - Primeiro plano: callout 2.5D flutuante, cursor animado (`Cursor`) ou título cinético (`FeatureTitle`).
2. **UI viva, nunca estática**: toda cena deve animar pelo menos 2 elementos simultâneos (câmera + gráfico/contador/cursor/digitação/stagger de cards).
3. **Física consistente**: springs suaves (`damping: 18–22, stiffness: 130–160, mass: 0.9`), sem bounce caricato.
4. **Identidade do cliente**: sidebar, topbar, termos do domínio e paleta 100% fiéis ao `theme.ts` do projeto; zero screenshots crus; dados sempre fictícios em `pt-BR`.

## Checklist de Acabamento Premium
- [ ] Máximo de 1 mensagem principal por cena; títulos legíveis em 1 segundo (2–6 palavras).
- [ ] Contraste mínimo WCAG AA em todos os rótulos, botões e badges.
- [ ] Nenhum texto cortado, sobreposto ou vazando fora do frame 1920x1080.
- [ ] Transições suaves (`Transition`) entre cenas sem cortes bruscos.
- [ ] Encerramento com `CTA` destacando "Sob medida pela Zuse Labs".
