import type { ConsentPreferences, GtagConsentParams } from "./types"

export const CONSENT_STORAGE_KEY = "zuse_consent_v1"
export const CONSENT_COOKIE_NAME = "zuse_consent_v1"
export const CONSENT_POLICY_VERSION = "2026-12-23"
export const CONSENT_CHANGE_EVENT = "zuse-consent-changed"
export const OPEN_COOKIE_SETTINGS_EVENT = "zuse-open-cookie-settings"

const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 180 // 180 dias

export function toGtagConsentParams(prefs: Pick<ConsentPreferences, "analytics" | "marketing">): GtagConsentParams {
  return {
    ad_storage: prefs.marketing ? "granted" : "denied",
    ad_user_data: prefs.marketing ? "granted" : "denied",
    ad_personalization: prefs.marketing ? "granted" : "denied",
    analytics_storage: prefs.analytics ? "granted" : "denied",
    functionality_storage: "granted",
    security_storage: "granted",
  }
}

export function getStoredConsent(): ConsentPreferences | null {
  if (typeof window === "undefined") return null

  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>

    if (
      typeof parsed.analytics !== "boolean" ||
      typeof parsed.marketing !== "boolean"
    ) {
      return null
    }

    return {
      necessary: true,
      analytics: parsed.analytics,
      marketing: parsed.marketing,
      version: typeof parsed.version === "string" ? parsed.version : CONSENT_POLICY_VERSION,
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString(),
    }
  } catch {
    return null
  }
}

export function hasAnalyticsConsent(): boolean {
  return getStoredConsent()?.analytics === true
}

export function hasMarketingConsent(): boolean {
  return getStoredConsent()?.marketing === true
}

function writeConsentCookie(prefs: ConsentPreferences): void {
  if (typeof document === "undefined") return

  const value = encodeURIComponent(
    JSON.stringify({
      a: prefs.analytics ? 1 : 0,
      m: prefs.marketing ? 1 : 0,
      v: prefs.version,
    }),
  )
  const secure = window.location.protocol === "https:" ? "; Secure" : ""
  document.cookie = `${CONSENT_COOKIE_NAME}=${value}; Path=/; Max-Age=${COOKIE_MAX_AGE_SECONDS}; SameSite=Lax${secure}`
}

function ensureGtag(): void {
  if (typeof window === "undefined") return
  window.dataLayer = window.dataLayer || []
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments)
    }
  }
}

export function applyGtagConsentUpdate(prefs: Pick<ConsentPreferences, "analytics" | "marketing">): void {
  if (typeof window === "undefined") return
  ensureGtag()
  const params = toGtagConsentParams(prefs)
  window.gtag?.("consent", "update", params)
  window.dataLayer?.push({
    event: "consent_updated",
    page_path: window.location.pathname,
    analytics_consent: params.analytics_storage,
    marketing_consent: params.ad_storage,
  })
}

export function saveConsentPreferences(input: {
  analytics: boolean
  marketing: boolean
}): ConsentPreferences {
  const prefs: ConsentPreferences = {
    necessary: true,
    analytics: input.analytics,
    marketing: input.marketing,
    version: CONSENT_POLICY_VERSION,
    updatedAt: new Date().toISOString(),
  }

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(prefs))
    } catch {
      // Ignora erro de quota ou modo privado restrito
    }
    writeConsentCookie(prefs)
    applyGtagConsentUpdate(prefs)
    window.dispatchEvent(
      new CustomEvent<ConsentPreferences>(CONSENT_CHANGE_EVENT, { detail: prefs }),
    )
  }

  return prefs
}

export function openCookieSettings(): void {
  if (typeof window === "undefined") return
  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT))
}
