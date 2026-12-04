import type { ProjectTheme } from "../../components/types"

export const theme: ProjectTheme = {
  slug: "chave-crm",
  systemName: "C.H.A.V.E.",
  clientName: "Operação Comercial Imobiliária",
  segment: "CRM Desktop & IA Imobiliária",
  domainTag: "desktop://chave-crm",
  mode: "dark",
  monogram: "CH",
  logoPath: "logos/chave-crm.png",
  colors: {
    bg: "#0B0F17",
    bgElevated: "#0F1522",
    surface: "#121826",
    surfaceGlass: "rgba(18, 24, 38, 0.80)",
    border: "rgba(148, 163, 184, 0.18)",
    primary: "#22C55E",
    primaryGlow: "rgba(34, 197, 94, 0.30)",
    secondary: "#38BDF8",
    accent: "#38BDF8",
    text: "#F8FAFC",
    textMuted: "#94A3B8",
    textOnPrimary: "#04150B",
    success: "#22C55E",
    warning: "#F59E0B",
  },
  fonts: {
    heading: "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    body: "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  },
}
