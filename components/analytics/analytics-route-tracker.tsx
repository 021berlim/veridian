"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { captureAttribution } from "@/lib/analytics/utm"
import { trackVirtualPageView } from "@/lib/analytics/events"

export function AnalyticsRouteTracker() {
  const pathname = usePathname()
  const isFirstRender = useRef(true)

  useEffect(() => {
    captureAttribution()

    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    // Dispara virtual_page_view apenas em transições SPA (a primeira carga é coberta pelo trigger All Pages do GTM)
    trackVirtualPageView(pathname || "/")
  }, [pathname])

  return null
}
