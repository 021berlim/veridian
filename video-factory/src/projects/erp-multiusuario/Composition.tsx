import React from "react"
import { AbsoluteFill, Sequence } from "remotion"
import {
  KineticWordBeat,
  MacroScreenInspect,
  MinimalBrandOutro,
  MultiScreenSurround,
  ProgressPulseBeat,
  ZUSE_BRAND,
} from "../../components"
import { theme } from "./theme"

export const COMPOSITION_ID = "ZuseLabsErp"
export const DURATION_IN_FRAMES = 780

export const ProjectVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: ZUSE_BRAND.bg }}>
      {/* 1. 0..75 — Kinetic Word Beat */}
      <Sequence from={0} durationInFrames={75}>
        <KineticWordBeat
          beats={[
            { text: "Financeiro.", duration: 22 },
            { text: "Fiscal.", highlight: "Seguro.", duration: 24 },
            { text: "Zuse Labs", highlight: "ERP", duration: 29 },
          ]}
          accentColor={theme.colors.primary}
          logoPath={theme.logoPath}
          systemName={theme.systemName}
        />
      </Sequence>

      {/* 2. 75..165 — Multi-Screen Surround */}
      <Sequence from={75} durationInFrames={90}>
        <MultiScreenSurround
          screens={[
            "screens/erp-multiusuario/01-dashboard.webp",
            "screens/erp-multiusuario/02-clientes.webp",
            "screens/erp-multiusuario/04-notas-fiscais.webp",
            "screens/erp-multiusuario/06-cofre.webp",
          ]}
          centerText="Gestão"
          centerHighlight="unificada."
          accentColor={theme.colors.primary}
          durationInFrames={90}
        />
      </Sequence>

      {/* 3. 165..285 — Macro Screen Inspect: Dashboard & Teto Fiscal */}
      <Sequence from={165} durationInFrames={120}>
        <MacroScreenInspect
          screenPath="screens/erp-multiusuario/01-dashboard.webp"
          label="Dashboard & Teto fiscal"
          accentColor={theme.colors.primary}
          durationInFrames={120}
          focusX={58}
          focusY={58}
          zoomFrom={0.94}
          zoomTo={1.36}
          rotateYFrom={-9}
          rotateYTo={-1.5}
          clickAtFrame={64}
          cursorStartX={1360}
          cursorStartY={820}
          cursorEndX={980}
          cursorEndY={610}
        />
      </Sequence>

      {/* 4. 285..405 — Macro Screen Inspect: Clientes PJ & Contratos */}
      <Sequence from={285} durationInFrames={120}>
        <MacroScreenInspect
          screenPath="screens/erp-multiusuario/02-clientes.webp"
          label="Clientes PJ & Contratos"
          accentColor={theme.colors.primary}
          durationInFrames={120}
          focusX={56}
          focusY={62}
          zoomFrom={0.94}
          zoomTo={1.38}
          rotateYFrom={9}
          rotateYTo={1.5}
          clickAtFrame={62}
          cursorStartX={1320}
          cursorStartY={800}
          cursorEndX={820}
          cursorEndY={660}
        />
      </Sequence>

      {/* 5. 405..525 — Macro Screen Inspect: Notas Fiscais NFS-e */}
      <Sequence from={405} durationInFrames={120}>
        <MacroScreenInspect
          screenPath="screens/erp-multiusuario/04-notas-fiscais.webp"
          label="Notas fiscais NFS-e"
          accentColor={theme.colors.primary}
          durationInFrames={120}
          focusX={58}
          focusY={66}
          zoomFrom={0.94}
          zoomTo={1.36}
          rotateYFrom={-8}
          rotateYTo={-1}
          clickAtFrame={60}
          cursorStartX={1340}
          cursorStartY={820}
          cursorEndX={960}
          cursorEndY={720}
        />
      </Sequence>

      {/* 6. 525..600 — Progress Pulse Beat: Auditoria & Cofre */}
      <Sequence from={525} durationInFrames={75}>
        <ProgressPulseBeat
          label="Auditoria & Cofre criptografado"
          doneLabel="100% Rastreável"
          accentColor={theme.colors.primary}
          durationInFrames={75}
        />
      </Sequence>

      {/* 7. 600..660 — Macro Screen Inspect: Cofre & Logs */}
      <Sequence from={600} durationInFrames={60}>
        <MacroScreenInspect
          screenPath="screens/erp-multiusuario/06-cofre.webp"
          label="Cofre & Logs"
          accentColor={theme.colors.primary}
          durationInFrames={60}
          focusX={59}
          focusY={66}
          zoomFrom={0.96}
          zoomTo={1.34}
          rotateYFrom={8}
          rotateYTo={1.5}
          clickAtFrame={34}
          cursorStartX={1340}
          cursorStartY={860}
          cursorEndX={1120}
          cursorEndY={790}
        />
      </Sequence>

      {/* 8. 660..780 — Minimal Brand Outro */}
      <Sequence from={660} durationInFrames={120}>
        <MinimalBrandOutro
          theme={theme}
          verbs={["Controle.", "Fature.", "Escale."]}
        />
      </Sequence>
    </AbsoluteFill>
  )
}
