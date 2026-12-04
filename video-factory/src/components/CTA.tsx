import React from "react"
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion"
import type { ProjectTheme } from "./types"
import { PREMIUM_SPRING, ZUSE_BRAND } from "./types"

interface CTAProps {
  theme: ProjectTheme
  headline?: string
  subline?: string
}

export const CTA: React.FC<CTAProps> = ({
  theme,
  headline = "Software sob medida desenvolvido pela Zuse Labs.",
  subline,
}) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  const s = spring({ frame, fps, config: PREMIUM_SPRING })
  const pillScale = spring({ frame: Math.max(0, frame - 16), fps, config: PREMIUM_SPRING })
  const opacity = interpolate(frame, [0, 16], [0, 1], { extrapolateRight: "clamp" })

  return (
    <AbsoluteFill
      style={{
        background: ZUSE_BRAND.bg,
        fontFamily: theme.fonts.heading,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Subtle grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Dual glow: Zuse crimson + client color */}
      <div
        style={{
          position: "absolute",
          width: 920,
          height: 920,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${ZUSE_BRAND.crimsonGlow} 0%, transparent 65%)`,
          top: -260,
          left: 240,
          filter: "blur(55px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 780,
          height: 780,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.colors.primaryGlow} 0%, transparent 65%)`,
          bottom: -260,
          right: 200,
          filter: "blur(55px)",
        }}
      />

      <div
        style={{
          opacity,
          transform: `translateY(${(1 - s) * 30}px)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 26,
          maxWidth: 1260,
          padding: "0 64px",
        }}
      >
        {/* Client logo + Delivered tag */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 22px",
            borderRadius: 999,
            background: "rgba(255,255,255,0.05)",
            border: `1px solid ${ZUSE_BRAND.border}`,
            fontFamily: theme.fonts.mono,
            fontSize: 15,
            color: "#E5E7EB",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          {theme.logoPath && (
            <Img
              src={staticFile(theme.logoPath)}
              style={{
                width: 24,
                height: 24,
                objectFit: "contain",
                borderRadius: 4,
                background: theme.mode === "light" ? "#FFFFFF" : "transparent",
                padding: theme.mode === "light" ? 2 : 0,
              }}
            />
          )}
          <span>
            {theme.systemName} · Entregue para {theme.clientName}
          </span>
        </div>

        {/* Official Zuse Labs PNG Logo */}
        <Img
          src={staticFile(ZUSE_BRAND.logoNegativa)}
          style={{
            height: 112,
            objectFit: "contain",
            marginTop: 6,
            marginBottom: 4,
          }}
        />

        {/* Headline */}
        <div
          style={{
            fontSize: 52,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.12,
            color: "#FFFFFF",
            maxWidth: 1080,
          }}
        >
          {headline}
        </div>

        {subline && (
          <div
            style={{
              fontSize: 22,
              color: ZUSE_BRAND.muted,
              maxWidth: 880,
              lineHeight: 1.45,
            }}
          >
            {subline}
          </div>
        )}

        {/* Zuse Labs URL CTA Pill */}
        <div
          style={{
            marginTop: 8,
            transform: `scale(${0.92 + pillScale * 0.08})`,
            padding: "16px 38px",
            borderRadius: 999,
            background: `linear-gradient(135deg, ${ZUSE_BRAND.crimson} 0%, #9E1B32 100%)`,
            boxShadow: "0 18px 60px rgba(199,44,59,0.45)",
            fontFamily: theme.fonts.mono,
            fontSize: 22,
            color: "#FFFFFF",
            fontWeight: 700,
            letterSpacing: "0.03em",
          }}
        >
          zuselabs.com.br
        </div>
      </div>
    </AbsoluteFill>
  )
}
