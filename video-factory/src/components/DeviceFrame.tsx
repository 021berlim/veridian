import React from "react"
import type { ProjectTheme } from "./types"

interface DeviceFrameProps {
  theme: ProjectTheme
  kind?: "desktop" | "mobile"
  titleBarText?: string
  width?: number
  height?: number
  children: React.ReactNode
}

export const DeviceFrame: React.FC<DeviceFrameProps> = ({
  theme,
  kind = "desktop",
  titleBarText,
  width,
  height,
  children,
}) => {
  const isLight = theme.mode === "light"

  if (kind === "mobile") {
    const w = width ?? 360
    const h = height ?? 720
    return (
      <div
        style={{
          width: w,
          height: h,
          borderRadius: 44,
          padding: 12,
          background: isLight ? "#18181b" : "#11131a",
          border: `1.5px solid ${theme.colors.border}`,
          boxShadow: `0 40px 100px rgba(0,0,0,${isLight ? 0.25 : 0.65}), 0 0 0 1px rgba(255,255,255,0.08)`,
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 20,
            left: "50%",
            transform: "translateX(-50%)",
            width: 96,
            height: 22,
            borderRadius: 999,
            background: "#09090b",
            zIndex: 20,
          }}
        />
        <div
          style={{
            flex: 1,
            borderRadius: 34,
            overflow: "hidden",
            background: theme.colors.surface,
            position: "relative",
          }}
        >
          {children}
        </div>
      </div>
    )
  }

  const w = width ?? 1400
  const h = height ?? 740
  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: 22,
        background: theme.colors.surface,
        border: `1px solid ${theme.colors.border}`,
        boxShadow: `0 45px 110px rgba(0,0,0,${isLight ? 0.16 : 0.62}), 0 0 60px ${theme.colors.primaryGlow}`,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      {/* Top Rim Light */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "12%",
          right: "12%",
          height: 1.5,
          background: `linear-gradient(90deg, transparent, ${theme.colors.primary}, transparent)`,
          opacity: 0.75,
          zIndex: 10,
        }}
      />

      {/* Window Title Bar */}
      <div
        style={{
          height: 44,
          padding: "0 18px",
          background: theme.colors.bgElevated,
          borderBottom: `1px solid ${theme.colors.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#ef4444" }} />
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#f59e0b" }} />
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#22c55e" }} />
        </div>

        <div
          style={{
            padding: "4px 18px",
            borderRadius: 8,
            background: isLight ? "rgba(15,23,42,0.05)" : "rgba(255,255,255,0.05)",
            border: `1px solid ${theme.colors.border}`,
            fontFamily: theme.fonts.mono,
            fontSize: 13,
            color: theme.colors.textMuted,
          }}
        >
          {titleBarText ?? `${theme.domainTag} · ${theme.systemName}`}
        </div>

        <div
          style={{
            fontFamily: theme.fonts.mono,
            fontSize: 12,
            color: theme.colors.primary,
            fontWeight: 600,
          }}
        >
          ● ONLINE
        </div>
      </div>

      {/* App Content */}
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
    </div>
  )
}
