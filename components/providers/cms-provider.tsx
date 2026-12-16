"use client"

import * as React from "react"
import { getFallbackCmsPayload, type WebsiteCmsPayload } from "@/lib/cms"
import { configureWhatsAppRuntime } from "@/lib/whatsapp"

const WebsiteCmsContext = React.createContext<WebsiteCmsPayload>(getFallbackCmsPayload())

export function WebsiteCmsProvider({
  initialConfig,
  children,
}: {
  initialConfig: WebsiteCmsPayload
  children: React.ReactNode
}) {
  configureWhatsAppRuntime({
    number: initialConfig.contact.whatsappNumber,
    displayNumber: initialConfig.contact.whatsappDisplay,
    defaultMessage: initialConfig.contact.whatsappDefaultMessage,
  })

  React.useEffect(() => {
    configureWhatsAppRuntime({
      number: initialConfig.contact.whatsappNumber,
      displayNumber: initialConfig.contact.whatsappDisplay,
      defaultMessage: initialConfig.contact.whatsappDefaultMessage,
    })
  }, [initialConfig])

  return (
    <WebsiteCmsContext.Provider value={initialConfig}>
      {children}
    </WebsiteCmsContext.Provider>
  )
}

export function useWebsiteCms(): WebsiteCmsPayload {
  return React.useContext(WebsiteCmsContext)
}
