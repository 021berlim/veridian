export interface ProjectTheme {
  slug: string
  systemName: string
  clientName: string
  segment: string
  domainTag: string
  mode: "dark" | "light"
  monogram: string
  logoPath?: string | null
  colors: {
    bg: string
    bgElevated: string
    surface: string
    surfaceGlass: string
    border: string
    primary: string
    primaryGlow: string
    secondary: string
    accent: string
    text: string
    textMuted: string
    textOnPrimary: string
    success: string
    warning: string
  }
  fonts: {
    heading: string
    body: string
    mono: string
  }
}

export const ZUSE_BRAND = {
  bg: "#0B0B0D",
  surface: "#121316",
  border: "#2B2D31",
  crimson: "#C72C3B",
  crimsonGlow: "rgba(199, 44, 59, 0.32)",
  text: "#FFFFFF",
  muted: "#A1A7B4",
  logoNegativa: "logos/zuse-logo-negativa.png",
  logoPositiva: "logos/zuse-logo.png",
} as const

export const PREMIUM_SPRING = {
  damping: 20,
  stiffness: 140,
  mass: 0.9,
} as const

export const FAST_SPRING = {
  damping: 16,
  stiffness: 220,
  mass: 0.7,
} as const
