import React from "react"
import { AbsoluteFill, Sequence } from "remotion"
import {
  KineticWordBeat,
  MacroScreenInspect,
  MinimalBrandOutro,
  ProgressPulseBeat,
  ZUSE_BRAND,
} from "../../components"
import type { ProjectTheme } from "../../components"

export const COMPOSITION_ID = "CortanaAi"
export const DURATION_IN_FRAMES = 660

const theme: ProjectTheme = {
  slug: "cortana",
  systemName: "CORTANA",
  clientName: "Zuse Labs · IA Local-First",
  segment: "Assistente Pessoal Cibernética Local",
  domainTag: "cortana",
  mode: "dark",
  monogram: "CT",
  logoPath: "logos/cortana.png",
  colors: {
    bg: "#0B0B0D",
    bgElevated: "#121316",
    surface: "#040B24",
    surfaceGlass: "rgba(7, 26, 77, 0.85)",
    border: "#2B2D31",
    primary: "#4DE3FF",
    primaryGlow: "rgba(30, 107, 255, 0.38)",
    secondary: "#1E6BFF",
    accent: "#8A7BFF",
    text: "#FFFFFF",
    textMuted: "#A1A7B4",
    textOnPrimary: "#040B24",
    success: "#3DFFB5",
    warning: "#FFB020",
  },
  fonts: {
    heading: "Inter, system-ui, sans-serif",
    body: "Inter, system-ui, sans-serif",
    mono: "ui-monospace, SFMono-Regular, Menlo, monospace",
  },
}

export const ProjectVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: ZUSE_BRAND.bg }}>
      {/* 1. 0..75 — Abertura cinética minimalista */}
      <Sequence from={0} durationInFrames={75}>
        <KineticWordBeat
          beats={[
            { text: "Voz", highlight: "local.", duration: 24 },
            { text: "Zero", highlight: "nuvem.", duration: 24 },
            { text: "", highlight: "CORTANA", duration: 27 },
          ]}
          accentColor={theme.colors.primary}
          logoPath={theme.logoPath}
          systemName={theme.systemName}
        />
      </Sequence>

      {/* 2. 75..225 — Zoom macro no orbe 3D volumétrico Three.js */}
      <Sequence from={75} durationInFrames={150}>
        <MacroScreenInspect
          screenPath="screens/cortana/01-hud-orbe-3d.webp"
          label="Orbe 3D Three.js"
          accentColor={theme.colors.primary}
          durationInFrames={150}
          focusX={50}
          focusY={48}
          zoomFrom={0.95}
          zoomTo={1.42}
          rotateYFrom={-8}
          rotateYTo={-1}
          clickAtFrame={64}
          cursorStartX={1260}
          cursorStartY={740}
          cursorEndX={960}
          cursorEndY={518}
        />
      </Sequence>

      {/* 3. 225..305 — Pulso de progresso local TTS */}
      <Sequence from={225} durationInFrames={80}>
        <ProgressPulseBeat
          label="Piper TTS local · 88ms"
          doneLabel="100% Offline"
          accentColor={theme.colors.primary}
          durationInFrames={80}
        />
      </Sequence>

      {/* 4. 305..455 — Zoom macro no @cortana/ui-kit e segredos write-only */}
      <Sequence from={305} durationInFrames={150}>
        <MacroScreenInspect
          screenPath="screens/cortana/05-design-system-hud.webp"
          label="@cortana/ui-kit & Plugins"
          accentColor={theme.colors.primary}
          durationInFrames={150}
          focusX={50}
          focusY={45}
          zoomFrom={0.95}
          zoomTo={1.36}
          rotateYFrom={8}
          rotateYTo={-2}
          clickAtFrame={68}
          cursorStartX={1280}
          cursorStartY={780}
          cursorEndX={960}
          cursorEndY={490}
        />
      </Sequence>

      {/* 5. 455..540 — Visão ampla da HUD Desktop */}
      <Sequence from={455} durationInFrames={85}>
        <MacroScreenInspect
          screenPath="screens/cortana/01-hud-orbe-3d.webp"
          label="Electron Sandbox & Fastify"
          accentColor={theme.colors.primary}
          durationInFrames={85}
          focusX={50}
          focusY={22}
          zoomFrom={1.05}
          zoomTo={1.28}
          rotateYFrom={-6}
          rotateYTo={2}
          clickAtFrame={42}
          cursorStartX={1200}
          cursorStartY={600}
          cursorEndX={960}
          cursorEndY={260}
        />
      </Sequence>

      {/* 6. 540..660 — Fechamento minimalista Cortana + Zuse Labs */}
      <Sequence from={540} durationInFrames={120}>
        <MinimalBrandOutro
          theme={theme}
          verbs={["Ouça.", "Processe.", "Proteja."]}
        />
      </Sequence>
    </AbsoluteFill>
  )
}
