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

export const COMPOSITION_ID = "ChaveCrm"
export const DURATION_IN_FRAMES = 780

export const ProjectVideo: React.FC = () => {
  const accent = theme.colors.primary

  return (
    <AbsoluteFill style={{ background: ZUSE_BRAND.bg }}>
      {/* 1. 0..75 — Abertura cinética minimalista */}
      <Sequence from={0} durationInFrames={75}>
        <KineticWordBeat
          beats={[
            { text: "WhatsApp.", duration: 24 },
            { text: "CRM.", highlight: "IA.", duration: 24 },
            { text: "C.H.A.V.E.", duration: 27 },
          ]}
          accentColor={accent}
          logoPath={theme.logoPath}
          systemName={theme.systemName}
        />
      </Sequence>

      {/* 2. 75..165 — 4 telas reais cercando statement central */}
      <Sequence from={75} durationInFrames={90}>
        <MultiScreenSurround
          screens={[
            "screens/chave-crm/02-imoveis.webp",
            "screens/chave-crm/01-funil.webp",
            "screens/chave-crm/04-conversas.webp",
            "screens/chave-crm/07-configuracoes-ia.webp",
          ]}
          centerText="Tudo no"
          centerHighlight="desktop."
          accentColor={accent}
          durationInFrames={90}
        />
      </Sequence>

      {/* 3. 165..285 — Zoom macro no Hub de empreendimentos */}
      <Sequence from={165} durationInFrames={120}>
        <MacroScreenInspect
          screenPath="screens/chave-crm/02-imoveis.webp"
          label="Hub de empreendimentos"
          accentColor={accent}
          durationInFrames={120}
          focusX={48}
          focusY={36}
          zoomFrom={0.94}
          zoomTo={1.36}
          rotateYFrom={-10}
          rotateYTo={-2}
          clickAtFrame={56}
          cursorStartX={1240}
          cursorStartY={740}
          cursorEndX={820}
          cursorEndY={480}
        />
      </Sequence>

      {/* 4. 285..405 — Zoom macro no Funil Kanban 6 estágios */}
      <Sequence from={285} durationInFrames={120}>
        <MacroScreenInspect
          screenPath="screens/chave-crm/01-funil.webp"
          label="Funil Kanban 6 estágios"
          accentColor={accent}
          durationInFrames={120}
          focusX={56}
          focusY={42}
          zoomFrom={0.95}
          zoomTo={1.38}
          rotateYFrom={10}
          rotateYTo={2}
          clickAtFrame={58}
          cursorStartX={680}
          cursorStartY={760}
          cursorEndX={1020}
          cursorEndY={490}
        />
      </Sequence>

      {/* 5. 405..525 — Zoom macro na central WhatsApp + ficha CRM */}
      <Sequence from={405} durationInFrames={120}>
        <MacroScreenInspect
          screenPath="screens/chave-crm/04-conversas.webp"
          label="WhatsApp + Ficha CRM"
          accentColor={accent}
          durationInFrames={120}
          focusX={64}
          focusY={44}
          zoomFrom={0.94}
          zoomTo={1.4}
          rotateYFrom={-9}
          rotateYTo={-1.5}
          clickAtFrame={56}
          cursorStartX={1320}
          cursorStartY={760}
          cursorEndX={1160}
          cursorEndY={500}
        />
      </Sequence>

      {/* 6. 525..600 — Pulso de progresso RAG */}
      <Sequence from={525} durationInFrames={75}>
        <ProgressPulseBeat
          label="Consultando base RAG (1.584 docs)"
          doneLabel="Resposta pronta"
          accentColor={accent}
          durationInFrames={75}
        />
      </Sequence>

      {/* 7. 600..660 — Zoom macro nas configurações multi-provedor de IA e OCR */}
      <Sequence from={600} durationInFrames={60}>
        <MacroScreenInspect
          screenPath="screens/chave-crm/07-configuracoes-ia.webp"
          label="8 provedores de IA & OCR"
          accentColor={accent}
          durationInFrames={60}
          focusX={52}
          focusY={38}
          zoomFrom={0.96}
          zoomTo={1.32}
          rotateYFrom={8}
          rotateYTo={1.5}
          clickAtFrame={32}
          cursorStartX={1200}
          cursorStartY={720}
          cursorEndX={940}
          cursorEndY={460}
        />
      </Sequence>

      {/* 8. 660..780 — Encerramento minimalista + Logo C.H.A.V.E. + Zuse Labs */}
      <Sequence from={660} durationInFrames={120}>
        <MinimalBrandOutro
          theme={theme}
          verbs={["Atenda.", "Qualifique.", "Feche."]}
        />
      </Sequence>
    </AbsoluteFill>
  )
}
