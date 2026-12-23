import { normalizeWhatsAppLead } from "@/lib/leads/validation"
import { isConfiguredWebhookUrl } from "@/lib/leads/webhook"
import { sendMetaConversionEvent } from "@/lib/analytics/meta-capi"
import type { LeadRecord } from "@/lib/leads/types"

export async function POST(request: Request) {
  try {
    // INSERT YOUR WEBHOOK SECRET HERE → process.env.TYPEBOT_WEBHOOK_SECRET
    const webhookSecret = process.env.TYPEBOT_WEBHOOK_SECRET
    if (webhookSecret) {
      const authHeader = request.headers.get("authorization")
      const bearer = authHeader?.startsWith("Bearer ")
        ? authHeader.slice(7)
        : null

      if (bearer !== webhookSecret) {
        return Response.json({ error: "Não autorizado." }, { status: 401 })
      }
    }

    const body = (await request.json()) as Record<string, unknown>
    const result = normalizeWhatsAppLead(body)

    if (!result.valid) {
      return Response.json(
        { error: "Payload inválido.", details: result.errors },
        { status: 422 },
      )
    }

    const { marketingConsent, ...lead } = result.data
    const isContactForm =
      body.source === "contact-form" ||
      (typeof lead.origem === "string" && /website|briefing|formulário/i.test(lead.origem))

    const record: LeadRecord = {
      ...lead,
      id: crypto.randomUUID(),
      source: isContactForm ? "contact-form" : "whatsapp",
      submittedAt: new Date().toISOString(),
    }

    // ─── PERSISTÊNCIA EM BANCO DE DADOS ───────────────────────────────────────
    // Descomente e adapte ao seu ORM (Prisma, Drizzle, etc.):
    //
    // import { db } from "@/lib/db"
    //
    // await db.lead.create({
    //   data: {
    //     id: record.id,
    //     name: record.name,
    //     email: record.email,
    //     company: record.company,
    //     project: record.project,
    //     source: record.source,
    //     origem: record.origem ?? "WhatsApp",
    //     attribution: record.attribution,
    //     remoteJid: record.remoteJid,
    //     pushName: record.pushName,
    //     submittedAt: new Date(record.submittedAt),
    //   },
    // })
    // ───────────────────────────────────────────────────────────────────────────

    // INSERT YOUR CRM WEBHOOK URL HERE → process.env.LEAD_CRM_WEBHOOK_URL
    const crmWebhookUrl = process.env.LEAD_CRM_WEBHOOK_URL

    if (isConfiguredWebhookUrl(crmWebhookUrl)) {
      const crmResponse = await fetch(crmWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      })

      if (!crmResponse.ok) {
        console.error("[/api/leads] CRM webhook falhou:", await crmResponse.text())
        return Response.json(
          { error: "Falha ao encaminhar lead ao CRM." },
          { status: 502 },
        )
      }
    } else {
      console.log("[/api/leads] Lead recebido:", {
        id: record.id,
        source: record.source,
        project: record.project,
        origem: record.origem,
        attribution: record.attribution,
        submittedAt: record.submittedAt,
      })
    }

    // Meta Conversions API (server-side) com deduplicação via event_id.
    // Só dispara com consentimento explícito de marketing e com dados pessoais em hash SHA-256.
    if (marketingConsent === true) {
      const eventId = record.eventId || record.id
      const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://www.zuselabs.com.br"
      await sendMetaConversionEvent({
        eventName: "Lead",
        eventId,
        eventSourceUrl: `${origin}/contato`,
        marketingConsent: true,
        request,
        userData: {
          email: record.email,
          phone: record.whatsapp,
        },
        customData: {
          content_name: record.project,
          content_category: record.attribution?.entry_service || "diagnostico_tecnico",
        },
      })
    }

    return Response.json({
      success: true,
      leadId: record.id,
      eventId: record.eventId || record.id,
      message: "Lead registrado com sucesso.",
    })
  } catch (error) {
    console.error("[/api/leads] Erro:", error)
    return Response.json(
      { error: "Erro interno ao processar lead." },
      { status: 500 },
    )
  }
}