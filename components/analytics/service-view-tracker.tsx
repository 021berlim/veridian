"use client"

import { useEffect } from "react"
import { trackServiceView } from "@/lib/analytics/events"

interface ServiceViewTrackerProps {
  serviceSlug: string
  serviceName: string
  serviceCategory: string
}

export function ServiceViewTracker({
  serviceSlug,
  serviceName,
  serviceCategory,
}: ServiceViewTrackerProps) {
  useEffect(() => {
    trackServiceView({
      serviceSlug,
      serviceName,
      serviceCategory,
    })
  }, [serviceSlug, serviceName, serviceCategory])

  return null
}
