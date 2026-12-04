import type { ProjectTheme } from "../../components/types"

export const theme: ProjectTheme = {
  slug: "erp-multiusuario",
  systemName: "Zuse Labs ERP",
  clientName: "Operação Corporativa B2B",
  segment: "ERP Desktop · Gestão Financeira e Fiscal",
  domainTag: "zuse-erp://desktop",
  mode: "dark",
  monogram: "ZL",
  logoPath: "logos/erp-multiusuario.png",
  colors: {
    bg: "#0B0B0D",
    bgElevated: "#16171C",
    surface: "#121316",
    surfaceGlass: "rgba(24, 26, 32, 0.78)",
    border: "rgba(255, 255, 255, 0.11)",
    primary: "#C72C3B",
    primaryGlow: "rgba(199, 44, 59, 0.34)",
    secondary: "#10B981",
    accent: "#F43F5E",
    text: "#FFFFFF",
    textMuted: "#9BA1AE",
    textOnPrimary: "#FFFFFF",
    success: "#10B981",
    warning: "#F59E0B",
  },
  fonts: {
    heading: "'Space Grotesk', 'Inter', system-ui, -apple-system, sans-serif",
    body: "'Inter', system-ui, -apple-system, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
  },
}
