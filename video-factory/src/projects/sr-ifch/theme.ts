import type { ProjectTheme } from "../../components/types"

export const theme: ProjectTheme = {
  slug: "sr-ifch",
  systemName: "SR-IFCH · UERJ",
  clientName: "IFCH — UERJ",
  segment: "Gestão Institucional de Espaços",
  domainTag: "reservas.ifch.uerj.br",
  mode: "light",
  monogram: "SR",
  colors: {
    bg: "#F8FAFC",
    bgElevated: "#F1F5F9",
    surface: "#FFFFFF",
    surfaceGlass: "rgba(255, 255, 255, 0.88)",
    border: "rgba(15, 23, 42, 0.12)",
    primary: "#0F172A",
    primaryGlow: "rgba(37, 99, 235, 0.22)",
    secondary: "#2563EB",
    accent: "#2563EB",
    text: "#0F172A",
    textMuted: "#475569",
    textOnPrimary: "#FFFFFF",
    success: "#15803D",
    warning: "#B45309",
  },
  fonts: {
    heading: "Inter, system-ui, -apple-system, sans-serif",
    body: "Inter, system-ui, -apple-system, sans-serif",
    mono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  },
}
