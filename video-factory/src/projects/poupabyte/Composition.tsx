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

export const COMPOSITION_ID = "PoupaByte"
export const DURATION_IN_FRAMES = 780

export const ProjectVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: ZUSE_BRAND.bg }}>
      {/* 1. 0..75 (2.5s) — Kinetic Word Beat */}
      <Sequence from={0} durationInFrames={75}>
        <KineticWordBeat
          beats={[
            { text: "Finanças.", duration: 22 },
            { text: "Web &", highlight: "Android.", duration: 24 },
            { text: "PoupaByte", duration: 29 },
          ]}
          accentColor={theme.colors.primary}
          logoPath={theme.logoPath}
          systemName={theme.systemName}
        />
      </Sequence>

      {/* 2. 75..165 (3.0s) — Multi-Screen Surround */}
      <Sequence from={75} durationInFrames={90}>
        <MultiScreenSurround
          screens={[
            "screens/poupabyte/01-entrada.webp",
            "screens/poupabyte/02-dashboard.webp",
            "screens/poupabyte/03-movimentacoes.webp",
            "screens/poupabyte/06-assistente-penny.webp",
          ]}
          centerText="Clareza"
          centerHighlight="financeira."
          accentColor={theme.colors.primary}
          durationInFrames={90}
        />
      </Sequence>

      {/* 3. 165..285 (4.0s) — Macro Screen Inspect: Entrada Web & Android */}
      <Sequence from={165} durationInFrames={120}>
        <MacroScreenInspect
          screenPath="screens/poupabyte/01-entrada.webp"
          label="Web & Android Capacitor"
          accentColor={theme.colors.primary}
          durationInFrames={120}
          focusX={48}
          focusY={46}
          zoomFrom={0.94}
          zoomTo={1.34}
          rotateYFrom={-9}
          rotateYTo={-1}
          clickAtFrame={64}
          cursorStartX={1240}
          cursorStartY={820}
          cursorEndX={830}
          cursorEndY={650}
        />
      </Sequence>

      {/* 4. 285..405 (4.0s) — Macro Screen Inspect: Dashboard / Saldo */}
      <Sequence from={285} durationInFrames={120}>
        <MacroScreenInspect
          screenPath="screens/poupabyte/02-dashboard.webp"
          label="Saldo em tempo real"
          accentColor={theme.colors.accent}
          durationInFrames={120}
          focusX={42}
          focusY={30}
          zoomFrom={0.94}
          zoomTo={1.38}
          rotateYFrom={9}
          rotateYTo={1}
          clickAtFrame={62}
          cursorStartX={1380}
          cursorStartY={740}
          cursorEndX={1060}
          cursorEndY={440}
        />
      </Sequence>

      {/* 5. 405..525 (4.0s) — Macro Screen Inspect: Lançamentos & Extratos */}
      <Sequence from={405} durationInFrames={120}>
        <MacroScreenInspect
          screenPath="screens/poupabyte/03-movimentacoes.webp"
          label="Extratos PDF & Limites"
          accentColor={theme.colors.primary}
          durationInFrames={120}
          focusX={66}
          focusY={16}
          zoomFrom={0.94}
          zoomTo={1.42}
          rotateYFrom={-9}
          rotateYTo={-1}
          clickAtFrame={60}
          cursorStartX={1020}
          cursorStartY={720}
          cursorEndX={1265}
          cursorEndY={165}
        />
      </Sequence>

      {/* 6. 525..600 (2.5s) — Progress Pulse Beat: IA P.E.N.N.Y. */}
      <Sequence from={525} durationInFrames={75}>
        <ProgressPulseBeat
          label="Analisando com P.E.N.N.Y. IA"
          doneLabel="Plano pronto"
          accentColor={theme.colors.accent}
          durationInFrames={75}
        />
      </Sequence>

      {/* 7. 600..660 (2.0s) — Macro Screen Inspect: Assistente P.E.N.N.Y. */}
      <Sequence from={600} durationInFrames={60}>
        <MacroScreenInspect
          screenPath="screens/poupabyte/06-assistente-penny.webp"
          label="Assistente IA P.E.N.N.Y."
          accentColor={theme.colors.primary}
          durationInFrames={60}
          focusX={58}
          focusY={34}
          zoomFrom={0.96}
          zoomTo={1.4}
          rotateYFrom={8}
          rotateYTo={1}
          clickAtFrame={34}
          cursorStartX={1280}
          cursorStartY={700}
          cursorEndX={1075}
          cursorEndY={415}
        />
      </Sequence>

      {/* 8. 660..780 (4.0s) — Minimal Brand Outro */}
      <Sequence from={660} durationInFrames={120}>
        <MinimalBrandOutro
          theme={theme}
          verbs={["Organize.", "Planeje.", "Evolua."]}
        />
      </Sequence>
    </AbsoluteFill>
  )
}
