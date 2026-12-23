"use client"

import { openCookieSettings } from "@/lib/analytics/consent"

interface CookieSettingsTriggerProps {
  className?: string
  label?: string
}

export function CookieSettingsTrigger({
  className,
  label = "Preferências de cookies",
}: CookieSettingsTriggerProps) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      {label}
    </button>
  )
}
