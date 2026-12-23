import crypto from "node:crypto"

export type MetaCapiEventName = "Lead" | "Contact" | "ViewContent"

export interface SendMetaCapiParams {
  eventName: MetaCapiEventName
  eventId: string
  eventSourceUrl: string
  marketingConsent: boolean
  request?: Request
  userData?: {
    email?: string
    phone?: string
  }
  customData?: Record<string, string | number>
}

export interface MetaCapiResult {
  sent: boolean
  reason?: string
  status?: number
}

const META_GRAPH_API_VERSION = "v21.0"

function sha256(value: string): string {
  return crypto.createHash("sha256").update(value).digest("hex")
}

function hashEmail(email?: string): string | undefined {
  if (!email) return undefined
  const normalized = email.trim().toLowerCase()
  if (!normalized || !normalized.includes("@")) return undefined
  return sha256(normalized)
}

function hashPhone(phone?: string): string | undefined {
  if (!phone) return undefined
  let digits = phone.replace(/\D/g, "")
  if (digits.length < 10) return undefined
  if (digits.length === 10 || digits.length === 11) {
    digits = `55${digits}`
  }
  return sha256(digits)
}

function parseCookieHeader(cookieHeader: string | null): Record<string, string> {
  if (!cookieHeader) return {}
  const out: Record<string, string> = {}
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=")
    if (idx === -1) continue
    const key = part.slice(0, idx).trim()
    const val = part.slice(idx + 1).trim()
    if (key) out[key] = val
  }
  return out
}

function hasMarketingConsentCookie(cookies: Record<string, string>): boolean | null {
  const raw = cookies.zuse_consent_v1
  if (!raw) return null
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as { m?: number }
    if (typeof parsed.m === "number") return parsed.m === 1
  } catch {
    // Cookie inválido
  }
  return null
}

function extractClientIp(request?: Request): string | undefined {
  if (!request) return undefined
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim()
    if (first) return first
  }
  const realIp = request.headers.get("x-real-ip")?.trim()
  return realIp || undefined
}

/**
 * Envia evento para a Meta Conversions API (server-side) com deduplicação via `event_id`.
 *
 * Regras de conformidade LGPD:
 * - Nunca dispara sem consentimento de marketing explícito.
 * - E-mail e telefone só são enviados com hash SHA-256 irreversível após normalização.
 * - IDs e tokens vêm exclusivamente de variáveis de ambiente.
 */
export async function sendMetaConversionEvent(
  params: SendMetaCapiParams,
): Promise<MetaCapiResult> {
  if (!params.marketingConsent) {
    return { sent: false, reason: "marketing_consent_denied" }
  }

  const cookies = parseCookieHeader(params.request?.headers.get("cookie") ?? null)
  const cookieConsent = hasMarketingConsentCookie(cookies)
  if (cookieConsent === false) {
    return { sent: false, reason: "marketing_consent_cookie_denied" }
  }

  const pixelId = process.env.META_PIXEL_ID?.trim()
  const accessToken = process.env.META_CONVERSIONS_API_TOKEN?.trim()

  if (!pixelId || !accessToken) {
    return { sent: false, reason: "meta_capi_not_configured" }
  }

  const userDataPayload: Record<string, unknown> = {}
  const clientIp = extractClientIp(params.request)
  const userAgent = params.request?.headers.get("user-agent")?.trim()

  if (clientIp) userDataPayload.client_ip_address = clientIp
  if (userAgent) userDataPayload.client_user_agent = userAgent
  if (cookies._fbp) userDataPayload.fbp = cookies._fbp
  if (cookies._fbc) userDataPayload.fbc = cookies._fbc

  const hashedEmail = hashEmail(params.userData?.email)
  const hashedPhone = hashPhone(params.userData?.phone)
  if (hashedEmail) userDataPayload.em = [hashedEmail]
  if (hashedPhone) userDataPayload.ph = [hashedPhone]

  const payload: Record<string, unknown> = {
    data: [
      {
        event_name: params.eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: params.eventId,
        event_source_url: params.eventSourceUrl,
        action_source: "website",
        user_data: userDataPayload,
        ...(params.customData ? { custom_data: params.customData } : {}),
      },
    ],
  }

  const testEventCode = process.env.META_TEST_EVENT_CODE?.trim()
  if (testEventCode) {
    payload.test_event_code = testEventCode
  }

  try {
    const endpoint = `https://graph.facebook.com/${META_GRAPH_API_VERSION}/${encodeURIComponent(
      pixelId,
    )}/events?access_token=${encodeURIComponent(accessToken)}`

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      const errorText = await response.text().catch(() => "")
      console.error("[Meta CAPI] Falha ao enviar evento:", response.status, errorText)
      return { sent: false, reason: "meta_api_error", status: response.status }
    }

    return { sent: true, status: response.status }
  } catch (error) {
    console.error("[Meta CAPI] Erro de rede:", error)
    return { sent: false, reason: "network_error" }
  }
}
