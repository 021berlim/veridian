import { sendMetaConversionEvent, type MetaCapiEventName } from "@/lib/analytics/meta-capi"

const ALLOWED_CLIENT_EVENTS = new Set<MetaCapiEventName>(["Contact", "ViewContent"])

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>
    const eventName = typeof body.eventName === "string" ? body.eventName : ""
    const eventId = typeof body.eventId === "string" ? body.eventId.trim() : ""
    const sourceUrl = typeof body.sourceUrl === "string" ? body.sourceUrl.trim() : ""
    const marketingConsent = body.marketingConsent === true

    if (!ALLOWED_CLIENT_EVENTS.has(eventName as MetaCapiEventName) || !eventId) {
      return Response.json({ ok: false, error: "Payload inválido." }, { status: 400 })
    }

    if (!marketingConsent) {
      return Response.json({ ok: true, sent: false, reason: "marketing_consent_denied" })
    }

    const customData: Record<string, string | number> = {}
    if (body.customData && typeof body.customData === "object") {
      for (const [key, value] of Object.entries(body.customData as Record<string, unknown>)) {
        if (typeof value === "string" || typeof value === "number") {
          customData[key] = typeof value === "string" ? value.slice(0, 120) : value
        }
      }
    }

    const safeSourceUrl = sourceUrl.startsWith("http")
      ? sourceUrl.split("?")[0]
      : "https://www.zuselabs.com.br/"

    const result = await sendMetaConversionEvent({
      eventName: eventName as MetaCapiEventName,
      eventId,
      eventSourceUrl: safeSourceUrl,
      marketingConsent: true,
      request,
      ...(Object.keys(customData).length > 0 ? { customData } : {}),
    })

    return Response.json({ ok: true, ...result })
  } catch {
    return Response.json({ ok: false, error: "Erro ao processar evento." }, { status: 400 })
  }
}
