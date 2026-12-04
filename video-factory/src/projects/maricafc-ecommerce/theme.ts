import type { ProjectTheme } from "../../components/types"

/**
 * Paleta oficial do Maricá Futebol Clube
 * - Azul-marinho: #0A1E46 (fundo principal)
 * - Grená:        #9E1B32 (cor institucional / CTAs com texto branco: contraste 7.3:1 AAA)
 * - Dourado:      #D5B576 (acento nobre / destaques sobre azul-marinho: contraste 8.3:1 AAA)
 * - Azul Real:    #003882 (detalhes esportivos)
 */
export const MARICA_BRAND = {
  navy: "#0A1E46",
  navyDeep: "#06132E",
  navyElevated: "#0F295C",
  garnet: "#9E1B32",
  garnetBright: "#C42340",
  garnetGlow: "rgba(158, 27, 50, 0.45)",
  gold: "#D5B576",
  goldLight: "#E8D09E",
  goldGlow: "rgba(213, 181, 118, 0.32)",
  royalBlue: "#003882",
  white: "#FFFFFF",
  slateLight: "#CBD5E1",
} as const

export const theme: ProjectTheme = {
  slug: "maricafc-ecommerce",
  systemName: "Maricá FC Store",
  clientName: "Maricá Futebol Clube",
  segment: "E-commerce Esportivo Oficial",
  domainTag: "loja.maricafc.com.br",
  mode: "dark",
  monogram: "MFC",
  logoPath: "logos/maricafc-ecommerce.png",
  colors: {
    bg: "#0A1E46",
    bgElevated: "#0F295C",
    surface: "#0D234F",
    surfaceGlass: "rgba(15, 41, 92, 0.72)",
    border: "rgba(213, 181, 118, 0.24)",
    primary: "#D5B576",
    primaryGlow: "rgba(158, 27, 50, 0.48)",
    secondary: "#9E1B32",
    accent: "#003882",
    text: "#FFFFFF",
    textMuted: "#CBD5E1",
    textOnPrimary: "#0A1E46",
    success: "#22C55E",
    warning: "#F59E0B",
  },
  fonts: {
    heading: "Inter, 'Helvetica Neue', Arial, sans-serif",
    body: "Inter, 'Helvetica Neue', Arial, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
  },
}
