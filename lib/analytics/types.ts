/**
 * Camada de dados tipada da Zuse Labs (GTM / GA4 / Meta Pixel / Google Ads).
 *
 * Regras:
 * - Todos os nomes de eventos e parâmetros usam inglês técnico em snake_case.
 * - Nenhum dado pessoal (nome, e-mail, telefone, CPF/CNPJ) pode trafegar no dataLayer ou em URLs.
 * - O campo `event_id` (UUID v4) permite deduplicação entre Meta Pixel (navegador) e Meta Conversions API (servidor).
 */

export type ConsentGrantState = "granted" | "denied"

export interface ConsentPreferences {
  /** Sempre true: funcionamento básico e armazenamento da preferência de cookies. */
  necessary: true
  /** GA4 e medição de comportamento/navegação (analytics_storage). */
  analytics: boolean
  /** Meta Pixel, Meta CAPI e conversões de Google Ads (ad_storage, ad_user_data, ad_personalization). */
  marketing: boolean
  /** Versão da política de consentimento aceita/recusada. */
  version: string
  /** Timestamp ISO da decisão do usuário. */
  updatedAt: string
}

export interface GtagConsentParams {
  ad_storage: ConsentGrantState
  ad_user_data: ConsentGrantState
  ad_personalization: ConsentGrantState
  analytics_storage: ConsentGrantState
  functionality_storage: ConsentGrantState
  security_storage: ConsentGrantState
  wait_for_update?: number
}

export interface AttributionSnapshot {
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_content?: string
  utm_term?: string
  gclid?: string
  fbclid?: string
  landing_page: string
  initial_referrer: string
  entry_service?: string
  captured_at: string
}

export type AnalyticsEventName =
  | "virtual_page_view"
  | "consent_updated"
  | "whatsapp_click"
  | "generate_lead"
  | "phone_click"
  | "email_click"
  | "service_view"
  | "cta_click"

export interface BaseDataLayerEvent {
  event: AnalyticsEventName
  event_id?: string
  page_path: string
}

export interface VirtualPageViewEvent extends BaseDataLayerEvent {
  event: "virtual_page_view"
  page_title: string
  page_location: string
}

export interface ConsentUpdatedEvent extends BaseDataLayerEvent {
  event: "consent_updated"
  analytics_consent: ConsentGrantState
  marketing_consent: ConsentGrantState
}

export interface WhatsAppClickEvent extends BaseDataLayerEvent {
  event: "whatsapp_click"
  event_id: string
  source_page: string
  button_position: string
  related_service?: string
}

export interface GenerateLeadEvent extends BaseDataLayerEvent {
  event: "generate_lead"
  event_id: string
  interest_area: string
  service_pillars_count: number
  preferred_channel: string
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
}

export interface PhoneClickEvent extends BaseDataLayerEvent {
  event: "phone_click"
  source_page: string
  button_position: string
}

export interface EmailClickEvent extends BaseDataLayerEvent {
  event: "email_click"
  source_page: string
  button_position: string
}

export interface ServiceViewEvent extends BaseDataLayerEvent {
  event: "service_view"
  service_slug: string
  service_name: string
  service_category: string
}

export interface CtaClickEvent extends BaseDataLayerEvent {
  event: "cta_click"
  cta_text: string
  destination: string
  source_page: string
  button_position: string
}

export type ZuseDataLayerEvent =
  | VirtualPageViewEvent
  | ConsentUpdatedEvent
  | WhatsAppClickEvent
  | GenerateLeadEvent
  | PhoneClickEvent
  | EmailClickEvent
  | ServiceViewEvent
  | CtaClickEvent

export type GtagCommand =
  | ["consent", "default" | "update", GtagConsentParams]
  | ["set", string, boolean | string]
  | ["js", Date]

declare global {
  interface Window {
    dataLayer?: Array<ZuseDataLayerEvent | Record<string, unknown> | IArguments>
    gtag?: (...args: unknown[]) => void
  }
}
