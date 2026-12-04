import type { ProjectTheme } from "../../components"

export const theme: ProjectTheme = {
  slug: "cortana",
  systemName: "CORTANA",
  clientName: "Zuse Labs — Divisão de IA Local-First",
  segment: "Assistente Pessoal por IA Local & Privacidade",
  domainTag: "cortana.local",
  mode: "dark",
  monogram: "CT",
  colors: {
    bg: "#040B24",
    bgElevated: "#06133A",
    surface: "#071A4D",
    surfaceGlass: "rgba(7, 26, 77, 0.78)",
    border: "rgba(77, 227, 255, 0.24)",
    primary: "#1E6BFF",
    primaryGlow: "rgba(30, 107, 255, 0.44)",
    secondary: "#4DE3FF",
    accent: "#8A7BFF",
    text: "#EAF6FF",
    textMuted: "#8FB8FF",
    textOnPrimary: "#FFFFFF",
    success: "#3DFFB5",
    warning: "#FBBF24",
  },
  fonts: {
    heading: "Inter, system-ui, -apple-system, sans-serif",
    body: "Inter, system-ui, -apple-system, sans-serif",
    mono: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
  },
}
