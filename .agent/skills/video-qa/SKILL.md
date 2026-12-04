---
name: video-qa
description: Executa controle de qualidade em Remotion renderizando stills de cada cena, verificando tsc, contraste, recorte de texto, aderência ao STYLE_GUIDE e ausência de dados reais.
---

# Video QA

## Checklist de Validação (máximo 3 ciclos de correção)
1. **Tipagem**: rodar `npx tsc --noEmit` em `video-factory/` — deve retornar 0 erros.
2. **Stills por cena**: renderizar 1 frame representativo de cada cena (intro, cada funcionalidade e CTA) em `video-factory/out/<slug>/stills/` via `npx remotion still`.
3. **Inspeção visual multimodal** (abrir os PNGs com `read_file`):
   - Nenhum texto cortado ou saindo do enquadramento 1920x1080.
   - Contraste AA legível em títulos, cards, badges e botões.
   - Sem elementos sobrepostos acidentalmente ou flicker.
   - Aderência ao `STYLE_GUIDE.md` (profundidade, perspectiva 3D, iluminação, UI viva).
   - **Zero dados reais**: nenhum telefone, CPF, e-mail real, chave de API ou dado sensível.
   - 100% em `pt-BR`.
4. **Veredito**:
   - Se **reprovado**, corrigir diretamente em `src/projects/<slug>/**` e repetir o ciclo (máx. 3 ciclos).
   - Se **aprovado**, atualizar `video-factory/registry/<slug>.json` com `"status": "approved"`.
