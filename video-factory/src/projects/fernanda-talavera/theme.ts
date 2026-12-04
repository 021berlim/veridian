import type { ProjectTheme } from "../../components/types"

export const theme: ProjectTheme = {
  slug: "fernanda-talavera",
  systemName: "Fernanda Talavera",
  clientName: "Fernanda Talavera Corretora",
  segment: "Alto Padrão Imobiliário",
  domainTag: "fernandatalavera.com.br",
  mode: "dark",
  monogram: "FT",
  logoPath: "logos/fernanda-talavera.png",
  colors: {
    bg: "#0E0E10",
    bgElevated: "#16161A",
    surface: "#1B1B20",
    surfaceGlass: "rgba(255, 255, 255, 0.06)",
    border: "rgba(201, 168, 106, 0.22)",
    primary: "#C9A86A",
    primaryGlow: "rgba(201, 168, 106, 0.28)",
    secondary: "#8C6D34",
    accent: "#E5CFA0",
    text: "#F5F5F5",
    textMuted: "#A8A6A1",
    textOnPrimary: "#0E0E10",
    success: "#34D399",
    warning: "#F59E0B",
  },
  fonts: {
    heading: "Inter, system-ui, -apple-system, sans-serif",
    body: "Inter, system-ui, -apple-system, sans-serif",
    mono: "ui-monospace, SFMono-Regular, Menlo, monospace",
  },
}

/**
 * Tokens editoriais auxiliares para superfícies claras de alto padrão
 * (contraste validado >= 4.5:1 WCAG AA).
 */
export const editorialSurface = {
  paper: "#FAF8F4",
  card: "#FFFFFF",
  ink: "#141416",
  inkMuted: "#57534E",
  goldInk: "#7D5E24",
  borderLight: "#E7E2D8",
} as const
