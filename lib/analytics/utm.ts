import type { AttributionSnapshot } from "./types"

const ATTRIBUTION_STORAGE_KEY = "zuse_attribution_v1"
const ATTRIBUTION_TTL_MS = 1000 * 60 * 60 * 24 * 30 // 30 dias

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "fbclid",
] as const

interface StoredAttribution {
  data: AttributionSnapshot
  expiresAt: number
}

function sanitizeParam(value: string | null): string | undefined {
  if (!value) return undefined
  const trimmed = value.trim().slice(0, 120)
  if (!trimmed) return undefined
  // Bloqueia possíveis e-mails ou dados pessoais acidentais na URL
  if (trimmed.includes("@")) return undefined
  return trimmed
}

function normalizeUtm(value: string | null): string | undefined {
  const clean = sanitizeParam(value)
  if (!clean) return undefined
  return clean.toLowerCase()
}

function extractServiceFromPath(pathname: string): string | undefined {
  if (!pathname.startsWith("/servicos/")) return undefined
  const slug = pathname.slice("/servicos/".length).replace(/\/+$/, "")
  return slug || undefined
}

function readStoredAttribution(): AttributionSnapshot | null {
  if (typeof window === "undefined") return null

  const readFrom = (storage: Storage): AttributionSnapshot | null => {
    try {
      const raw = storage.getItem(ATTRIBUTION_STORAGE_KEY)
      if (!raw) return null
      const parsed = JSON.parse(raw) as StoredAttribution
      if (!parsed?.data || typeof parsed.expiresAt !== "number") return null
      if (Date.now() > parsed.expiresAt) {
        storage.removeItem(ATTRIBUTION_STORAGE_KEY)
        return null
      }
      return parsed.data
    } catch {
      return null
    }
  }

  return readFrom(window.sessionStorage) ?? readFrom(window.localStorage)
}

function writeStoredAttribution(snapshot: AttributionSnapshot): void {
  if (typeof window === "undefined") return
  const payload: StoredAttribution = {
    data: snapshot,
    expiresAt: Date.now() + ATTRIBUTION_TTL_MS,
  }
  const serialized = JSON.stringify(payload)

  try {
    window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, serialized)
  } catch {
    // Ignora indisponibilidade de sessionStorage
  }

  try {
    window.localStorage.setItem(ATTRIBUTION_STORAGE_KEY, serialized)
  } catch {
    // Ignora indisponibilidade de localStorage
  }
}

/**
 * Captura parâmetros de campanha (UTM, gclid, fbclid), página de entrada,
 * referenciador inicial e serviço visitado, preservando-os durante toda a navegação
 * até o envio do formulário de contato/diagnóstico.
 */
export function captureAttribution(): AttributionSnapshot | null {
  if (typeof window === "undefined") return null

  const existing = readStoredAttribution()
  const params = new URLSearchParams(window.location.search)
  const pathname = window.location.pathname || "/"

  const utm_source = normalizeUtm(params.get("utm_source"))
  const utm_medium = normalizeUtm(params.get("utm_medium"))
  const utm_campaign = normalizeUtm(params.get("utm_campaign"))
  const utm_content = normalizeUtm(params.get("utm_content"))
  const utm_term = normalizeUtm(params.get("utm_term"))
  const gclid = sanitizeParam(params.get("gclid"))
  const fbclid = sanitizeParam(params.get("fbclid"))

  const hasIncomingCampaign = Boolean(
    utm_source || utm_medium || utm_campaign || utm_content || utm_term || gclid || fbclid,
  )

  const currentService = extractServiceFromPath(pathname)

  let initialReferrer = existing?.initial_referrer ?? ""
  if (!initialReferrer && typeof document !== "undefined" && document.referrer) {
    try {
      const refUrl = new URL(document.referrer)
      if (refUrl.hostname !== window.location.hostname) {
        // Guarda apenas origem + pathname do referenciador, sem query string (evita PII)
        initialReferrer = `${refUrl.origin}${refUrl.pathname}`.slice(0, 200)
      }
    } catch {
      // Referrer inválido
    }
  }

  const next: AttributionSnapshot = {
    landing_page: existing?.landing_page || pathname,
    initial_referrer: initialReferrer || "direct",
    captured_at: existing?.captured_at || new Date().toISOString(),
    ...(existing?.utm_source ? { utm_source: existing.utm_source } : {}),
    ...(existing?.utm_medium ? { utm_medium: existing.utm_medium } : {}),
    ...(existing?.utm_campaign ? { utm_campaign: existing.utm_campaign } : {}),
    ...(existing?.utm_content ? { utm_content: existing.utm_content } : {}),
    ...(existing?.utm_term ? { utm_term: existing.utm_term } : {}),
    ...(existing?.gclid ? { gclid: existing.gclid } : {}),
    ...(existing?.fbclid ? { fbclid: existing.fbclid } : {}),
    ...(currentService
      ? { entry_service: currentService }
      : existing?.entry_service
        ? { entry_service: existing.entry_service }
        : {}),
  }

  // Last-touch não direto sobrescreve parâmetros de campanha anteriores
  if (hasIncomingCampaign) {
    for (const key of UTM_KEYS) {
      delete next[key]
    }
    if (utm_source) next.utm_source = utm_source
    if (utm_medium) next.utm_medium = utm_medium
    if (utm_campaign) next.utm_campaign = utm_campaign
    if (utm_content) next.utm_content = utm_content
    if (utm_term) next.utm_term = utm_term
    if (gclid) next.gclid = gclid
    if (fbclid) next.fbclid = fbclid
    next.captured_at = new Date().toISOString()
  }

  writeStoredAttribution(next)
  return next
}

export function getAttributionSnapshot(): AttributionSnapshot | null {
  if (typeof window === "undefined") return null
  return readStoredAttribution() ?? captureAttribution()
}
