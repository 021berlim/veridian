import { hasMarketingConsent } from "./consent"
import { getAttributionSnapshot } from "./utm"
import type { ZuseDataLayerEvent } from "./types"

function getCurrentPath(): string {
  if (typeof window === "undefined") return "/"
  return window.location.pathname || "/"
}

export function generateEventId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID()
  }
  return `evt_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`
}

export function pushToDataLayer(payload: ZuseDataLayerEvent): void {
  if (typeof window === "undefined") return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(payload)
}

function sendMetaCapiClientEvent(payload: {
  eventName: "Contact"
  eventId: string
  sourceUrl: string
  customData?: Record<string, string | number>
}): void {
  if (typeof window === "undefined") return
  if (!hasMarketingConsent()) return

  const body = JSON.stringify({
    ...payload,
    marketingConsent: true,
  })

  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" })
      navigator.sendBeacon("/api/analytics/meta-capi", blob)
      return
    }
    void fetch("/api/analytics/meta-capi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    })
  } catch {
    // Nunca interrompe a navegação do usuário
  }
}

export function trackVirtualPageView(path: string, title?: string): void {
  if (typeof window === "undefined") return
  // Usa origin + pathname (sem query string potencialmente sensível)
  const cleanLocation = `${window.location.origin}${path}`
  pushToDataLayer({
    event: "virtual_page_view",
    page_path: path,
    page_title: title || document.title || "Zuse Labs",
    page_location: cleanLocation,
  })
}

export function trackWhatsAppClick(params: {
  buttonPosition: string
  relatedService?: string
  sourcePage?: string
}): string {
  const eventId = generateEventId()
  const sourcePage = params.sourcePage || getCurrentPath()

  pushToDataLayer({
    event: "whatsapp_click",
    event_id: eventId,
    page_path: sourcePage,
    source_page: sourcePage,
    button_position: params.buttonPosition,
    ...(params.relatedService ? { related_service: params.relatedService } : {}),
  })

  if (typeof window !== "undefined") {
    sendMetaCapiClientEvent({
      eventName: "Contact",
      eventId,
      sourceUrl: `${window.location.origin}${sourcePage}`,
      customData: {
        content_name: params.relatedService || "WhatsApp Zuse Labs",
        content_category: params.buttonPosition,
      },
    })
  }

  return eventId
}

export function trackGenerateLead(params: {
  interestArea: string
  servicePillarsCount: number
  preferredChannel: string
  eventId?: string
}): string {
  const eventId = params.eventId || generateEventId()
  const attribution = getAttributionSnapshot()
  const pagePath = getCurrentPath()

  pushToDataLayer({
    event: "generate_lead",
    event_id: eventId,
    page_path: pagePath,
    interest_area: params.interestArea,
    service_pillars_count: params.servicePillarsCount,
    preferred_channel: params.preferredChannel,
    ...(attribution?.utm_source ? { utm_source: attribution.utm_source } : {}),
    ...(attribution?.utm_medium ? { utm_medium: attribution.utm_medium } : {}),
    ...(attribution?.utm_campaign ? { utm_campaign: attribution.utm_campaign } : {}),
  })

  return eventId
}

export function trackPhoneClick(buttonPosition: string): void {
  const sourcePage = getCurrentPath()
  pushToDataLayer({
    event: "phone_click",
    page_path: sourcePage,
    source_page: sourcePage,
    button_position: buttonPosition,
  })
}

export function trackEmailClick(buttonPosition: string): void {
  const sourcePage = getCurrentPath()
  pushToDataLayer({
    event: "email_click",
    page_path: sourcePage,
    source_page: sourcePage,
    button_position: buttonPosition,
  })
}

export function trackServiceView(params: {
  serviceSlug: string
  serviceName: string
  serviceCategory: string
}): void {
  pushToDataLayer({
    event: "service_view",
    page_path: getCurrentPath(),
    service_slug: params.serviceSlug,
    service_name: params.serviceName,
    service_category: params.serviceCategory,
  })
}

export function trackCtaClick(params: {
  ctaText: string
  destination: string
  buttonPosition: string
}): void {
  const sourcePage = getCurrentPath()
  pushToDataLayer({
    event: "cta_click",
    page_path: sourcePage,
    source_page: sourcePage,
    cta_text: params.ctaText,
    destination: params.destination,
    button_position: params.buttonPosition,
  })
}
