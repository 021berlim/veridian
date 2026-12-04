import type { ProjectTheme } from "../../components/types"

/**
 * Identidade visual institucional do e-PPGFIL · UERJ.
 * Modo claro com papel quente (#F9F8F6), bordô institucional (#7A1C32)
 * e contraste validado WCAG AA/AAA em todos os pares texto/superfície.
 */
export const theme: ProjectTheme = {
  slug: "e-ppgfil",
  systemName: "e-PPGFIL · UERJ",
  clientName: "PPGFIL — Pós-Graduação em Filosofia (UERJ)",
  segment: "GovTech / EdTech",
  domainTag: "eppgfil.uerj.br",
  mode: "light",
  monogram: "eP",
  logoPath: "logos/e-ppgfil.png",
  colors: {
    bg: "#F9F8F6",
    bgElevated: "#F1EEE9",
    surface: "#FFFFFF",
    surfaceGlass: "rgba(255, 255, 255, 0.88)",
    border: "rgba(23, 23, 23, 0.10)",
    primary: "#7A1C32",
    primaryGlow: "rgba(122, 28, 50, 0.22)",
    secondary: "#1E293B",
    accent: "#9F2B47",
    text: "#171717",
    textMuted: "#475569",
    textOnPrimary: "#FFFFFF",
    success: "#15803D",
    warning: "#B45309",
  },
  fonts: {
    heading: "Nunito, Inter, system-ui, sans-serif",
    body: "Nunito, Inter, system-ui, sans-serif",
    mono: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace",
  },
}
