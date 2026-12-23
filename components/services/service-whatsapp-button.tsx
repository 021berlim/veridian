"use client"

import { FaWhatsapp } from "react-icons/fa6"
import { buildWhatsAppHref, openWhatsApp } from "@/lib/whatsapp"
import { trackWhatsAppClick } from "@/lib/analytics/events"

export function ServiceWhatsAppButton({
  serviceTitle,
  position = "service_hero",
}: {
  serviceTitle: string
  position?: string
}) {
  const handleClick = () => {
    trackWhatsAppClick({
      buttonPosition: position,
      relatedService: serviceTitle,
    })
    const message = `Olá, time da Zuse Labs! Vim pela página de ${serviceTitle} e gostaria de conversar sobre um projeto.`
    openWhatsApp(buildWhatsAppHref(message), true)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#2b2d31] px-7 py-4 text-sm font-medium text-[#d4d7dd] transition-colors hover:border-[#c72c3b] hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c72c3b]"
    >
      <FaWhatsapp className="h-4 w-4 text-[#c72c3b]" />
      Falar direto no WhatsApp
    </button>
  )
}
