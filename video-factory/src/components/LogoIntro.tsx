import React from "react"
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion"
import type { ProjectTheme } from "./types"
import { PREMIUM_SPRING, ZUSE_BRAND } from "./types"

interface LogoIntroProps {
  theme: ProjectTheme
  hookLine1: string
  hookHighlight: string
  subtitle: string
}

export const LogoIntro: React.FC<LogoIntroProps> = ({
  theme,
  hookLine1,
  hookHighlight,
  subtitle,
}) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  const zuseEnter = spring({ frame, fps, config: PREMIUM_SPRING })
  const mainEnter = spring({ frame: Math.max(0, frame - 14), fps, config: PREMIUM_SPRING })
  const opacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })

  return (
    <AbsoluteFill
      style={{
        background: ZUSE_BRAND.bg,
        fontFamily: theme.fonts.heading,
        overflow: "hidden",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Subtle Zuse editorial grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Dual ambient glow: Zuse crimson + Client primary */}
      <div
        style={{
          position: "absolute",
          top: -220,
          left: "18%",
          width: 820,
          height: 820,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${ZUSE_BRAND.crimsonGlow} 0%, transparent 68%)`,
          filter: "blur(55px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -260,
          right: "14%",
          width: 760,
          height: 760,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.colors.primaryGlow} 0%, transparent 68%)`,
          filter: "blur(55px)",
        }}
      />

      {/* Top Zuse Labs official logo bar */}
      <div
        style={{
          position: "absolute",
          top: 48,
          left: 64,
          right: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: zuseEnter,
          transform: `translateY(${(1 - zuseEnter) * -16}px)`,
        }}
      >
        <Img
          src={staticFile(ZUSE_BRAND.logoNegativa)}
          style={{ height: 42, objectFit: "contain" }}
        />
        <div
          style={{
            padding: "8px 18px",
            borderRadius: 999,
            background: "rgba(255,255,255,0.04)",
            border: `1px solid ${ZUSE_BRAND.border}`,
            fontFamily: theme.fonts.mono,
            fontSize: 13,
            color: ZUSE_BRAND.muted,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Case Real · Entregue em Produção
        </div>
      </div>

      {/* Center Brand Reveal */}
      <div
        style={{
          opacity,
          transform: `translateY(${(1 - mainEnter) * 30}px) scale(${0.95 + mainEnter * 0.05})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 24,
          maxWidth: 1380,
          padding: "0 72px",
        }}
      >
        {/* Client PNG Logo (if available) + System Name */}
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {theme.logoPath ? (
            <div
              style={{
                width: 88,
                height: 88,
                borderRadius: 22,
                background: theme.mode === "light" ? "#FFFFFF" : "rgba(255,255,255,0.06)",
                border: `1px solid ${ZUSE_BRAND.border}`,
                padding: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 18px 50px rgba(0,0,0,0.45)`,
              }}
            >
              <Img
                src={staticFile(theme.logoPath)}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
          ) : (
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: 22,
                background: `linear-gradient(135deg, ${theme.colors.primary}, ${ZUSE_BRAND.crimson})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontSize: 30,
                fontWeight: 800,
                boxShadow: `0 18px 50px ${theme.colors.primaryGlow}`,
              }}
            >
              {theme.monogram}
            </div>
          )}

          <div style={{ textAlign: "left" }}>
            <div
              style={{
                fontFamily: theme.fonts.mono,
                fontSize: 15,
                color: ZUSE_BRAND.crimson,
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: 6,
              }}
            >
              {theme.clientName} · {theme.segment}
            </div>
            <div
              style={{
                fontSize: 78,
                fontWeight: 800,
                letterSpacing: "-0.04em",
                color: "#FFFFFF",
                lineHeight: 1,
              }}
            >
              {theme.systemName}
            </div>
          </div>
        </div>

        {/* Simple, direct statement of what was delivered */}
        <div
          style={{
            fontSize: 34,
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: "#E5E7EB",
            maxWidth: 1120,
            lineHeight: 1.25,
          }}
        >
          {hookLine1}{" "}
          <span style={{ color: theme.colors.primary }}>{hookHighlight}</span>
        </div>

        <div
          style={{
            fontSize: 22,
            color: ZUSE_BRAND.muted,
            maxWidth: 960,
            lineHeight: 1.45,
          }}
        >
          {subtitle}
        </div>
      </div>

      {/* Bottom thin crimson accent line */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 4,
          background: `linear-gradient(90deg, transparent, ${ZUSE_BRAND.crimson}, ${theme.colors.primary}, transparent)`,
        }}
      />
    </AbsoluteFill>
  )
}
