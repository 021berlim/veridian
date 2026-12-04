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

export const COMPOSITION_ID = "SrIfchUerj"
export const DURATION_IN_FRAMES = 600

const theme: ProjectTheme = {
  slug: "sr-ifch",
  systemName: "SR-IFCH · UERJ",
  clientName: "IFCH — UERJ",
  segment: "Sistema Institucional de Reservas",
  domainTag: "sr-ifch",
  mode: "light",
  monogram: "SR",
  logoPath: "logos/sr-ifch.png",
  colors: {
    bg: "#0B0B0D",
    bgElevated: "#121316",
    surface: "#FFFFFF",
    surfaceGlass: "rgba(255, 255, 255, 0.9)",
    border: "#2B2D31",
    primary: "#3B82F6",
    primaryGlow: "rgba(59, 130, 246, 0.34)",
    secondary: "#1D4ED8",
    accent: "#3B82F6",
    text: "#FFFFFF",
    textMuted: "#A1A7B4",
    textOnPrimary: "#FFFFFF",
    success: "#22C55E",
    warning: "#F59E0B",
  },
  fonts: {
    heading: "Inter, system-ui, sans-serif",
    body: "Inter, system-ui, sans-serif",
    mono: "ui-monospace, SFMono-Regular, Menlo, monospace",
  },
}

const PORTAL_SCREEN = "screens/sr-ifch/01-acesso-portal.webp"

export const ProjectVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: ZUSE_BRAND.bg }}>
      {/* 1. 0..75 — Abertura cinética minimalista */}
      <Sequence from={0} durationInFrames={75}>
        <KineticWordBeat
          beats={[
            { text: "Auditórios.", duration: 22 },
            { text: "Sem", highlight: "conflitos.", duration: 24 },
            { text: "SR-IFCH ·", highlight: "UERJ", duration: 29 },
          ]}
          accentColor={theme.colors.primary}
          logoPath={theme.logoPath}
          systemName={theme.systemName}
        />
      </Sequence>

      {/* 2. 75..225 — Zoom suave no portal institucional + clique em Entrar */}
      <Sequence from={75} durationInFrames={150}>
        <MacroScreenInspect
          screenPath={PORTAL_SCREEN}
          label="Acesso institucional seguro"
          accentColor={theme.colors.primary}
          durationInFrames={150}
          focusX={50}
          focusY={64}
          zoomFrom={0.96}
          zoomTo={1.34}
          rotateYFrom={-8}
          rotateYTo={-1}
          clickAtFrame={68}
          cursorStartX={1240}
          cursorStartY={820}
          cursorEndX={960}
          cursorEndY={700}
        />
      </Sequence>

      {/* 3. 225..315 — Validação de disponibilidade e confirmação */}
      <Sequence from={225} durationInFrames={90}>
        <ProgressPulseBeat
          label="Validando disponibilidade"
          doneLabel="Horário confirmado"
          accentColor={theme.colors.primary}
          durationInFrames={90}
        />
      </Sequence>

      {/* 4. 315..480 — Foco elegante na identidade institucional */}
      <Sequence from={315} durationInFrames={165}>
        <MacroScreenInspect
          screenPath={PORTAL_SCREEN}
          label="Calendário, Grupos & Auditoria"
          accentColor={theme.colors.primary}
          durationInFrames={165}
          focusX={50}
          focusY={48}
          zoomFrom={1.08}
          zoomTo={1.42}
          rotateYFrom={8}
          rotateYTo={-2}
          clickAtFrame={85}
          cursorStartX={660}
          cursorStartY={740}
          cursorEndX={960}
          cursorEndY={490}
        />
      </Sequence>

      {/* 5. 480..600 — Encerramento minimalista + logo SR-IFCH + Zuse Labs */}
      <Sequence from={480} durationInFrames={120}>
        <MinimalBrandOutro
          theme={theme}
          verbs={["Reserve.", "Organize.", "Audite."]}
        />
      </Sequence>
    </AbsoluteFill>
  )
}
