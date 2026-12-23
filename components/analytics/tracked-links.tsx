"use client"

import type React from "react"
import Link from "next/link"
import { trackCtaClick, trackEmailClick } from "@/lib/analytics/events"

interface TrackedCtaLinkProps extends React.ComponentProps<typeof Link> {
  ctaText: string
  buttonPosition: string
}

export function TrackedCtaLink({
  ctaText,
  buttonPosition,
  href,
  onClick,
  ...props
}: TrackedCtaLinkProps) {
  const destination = typeof href === "string" ? href : href.pathname || "/contato"

  return (
    <Link
      href={href}
      onClick={(event) => {
        trackCtaClick({
          ctaText,
          destination,
          buttonPosition,
        })
        onClick?.(event)
      }}
      {...props}
    />
  )
}

interface TrackedEmailLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  buttonPosition: string
}

export function TrackedEmailLink({
  buttonPosition,
  onClick,
  ...props
}: TrackedEmailLinkProps) {
  return (
    <a
      onClick={(event) => {
        trackEmailClick(buttonPosition)
        onClick?.(event)
      }}
      {...props}
    />
  )
}
