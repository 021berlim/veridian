import type { ProjectTheme } from "../../components/types"

export const theme: ProjectTheme = {
  slug: "backstage-site",
  systemName: "Backstage",
  clientName: "Backstage",
  segment: "Gerenciamento de Players FiveM via Discord",
  domainTag: "backstage.gg",
  mode: "dark",
  monogram: "BS",
  logoPath: "logos/backstage-site.png",
  colors: {
    bg: "#090504",
    bgElevated: "#110B09",
    surface: "#16100D",
    surfaceGlass: "rgba(22, 16, 13, 0.84)",
    border: "rgba(251, 96, 24, 0.24)",
    primary: "#FB6018",
    primaryGlow: "rgba(251, 96, 24, 0.34)",
    secondary: "#DD4C07",
    accent: "#FF8A4C",
    text: "#FFF7F2",
    textMuted: "#D9B5A2",
    textOnPrimary: "#090504",
    success: "#22C55E",
    warning: "#F59E0B",
  },
  fonts: {
    heading: "Inter, system-ui, -apple-system, sans-serif",
    body: "Inter, system-ui, -apple-system, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
  },
}
