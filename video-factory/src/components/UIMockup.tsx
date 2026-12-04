import React from "react"
import type { ProjectTheme } from "./types"

interface NavItem {
  label: string
  active?: boolean
  badge?: string
}

interface UIMockupProps {
  theme: ProjectTheme
  navItems: NavItem[]
  pageTitle: string
  pageSubtitle?: string
  userLabel?: string
  topAction?: string
  children: React.ReactNode
}

export const UIMockup: React.FC<UIMockupProps> = ({
  theme,
  navItems,
  pageTitle,
  pageSubtitle,
  userLabel = "Operação Cliente",
  topAction,
  children,
}) => {
  const isLight = theme.mode === "light"

  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: theme.colors.surface,
        color: theme.colors.text,
        fontFamily: theme.fonts.body,
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: 248,
          background: theme.colors.bgElevated,
          borderRight: `1px solid ${theme.colors.border}`,
          padding: "20px 16px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          flexShrink: 0,
        }}
      >
        <div>
          {/* Client Brand Header */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 11,
                background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.secondary})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: theme.colors.textOnPrimary,
                fontWeight: 800,
                fontSize: 15,
              }}
            >
              {theme.monogram}
            </div>
            <div style={{ overflow: "hidden" }}>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: theme.colors.text,
                  whiteSpace: "nowrap",
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                }}
              >
                {theme.systemName}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: theme.colors.textMuted,
                  whiteSpace: "nowrap",
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                }}
              >
                {theme.clientName}
              </div>
            </div>
          </div>

          {/* Nav items */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {navItems.map((item) => (
              <div
                key={item.label}
                style={{
                  padding: "10px 12px",
                  borderRadius: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: item.active
                    ? isLight
                      ? `${theme.colors.primary}18`
                      : `${theme.colors.primary}28`
                    : "transparent",
                  border: item.active ? `1px solid ${theme.colors.primary}55` : "1px solid transparent",
                  color: item.active ? theme.colors.text : theme.colors.textMuted,
                  fontSize: 14,
                  fontWeight: item.active ? 600 : 500,
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      background: item.active ? theme.colors.primary : theme.colors.border,
                    }}
                  />
                  {item.label}
                </span>
                {item.badge && (
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      padding: "2px 7px",
                      borderRadius: 999,
                      background: theme.colors.primary,
                      color: theme.colors.textOnPrimary,
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* User Footer */}
        <div
          style={{
            padding: "10px 12px",
            borderRadius: 12,
            background: isLight ? "rgba(15,23,42,0.04)" : "rgba(255,255,255,0.04)",
            border: `1px solid ${theme.colors.border}`,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: "50%",
              background: theme.colors.primary,
              color: theme.colors.textOnPrimary,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            {userLabel.slice(0, 2).toUpperCase()}
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, color: theme.colors.text }}>{userLabel}</div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Header Bar */}
        <div
          style={{
            padding: "18px 26px",
            borderBottom: `1px solid ${theme.colors.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>
              {pageTitle}
            </div>
            {pageSubtitle && (
              <div style={{ fontSize: 13, color: theme.colors.textMuted, marginTop: 2 }}>
                {pageSubtitle}
              </div>
            )}
          </div>
          {topAction && (
            <div
              style={{
                padding: "9px 18px",
                borderRadius: 10,
                background: theme.colors.primary,
                color: theme.colors.textOnPrimary,
                fontSize: 13,
                fontWeight: 700,
                boxShadow: `0 6px 20px ${theme.colors.primaryGlow}`,
              }}
            >
              {topAction}
            </div>
          )}
        </div>

        {/* Body */}
        <div style={{ flex: 1, padding: 24, overflow: "hidden" }}>{children}</div>
      </div>
    </div>
  )
}
