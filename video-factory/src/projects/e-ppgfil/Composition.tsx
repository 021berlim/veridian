import React from "react"
import { AbsoluteFill, Sequence } from "remotion"
import {
  KineticWordBeat,
  MultiScreenSurround,
  MacroScreenInspect,
  ProgressPulseBeat,
  MinimalBrandOutro,
  ZUSE_BRAND,
} from "../../components"
import { theme } from "./theme"

export const COMPOSITION_ID = "EPpgfilUerj"
export const DURATION_IN_FRAMES = 780

const ACCENT = theme.colors.accent

export const ProjectVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: ZUSE_BRAND.bg }}>
      {/* 1. 0..75 — Abertura cinética minimalista */}
      <Sequence from={0} durationInFrames={75}>
        <KineticWordBeat
          beats={[
            { text: "Sem papel.", duration: 22 },
            { text: "Sem senha.", duration: 23 },
            { text: "e-PPGFIL", highlight: "· UERJ", duration: 30 },
          ]}
          accentColor={ACCENT}
          logoPath={theme.logoPath}
          systemName={theme.systemName}
        />
      </Sequence>

      {/* 2. 75..165 — 4 telas reais cercando declaração central */}
      <Sequence from={75} durationInFrames={90}>
        <MultiScreenSurround
          screens={[
            "screens/e-ppgfil/01-portal-home.webp",
            "screens/e-ppgfil/02-nova-solicitacao.webp",
            "screens/e-ppgfil/03-consulta-protocolo.webp",
            "screens/e-ppgfil/04-formularios-oficiais.webp",
          ]}
          centerText="Secretaria"
          centerHighlight="digital."
          accentColor={ACCENT}
          durationInFrames={90}
        />
      </Sequence>

      {/* 3. 165..285 — Macro nos 5 cartões de serviço + clique em Abrir Solicitação */}
      <Sequence from={165} durationInFrames={120}>
        <MacroScreenInspect
          screenPath="screens/e-ppgfil/01-portal-home.webp"
          label="Portal oficial UERJ"
          accentColor={ACCENT}
          durationInFrames={120}
          focusX={42}
          focusY={54}
          zoomFrom={0.94}
          zoomTo={1.42}
          rotateYFrom={-10}
          rotateYTo={-2}
          clickAtFrame={60}
          cursorStartX={1260}
          cursorStartY={780}
          cursorEndX={740}
          cursorEndY={560}
        />
      </Sequence>

      {/* 4. 285..405 — Macro no formulário por CPF + clique */}
      <Sequence from={285} durationInFrames={120}>
        <MacroScreenInspect
          screenPath="screens/e-ppgfil/02-nova-solicitacao.webp"
          label="Solicitação pelo CPF"
          accentColor={ACCENT}
          durationInFrames={120}
          focusX={50}
          focusY={42}
          zoomFrom={0.96}
          zoomTo={1.44}
          rotateYFrom={9}
          rotateYTo={1.5}
          clickAtFrame={58}
          cursorStartX={1280}
          cursorStartY={740}
          cursorEndX={860}
          cursorEndY={430}
        />
      </Sequence>

      {/* 5. 405..525 — Macro na consulta de protocolo */}
      <Sequence from={405} durationInFrames={120}>
        <MacroScreenInspect
          screenPath="screens/e-ppgfil/03-consulta-protocolo.webp"
          label="Acompanhamento em tempo real"
          accentColor={ACCENT}
          durationInFrames={120}
          focusX={48}
          focusY={35}
          zoomFrom={0.94}
          zoomTo={1.46}
          rotateYFrom={-9}
          rotateYTo={-1.5}
          clickAtFrame={62}
          cursorStartX={1240}
          cursorStartY={760}
          cursorEndX={660}
          cursorEndY={495}
        />
      </Sequence>

      {/* 6. 525..600 — Pulso de progresso: Gerando protocolo & PDF -> Protocolado */}
      <Sequence from={525} durationInFrames={75}>
        <ProgressPulseBeat
          label="Gerando protocolo & PDF"
          doneLabel="Protocolado"
          accentColor={ACCENT}
          durationInFrames={75}
        />
      </Sequence>

      {/* 7. 600..660 — Macro nos 15 formulários oficiais */}
      <Sequence from={600} durationInFrames={60}>
        <MacroScreenInspect
          screenPath="screens/e-ppgfil/04-formularios-oficiais.webp"
          label="15 formulários oficiais"
          accentColor={ACCENT}
          durationInFrames={60}
          focusX={56}
          focusY={46}
          zoomFrom={0.96}
          zoomTo={1.38}
          rotateYFrom={8}
          rotateYTo={1}
          clickAtFrame={32}
          cursorStartX={1460}
          cursorStartY={720}
          cursorEndX={1210}
          cursorEndY={465}
        />
      </Sequence>

      {/* 8. 660..780 — Outro minimalista: verbos -> logo e-PPGFIL -> logo Zuse Labs */}
      <Sequence from={660} durationInFrames={120}>
        <MinimalBrandOutro
          theme={theme}
          verbs={["Solicite.", "Acompanhe.", "Resolva."]}
        />
      </Sequence>
    </AbsoluteFill>
  )
}
