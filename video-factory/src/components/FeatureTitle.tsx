import React from "react"
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion"
import type { ProjectTheme } from "./types"
import { PREMIUM_SPRING } from "./types"

interface FeatureTitleProps {
  theme: ProjectTheme
  kicker: string
  title: string
  highlight?: string
  align?: "center" | "left"
}

export const FeatureTitle: React.FC<FeatureTitleProps> = ({
  theme,
  kicker,
  title,
  highlight,
  align = "center",
}) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  const s = spring({ frame, fps, config: PREMIUM_SPRING })
  const opacity = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: "clamp" })
  const y = (1 - s) * 26

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        textAlign: align,
        display: "flex",
        flexDirection: "column",
        alignItems: align === "center" ? "center" : "flex-start",
        gap: 8,
        fontFamily: theme.fonts.heading,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          padding: "5px 14px",
          borderRadius: 999,
          background: theme.colors.surfaceGlass,
          border: `1px solid ${theme.colors.border}`,
          fontFamily: theme.fonts.mono,
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: theme.colors.primary,
        }}
      >
        {kicker}
      </div>

      <div
        style={{
          fontSize: 46,
          fontWeight: 700,
          letterSpacing: "-0.03em",
          lineHeight: 1.1,
          color: theme.colors.text,
        }}
      >
        {title}{" "}
        {highlight && (
          <span
            style={{
              color: theme.colors.primary,
            }}
          >
            {highlight}
          </span>
        )}
      </div>
    </div>
  )
}
