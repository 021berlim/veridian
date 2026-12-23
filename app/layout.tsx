import type React from "react"
import type { Viewport } from "next"
import { Space_Grotesk } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SmoothScroll } from "@/components/layout/smooth-scroll"
import { Intro } from "@/components/ui/intro"
import { WhatsAppButton } from "@/components/ui/whatsapp-button"
import { WebsiteCmsProvider } from "@/components/providers/cms-provider"
import { GoogleTagManager } from "@/components/analytics/google-tag-manager"
import { CookieConsentBanner } from "@/components/analytics/cookie-consent-banner"
import { getWebsiteCmsConfig } from "@/lib/cms"
import { getPageMetadata } from "@/lib/seo"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
})

export const metadata = getPageMetadata("home")

export const viewport: Viewport = {
  themeColor: "#2b2d31",
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const cmsConfig = await getWebsiteCmsConfig()

  return (
    <html lang="pt-BR" className="dark select-none">
      <body className={`${spaceGrotesk.variable} font-sans antialiased bg-[#0b0b0d] text-white select-none`}>
        <GoogleTagManager />
        <WebsiteCmsProvider initialConfig={cmsConfig}>
          <Intro />
          <SmoothScroll>
            {children}
            <WhatsAppButton />
            <CookieConsentBanner />
            <Analytics />
          </SmoothScroll>
        </WebsiteCmsProvider>
      </body>
    </html>
  )
}
