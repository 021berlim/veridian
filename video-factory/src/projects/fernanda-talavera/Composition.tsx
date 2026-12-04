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

export const COMPOSITION_ID = "FernandaTalavera"
export const DURATION_IN_FRAMES = 780

export const ProjectVideo: React.FC = () => {
  const accent = theme.colors.primary

  return (
    <AbsoluteFill style={{ background: ZUSE_BRAND.bg }}>
      {/* Cena 1: 0..75 — Abertura cinética minimalista */}
      <Sequence from={0} durationInFrames={75} name="01-KineticWordBeat">
        <KineticWordBeat
          beats={[
            { text: "Alto", highlight: "padrão.", duration: 24 },
            { text: "Sem", highlight: "ruído.", duration: 24 },
            { text: "Fernanda", highlight: "Talavera", duration: 27 },
          ]}
          accentColor={accent}
          logoPath={theme.logoPath}
          systemName={theme.systemName}
        />
      </Sequence>

      {/* Cena 2: 75..165 — 4 telas reais cercando declaração central */}
      <Sequence from={75} durationInFrames={90} name="02-MultiScreenSurround">
        <MultiScreenSurround
          screens={[
            "screens/fernanda-talavera/section-01.webp",
            "screens/fernanda-talavera/section-03.webp",
            "screens/fernanda-talavera/section-06.webp",
            "screens/fernanda-talavera/section-08.webp",
          ]}
          centerText="Curadoria"
          centerHighlight="imobiliária."
          accentColor={accent}
          durationInFrames={90}
        />
      </Sequence>

      {/* Cena 3: 165..285 — Zoom macro na primeira dobra editorial */}
      <Sequence from={165} durationInFrames={120} name="03-PresencaEditorial">
        <MacroScreenInspect
          screenPath="screens/fernanda-talavera/section-01.webp"
          label="Presença editorial"
          accentColor={accent}
          durationInFrames={120}
          focusX={50}
          focusY={34}
          zoomFrom={0.94}
          zoomTo={1.36}
          rotateYFrom={-9}
          rotateYTo={-1.5}
          clickAtFrame={56}
          cursorStartX={1240}
          cursorStartY={780}
          cursorEndX={960}
          cursorEndY={540}
        />
      </Sequence>

      {/* Cena 4: 285..405 — Zoom macro nos empreendimentos */}
      <Sequence from={285} durationInFrames={120} name="04-VitrineSelecionada">
        <MacroScreenInspect
          screenPath="screens/fernanda-talavera/section-03.webp"
          label="Vitrine selecionada"
          accentColor={accent}
          durationInFrames={120}
          focusX={42}
          focusY={44}
          zoomFrom={0.95}
          zoomTo={1.4}
          rotateYFrom={9}
          rotateYTo={1.5}
          clickAtFrame={58}
          cursorStartX={660}
          cursorStartY={790}
          cursorEndX={880}
          cursorEndY={510}
        />
      </Sequence>

      {/* Cena 5: 405..525 — Zoom macro nos destaques arquiteturais */}
      <Sequence from={405} durationInFrames={120} name="05-DetalhesArquiteturais">
        <MacroScreenInspect
          screenPath="screens/fernanda-talavera/section-06.webp"
          label="Detalhes arquiteturais"
          accentColor={accent}
          durationInFrames={120}
          focusX={56}
          focusY={42}
          zoomFrom={0.94}
          zoomTo={1.42}
          rotateYFrom={-8}
          rotateYTo={-1}
          clickAtFrame={56}
          cursorStartX={1280}
          cursorStartY={740}
          cursorEndX={1020}
          cursorEndY={490}
        />
      </Sequence>

      {/* Cena 6: 525..600 — Pulso de performance */}
      <Sequence from={525} durationInFrames={75} name="06-ProgressPulseBeat">
        <ProgressPulseBeat
          label="Carregamento otimizado"
          doneLabel="Sub-segundo"
          accentColor={accent}
          durationInFrames={75}
        />
      </Sequence>

      {/* Cena 7: 600..660 — Zoom na simulação e contato consultivo */}
      <Sequence from={600} durationInFrames={60} name="07-AtendimentoConsultivo">
        <MacroScreenInspect
          screenPath="screens/fernanda-talavera/section-08.webp"
          label="Atendimento consultivo"
          accentColor={accent}
          durationInFrames={60}
          focusX={52}
          focusY={48}
          zoomFrom={0.96}
          zoomTo={1.34}
          rotateYFrom={8}
          rotateYTo={1}
          clickAtFrame={34}
          cursorStartX={1200}
          cursorStartY={760}
          cursorEndX={960}
          cursorEndY={540}
        />
      </Sequence>

      {/* Cena 8: 660..780 — Encerramento minimalista com verbos + logos reais */}
      <Sequence from={660} durationInFrames={120} name="08-MinimalBrandOutro">
        <MinimalBrandOutro
          theme={theme}
          verbs={["Explore.", "Simule.", "Conquiste."]}
        />
      </Sequence>
    </AbsoluteFill>
  )
}
