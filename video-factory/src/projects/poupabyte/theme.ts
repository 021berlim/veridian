import type { ProjectTheme } from "../../components/types"

/**
 * Identidade visual do PoupaByte (Fintech — Inteligência Financeira Web & Android).
 * Contraste validado WCAG AA:
 * - #F5F7FB sobre #14161A (~16.6:1) e sobre #1E2128 (~14.5:1)
 * - #9CA3AF sobre #14161A (~7.1:1) e sobre #1E2128 (~6.2:1)
 * - #FFFFFF sobre #C72C3B (~5.4:1) e sobre #166534 (~7.1:1)
 */
export const theme: ProjectTheme = {
  slug: "poupabyte",
  systemName: "PoupaByte",
  clientName: "PoupaByte Finanças Inteligentes",
  segment: "Fintech · Web & Android",
  domainTag: "app.poupabyte.com.br",
  mode: "dark",
  monogram: "PB",
  logoPath: "logos/poupabyte.png",
  colors: {
    bg: "#14161A",
    bgElevated: "#181B21",
    surface: "#1E2128",
    surfaceGlass: "rgba(30, 33, 40, 0.82)",
    border: "rgba(245, 247, 251, 0.11)",
    primary: "#C72C3B",
    primaryGlow: "rgba(199, 44, 59, 0.34)",
    secondary: "#166534",
    accent: "#22C55E",
    text: "#F5F7FB",
    textMuted: "#9CA3AF",
    textOnPrimary: "#FFFFFF",
    success: "#22C55E",
    warning: "#F59E0B",
  },
  fonts: {
    heading: "Inter, system-ui, -apple-system, sans-serif",
    body: "Inter, system-ui, -apple-system, sans-serif",
    mono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  },
}
