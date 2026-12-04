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

export const COMPOSITION_ID = "MaricaFcEcommerce"
export const DURATION_IN_FRAMES = 780

const SCREENS = {
  homeHero: "screens/maricafc-ecommerce/01-home-hero.webp",
  vitrineLancamentos: "screens/maricafc-ecommerce/02-vitrine-lancamentos.webp",
  comprePorJogador: "screens/maricafc-ecommerce/03-compre-por-jogador.webp",
  categoriaUniformes: "screens/maricafc-ecommerce/04-categoria-uniformes.webp",
  produtoDetalhe: "screens/maricafc-ecommerce/05-produto-detalhe.webp",
} as const

export const ProjectVideo: React.FC = () => {
  const accent = theme.colors.primary

  return (
    <AbsoluteFill style={{ background: ZUSE_BRAND.bg }}>
      {/* 1. 0..75 — Abertura cinética minimalista */}
      <Sequence from={0} durationInFrames={75}>
        <KineticWordBeat
          beats={[
            { text: "O manto", highlight: "oficial.", duration: 24 },
            { text: "Para a", highlight: "torcida.", duration: 24 },
            { text: "Maricá FC", highlight: "Store", duration: 27 },
          ]}
          accentColor={accent}
          logoPath={theme.logoPath}
          systemName={theme.systemName}
        />
      </Sequence>

      {/* 2. 75..165 — 4 telas reais cercando afirmação central */}
      <Sequence from={75} durationInFrames={90}>
        <MultiScreenSurround
          screens={[
            SCREENS.homeHero,
            SCREENS.vitrineLancamentos,
            SCREENS.comprePorJogador,
            SCREENS.produtoDetalhe,
          ]}
          centerText="Loja oficial"
          centerHighlight="do clube."
          accentColor={accent}
          durationInFrames={90}
        />
      </Sequence>

      {/* 3. 165..285 — Zoom macro no Manto Titular e seleção de tamanho */}
      <Sequence from={165} durationInFrames={120}>
        <MacroScreenInspect
          screenPath={SCREENS.homeHero}
          label="Coleção oficial 26/27"
          accentColor={accent}
          durationInFrames={120}
          focusX={38}
          focusY={62}
          zoomFrom={0.95}
          zoomTo={1.36}
          rotateYFrom={-9}
          rotateYTo={-2}
          clickAtFrame={56}
          cursorStartX={1160}
          cursorStartY={820}
          cursorEndX={560}
          cursorEndY={735}
        />
      </Sequence>

      {/* 4. 285..405 — Zoom macro em Compre por Jogador */}
      <Sequence from={285} durationInFrames={120}>
        <MacroScreenInspect
          screenPath={SCREENS.comprePorJogador}
          label="Compre por jogador"
          accentColor={accent}
          durationInFrames={120}
          focusX={50}
          focusY={78}
          zoomFrom={0.94}
          zoomTo={1.42}
          rotateYFrom={9}
          rotateYTo={2}
          clickAtFrame={58}
          cursorStartX={1320}
          cursorStartY={420}
          cursorEndX={960}
          cursorEndY={760}
        />
      </Sequence>

      {/* 5. 405..525 — Zoom macro no catálogo Uniformes de Jogo com filtros */}
      <Sequence from={405} durationInFrames={120}>
        <MacroScreenInspect
          screenPath={SCREENS.categoriaUniformes}
          label="Uniformes de jogo"
          accentColor={accent}
          durationInFrames={120}
          focusX={32}
          focusY={54}
          zoomFrom={0.95}
          zoomTo={1.38}
          rotateYFrom={-8}
          rotateYTo={-1.5}
          clickAtFrame={55}
          cursorStartX={1280}
          cursorStartY={780}
          cursorEndX={720}
          cursorEndY={580}
        />
      </Sequence>

      {/* 6. 525..600 — Beat de progresso PIX 10% OFF */}
      <Sequence from={525} durationInFrames={75}>
        <ProgressPulseBeat
          label="Desconto PIX aplicado"
          doneLabel="10% OFF"
          accentColor={accent}
          durationInFrames={75}
        />
      </Sequence>

      {/* 7. 600..660 — Zoom macro no detalhe do produto (Grade & Checkout PIX) */}
      <Sequence from={600} durationInFrames={60}>
        <MacroScreenInspect
          screenPath={SCREENS.produtoDetalhe}
          label="Grade & Checkout PIX"
          accentColor={accent}
          durationInFrames={60}
          focusX={72}
          focusY={55}
          zoomFrom={0.96}
          zoomTo={1.36}
          rotateYFrom={8}
          rotateYTo={2}
          clickAtFrame={30}
          cursorStartX={980}
          cursorStartY={760}
          cursorEndX={1275}
          cursorEndY={575}
        />
      </Sequence>

      {/* 8. 660..780 — Encerramento minimalista com verbos + escudo MFC + Zuse Labs */}
      <Sequence from={660} durationInFrames={120}>
        <MinimalBrandOutro
          theme={theme}
          verbs={["Escolha.", "Vista.", "Torça."]}
        />
      </Sequence>
    </AbsoluteFill>
  )
}
