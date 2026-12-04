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

export const COMPOSITION_ID = "BackstageVault"
export const DURATION_IN_FRAMES = 780

const SCREENS = {
  hero: "screens/backstage-site/01-hero-vault.webp",
  comoJogar: "screens/backstage-site/02-como-jogar.webp",
  economiaVip: "screens/backstage-site/03-economia-vip.webp",
  patchNotes: "screens/backstage-site/04-patch-notes.webp",
  authDiscord: "screens/backstage-site/05-autenticacao-discord.webp",
} as const

export const ProjectVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: ZUSE_BRAND.bg }}>
      {/* 1. 0..75 — 3 batidas rápidas com logo PNG na última batida */}
      <Sequence from={0} durationInFrames={75} premountFor={15}>
        <KineticWordBeat
          beats={[
            { text: "FiveM.", duration: 24 },
            { text: "Via", highlight: "Discord.", duration: 24 },
            { text: "Backstage", duration: 27 },
          ]}
          accentColor={theme.colors.primary}
          logoPath={theme.logoPath}
          systemName={theme.systemName}
        />
      </Sequence>

      {/* 2. 75..165 — 4 telas reais cercando a frase central */}
      <Sequence from={75} durationInFrames={90} premountFor={15}>
        <MultiScreenSurround
          screens={[
            SCREENS.hero,
            SCREENS.authDiscord,
            SCREENS.economiaVip,
            SCREENS.comoJogar,
          ]}
          centerText="Tudo em"
          centerHighlight="um portal."
          accentColor={theme.colors.primary}
          durationInFrames={90}
        />
      </Sequence>

      {/* 3. 165..285 — Zoom macro no contador de players online e botão Jogar Agora */}
      <Sequence from={165} durationInFrames={120} premountFor={15}>
        <MacroScreenInspect
          screenPath={SCREENS.hero}
          label="Players online ao vivo"
          accentColor={theme.colors.primary}
          durationInFrames={120}
          focusX={50}
          focusY={68}
          zoomFrom={1.04}
          zoomTo={1.4}
          rotateYFrom={-9}
          rotateYTo={-2}
          clickAtFrame={64}
          cursorStartX={1240}
          cursorStartY={820}
          cursorEndX={960}
          cursorEndY={735}
        />
      </Sequence>

      {/* 4. 285..405 — Zoom macro no login Discord OAuth2 */}
      <Sequence from={285} durationInFrames={120} premountFor={15}>
        <MacroScreenInspect
          screenPath={SCREENS.authDiscord}
          label="Login Discord & Allowlist"
          accentColor={theme.colors.primary}
          durationInFrames={120}
          focusX={50}
          focusY={58}
          zoomFrom={0.96}
          zoomTo={1.44}
          rotateYFrom={9}
          rotateYTo={2}
          clickAtFrame={62}
          cursorStartX={1210}
          cursorStartY={790}
          cursorEndX={960}
          cursorEndY={625}
        />
      </Sequence>

      {/* 5. 405..525 — Zoom macro na loja PIX automatizada */}
      <Sequence from={405} durationInFrames={120} premountFor={15}>
        <MacroScreenInspect
          screenPath={SCREENS.economiaVip}
          label="Loja PIX automatizada"
          accentColor={theme.colors.primary}
          durationInFrames={120}
          focusX={50}
          focusY={36}
          zoomFrom={1.05}
          zoomTo={1.38}
          rotateYFrom={-8}
          rotateYTo={-1.5}
          clickAtFrame={62}
          cursorStartX={1220}
          cursorStartY={680}
          cursorEndX={955}
          cursorEndY={385}
        />
      </Sequence>

      {/* 6. 525..600 — Sincronização Discord & FiveM */}
      <Sequence from={525} durationInFrames={75} premountFor={15}>
        <ProgressPulseBeat
          label="Sincronizando Discord & FiveM"
          doneLabel="Conectado"
          accentColor={theme.colors.primary}
          durationInFrames={75}
        />
      </Sequence>

      {/* 7. 600..660 — Zoom suave em Patch Notes & Suporte */}
      <Sequence from={600} durationInFrames={60} premountFor={15}>
        <MacroScreenInspect
          screenPath={SCREENS.patchNotes}
          label="Patch notes & Suporte"
          accentColor={theme.colors.primary}
          durationInFrames={60}
          focusX={44}
          focusY={52}
          zoomFrom={1.05}
          zoomTo={1.28}
          rotateYFrom={7}
          rotateYTo={1.5}
          clickAtFrame={36}
          cursorStartX={1160}
          cursorStartY={760}
          cursorEndX={560}
          cursorEndY={755}
        />
      </Sequence>

      {/* 8. 660..780 — Outro minimalista com verbos + logo PNG Backstage + Zuse Labs */}
      <Sequence from={660} durationInFrames={120} premountFor={15}>
        <MinimalBrandOutro
          theme={theme}
          verbs={["Conecte.", "Gerencie.", "Jogue."]}
        />
      </Sequence>
    </AbsoluteFill>
  )
}
