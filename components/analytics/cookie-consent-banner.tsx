"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { SlidersHorizontal, X } from "lucide-react"
import {
  getStoredConsent,
  OPEN_COOKIE_SETTINGS_EVENT,
  saveConsentPreferences,
} from "@/lib/analytics/consent"

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false)
  const [customizing, setCustomizing] = useState(false)
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true)
  const [marketingEnabled, setMarketingEnabled] = useState(true)

  useEffect(() => {
    const stored = getStoredConsent()
    if (!stored) {
      // Aguarda um pequeno intervalo para não disputar o primeiro paint / intro
      const timer = window.setTimeout(() => {
        setVisible(true)
      }, 900)
      return () => window.clearTimeout(timer)
    }

    setAnalyticsEnabled(stored.analytics)
    setMarketingEnabled(stored.marketing)
  }, [])

  useEffect(() => {
    const handleOpenSettings = () => {
      const stored = getStoredConsent()
      if (stored) {
        setAnalyticsEnabled(stored.analytics)
        setMarketingEnabled(stored.marketing)
      }
      setCustomizing(true)
      setVisible(true)
    }

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings)
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings)
  }, [])

  const handleAcceptAll = () => {
    saveConsentPreferences({ analytics: true, marketing: true })
    setAnalyticsEnabled(true)
    setMarketingEnabled(true)
    setCustomizing(false)
    setVisible(false)
  }

  const handleRejectAll = () => {
    saveConsentPreferences({ analytics: false, marketing: false })
    setAnalyticsEnabled(false)
    setMarketingEnabled(false)
    setCustomizing(false)
    setVisible(false)
  }

  const handleSaveCustom = () => {
    saveConsentPreferences({
      analytics: analyticsEnabled,
      marketing: marketingEnabled,
    })
    setCustomizing(false)
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="dialog"
          aria-modal="false"
          aria-label="Preferências de cookies e privacidade"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
          className="fixed right-4 bottom-24 left-4 z-[60] max-w-[420px] rounded-2xl border border-[#2b2d31] bg-[#111114]/95 p-5 text-white shadow-[0_16px_48px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:right-auto sm:bottom-5 sm:left-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c72c3b]">
                Privacidade · LGPD
              </p>
              <h2 className="mt-1 font-sans text-sm font-medium tracking-tight text-white">
                Cookies e medição do site
              </h2>
            </div>

            {customizing && (
              <button
                type="button"
                onClick={() => setVisible(false)}
                aria-label="Fechar preferências de cookies"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-[#8a8f98] transition-colors hover:border-white/30 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <p className="mt-2.5 text-xs leading-relaxed text-[#8a8f98]">
            Usamos cookies de medição e anúncios para entender a origem das visitas e melhorar nossa
            operação. Você pode aceitar, recusar ou personalizar a qualquer momento.{" "}
            <Link
              href="/privacidade"
              className="text-[#d4d7dd] underline underline-offset-4 transition-colors hover:text-white"
            >
              Política de Privacidade
            </Link>
            .
          </p>

          {customizing && (
            <div className="mt-4 space-y-2.5 border-t border-[#2b2d31] pt-3.5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-white">Essenciais</p>
                  <p className="text-[11px] text-[#8a8f98]">
                    Funcionamento básico e registro da sua escolha.
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#8a8f98]">
                  Ativo
                </span>
              </div>

              <label className="flex cursor-pointer items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-white">Medição (Google Analytics 4)</p>
                  <p className="text-[11px] text-[#8a8f98]">
                    Páginas vistas, navegação e origem de tráfego sem dados pessoais.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="h-4 w-4 shrink-0 cursor-pointer accent-[#c72c3b]"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-white">Anúncios (Meta e Google Ads)</p>
                  <p className="text-[11px] text-[#8a8f98]">
                    Conversões de contato e públicos para futuras campanhas.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={marketingEnabled}
                  onChange={(e) => setMarketingEnabled(e.target.checked)}
                  className="h-4 w-4 shrink-0 cursor-pointer accent-[#c72c3b]"
                />
              </label>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {customizing ? (
              <>
                <button
                  type="button"
                  onClick={handleSaveCustom}
                  className="flex-1 rounded-full bg-[#c72c3b] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#a61f2c]"
                >
                  Salvar preferências
                </button>
                <button
                  type="button"
                  onClick={handleRejectAll}
                  className="rounded-full border border-[#2b2d31] px-4 py-2 text-xs font-medium text-[#d4d7dd] transition-colors hover:border-white/30 hover:text-white"
                >
                  Recusar
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="rounded-full bg-[#c72c3b] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#a61f2c]"
                >
                  Aceitar
                </button>
                <button
                  type="button"
                  onClick={handleRejectAll}
                  className="rounded-full border border-[#2b2d31] px-4 py-2 text-xs font-medium text-[#d4d7dd] transition-colors hover:border-white/30 hover:text-white"
                >
                  Recusar
                </button>
                <button
                  type="button"
                  onClick={() => setCustomizing(true)}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-[#8a8f98] transition-colors hover:text-white"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  Personalizar
                </button>
              </>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
