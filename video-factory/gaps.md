# Gaps & Dados Ausentes — Video Factory

Registro transparente de campos ausentes (`null`) ou limitações observadas durante a descoberta, sem invenção de dados.

| Projeto | Campo / Item | Status | Observação |
| :--- | :--- | :--- | :--- |
| `chave-crm` | Código-fonte local | `null` | O repositório de código do `C.H.A.V.E.` não está presente no workspace nem na conta GitHub `021berlim`; funcionalidades e telas foram extraídas estritamente do cadastro verificado em `data/projects.ts` e das capturas reais em `public/projects/chave/`. |
| Todos os 9 projetos | `logo` (SVG vetorial dedicado em `projects.json`) | `null` | Os temas por projeto recriam monogramas/logotipos tipográficos limpos em código conforme a identidade real de cada cliente, sem reutilizar arquivos externos não verificados. |
| `sr-ifch` | Telas autenticadas em produção | Restrito por Auth | A URL pública `https://sr-ifch.vercel.app` exige autenticação Supabase; as telas internas recriadas em Remotion seguem fielmente a estrutura de código lida em `C:\Users\joao.motta\Documents\Sistemas\sr-ifch\app\dashboard\**` (calendário mensal de auditórios, grupos e painel admin) com dados 100% fictícios. |
| Referências YouTube | Extração de frames via `ffmpeg` | Contornado via Método C | O binário `ffmpeg` bundled do Playwright não inclui decodificador H.264/AV1 para os `.mp4` baixados; todos os 4 vídeos foram analisados integralmente via visão multimodal (Método C) diretamente a partir dos arquivos `.mp4` em `video-factory/references/`. |
