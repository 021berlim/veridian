import { projectTypes } from "@/data/site"
import type { AttributionSnapshot } from "@/lib/analytics/types"
import type { WhatsAppLeadPayload } from "./types"

const PROJECT_TYPE_OPTIONS = [...projectTypes]

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function normalizeWhatsAppLead(
  body: Record<string, unknown>,
): { valid: true; data: WhatsAppLeadPayload } | { valid: false; errors: string[] } {
  const errors: string[] = []

  const name = pickString(body, ["name", "nome", "Nome"])
  const email = pickString(body, ["email", "e-mail", "Email", "E-mail"])
  const company = pickString(body, ["company", "empresa", "Empresa"])
  const project = pickString(body, ["project", "projeto", "projectType", "Projeto"])
  const origem = pickString(body, ["origem", "Origem"]) ?? "WhatsApp"
  const remoteJid = pickString(body, ["remoteJid", "remote_jid"])
  const pushName = pickString(body, ["pushName", "push_name"])

  if (!name || name.length < 2) {
    errors.push("Nome inválido ou ausente (mínimo 2 caracteres).")
  }

  if (!email || !EMAIL_PATTERN.test(email)) {
    errors.push("E-mail inválido ou ausente.")
  }

  if (!company || company.length < 1) {
    errors.push("Empresa inválida ou ausente.")
  }

  if (!project) {
    errors.push("Projeto inválido ou ausente.")
  } else {
    const match = PROJECT_TYPE_OPTIONS.find(
      (type) => type.toLowerCase() === project.toLowerCase(),
    )
    if (!match && !/outro/i.test(project)) {
      errors.push(
        `Projeto deve ser uma das opções: ${PROJECT_TYPE_OPTIONS.join(", ")}.`,
      )
    }
  }

  if (errors.length > 0) {
    return { valid: false, errors }
  }

  const projectMatch =
    PROJECT_TYPE_OPTIONS.find((type) => type.toLowerCase() === project!.toLowerCase()) ??
    (/outro/i.test(project!) ? "Outro" : project!)

  const whatsapp = pickString(body, ["whatsapp", "phone", "telefone", "celular"])
  const currentScenario = pickString(body, ["currentScenario"])
  const companySize = pickString(body, ["companySize"])
  const timeline = pickString(body, ["timeline"])
  const engagementModel = pickString(body, ["engagementModel"])
  const budgetRange = pickString(body, ["budgetRange"])
  const projectSummary = pickString(body, ["projectSummary", "message"])
  const referenceUrl = pickString(body, ["referenceUrl"])
  const preferredChannel = pickString(body, ["preferredChannel"])
  const protocolId = pickString(body, ["protocolId"])
  const eventId = pickString(body, ["eventId", "event_id"])
  const marketingConsent = body.marketingConsent === true
  const attribution = normalizeAttribution(body.attribution)
  const servicePillars = Array.isArray(body.servicePillars)
    ? body.servicePillars.filter((item): item is string => typeof item === "string" && item.trim().length > 0)
    : undefined

  return {
    valid: true,
    data: {
      name: name!.trim(),
      email: email!.trim().toLowerCase(),
      company: company!.trim(),
      project: projectMatch,
      origem,
      ...(whatsapp ? { whatsapp } : {}),
      ...(servicePillars && servicePillars.length > 0 ? { servicePillars } : {}),
      ...(currentScenario ? { currentScenario } : {}),
      ...(companySize ? { companySize } : {}),
      ...(timeline ? { timeline } : {}),
      ...(engagementModel ? { engagementModel } : {}),
      ...(budgetRange ? { budgetRange } : {}),
      ...(projectSummary ? { projectSummary } : {}),
      ...(referenceUrl ? { referenceUrl } : {}),
      ...(preferredChannel ? { preferredChannel } : {}),
      ...(protocolId ? { protocolId } : {}),
      ...(remoteJid ? { remoteJid } : {}),
      ...(pushName ? { pushName } : {}),
      ...(attribution ? { attribution } : {}),
      ...(eventId ? { eventId } : {}),
      ...(marketingConsent ? { marketingConsent: true } : {}),
    },
  }
}

function normalizeAttribution(raw: unknown): AttributionSnapshot | undefined {
  if (!raw || typeof raw !== "object") return undefined
  const obj = raw as Record<string, unknown>

  const pick = (key: string): string | undefined => {
    const val = obj[key]
    if (typeof val !== "string") return undefined
    const trimmed = val.trim().slice(0, 160)
    return trimmed || undefined
  }

  const landing_page = pick("landing_page") || "/"
  const initial_referrer = pick("initial_referrer") || "direct"
  const captured_at = pick("captured_at") || new Date().toISOString()

  const utm_source = pick("utm_source")
  const utm_medium = pick("utm_medium")
  const utm_campaign = pick("utm_campaign")
  const utm_content = pick("utm_content")
  const utm_term = pick("utm_term")
  const gclid = pick("gclid")
  const fbclid = pick("fbclid")
  const entry_service = pick("entry_service")

  return {
    landing_page,
    initial_referrer,
    captured_at,
    ...(utm_source ? { utm_source } : {}),
    ...(utm_medium ? { utm_medium } : {}),
    ...(utm_campaign ? { utm_campaign } : {}),
    ...(utm_content ? { utm_content } : {}),
    ...(utm_term ? { utm_term } : {}),
    ...(gclid ? { gclid } : {}),
    ...(fbclid ? { fbclid } : {}),
    ...(entry_service ? { entry_service } : {}),
  }
}

function pickString(body: Record<string, unknown>, keys: string[]): string | undefined {
  for (const key of keys) {
    const value = body[key]
    if (typeof value === "string" && value.trim().length > 0) {
      return value.trim()
    }
  }
  return undefined
}

export function isLeadComplete(lead: Partial<WhatsAppLeadPayload>): boolean {
  return Boolean(lead.name && lead.email && lead.company && lead.project)
}