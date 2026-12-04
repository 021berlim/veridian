import React from "react"
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion"
import type { ProjectTheme } from "./types"
import { PREMIUM_SPRING, ZUSE_BRAND } from "./types"
import { DeviceFrame } from "./DeviceFrame"
import { CameraRig } from "./CameraRig"
import { Cursor } from "./Cursor"

export interface RealScreenSceneProps {
  theme: ProjectTheme
  stepLabel: string
  title: string
  highlight: string
  caption: string
  screenPath: string
  mobileScreenPath?: string
  urlBar?: string
  durationInFrames?: number
  fromScale?: number
  toScale?: number
  fromRotateY?: number
  toRotateY?: number
  imageObjectPosition?: string
  highlights?: string[]
  cursorPoints?: { frame: number; x: number; y: number; click?: boolean }[]
}

export const RealScreenShowcase: React.FC<RealScreenSceneProps> = ({
  theme,
  stepLabel,
  title,
  highlight,
  caption,
  screenPath,
  mobileScreenPath,
  urlBar,
  durationInFrames = 150,
  fromScale = 0.95,
  toScale = 1.03,
  fromRotateY = -4,
  toRotateY = 3,
  imageObjectPosition = "top center",
  highlights = [],
  cursorPoints = [],
}) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  const headerEnter = spring({ frame, fps, config: PREMIUM_SPRING })
  const enterOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })
  const exitOpacity = interpolate(frame, [durationInFrames - 12, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })
  const sceneOpacity = Math.min(enterOpacity, exitOpacity)

  const imgZoom = interpolate(frame, [0, durationInFrames], [1.0, 1.045], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })

  return (
    <AbsoluteFill
      style={{
        background: ZUSE_BRAND.bg,
        fontFamily: theme.fonts.heading,
        opacity: sceneOpacity,
        overflow: "hidden",
      }}
    >
      {/* Subtle Zuse dark grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Ambient glow */}
      <div
        style={{
          position: "absolute",
          top: -120,
          right: "10%",
          width: 760,
          height: 540,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.colors.primaryGlow} 0%, transparent 70%)`,
          filter: "blur(55px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -180,
          left: "8%",
          width: 640,
          height: 460,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${ZUSE_BRAND.crimsonGlow} 0%, transparent 70%)`,
          filter: "blur(60px)",
        }}
      />

      {/* Persistent Zuse Labs Top Bar */}
      <div
        style={{
          position: "absolute",
          top: 32,
          left: 56,
          right: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Img
            src={staticFile(ZUSE_BRAND.logoNegativa)}
            style={{ height: 32, objectFit: "contain" }}
          />
          <div style={{ width: 1, height: 22, background: ZUSE_BRAND.border }} />
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {theme.logoPath && (
              <div
                style={{
                  height: 30,
                  minWidth: 30,
                  borderRadius: 7,
                  background: theme.mode === "light" ? "#FFFFFF" : "rgba(255,255,255,0.08)",
                  padding: "3px 7px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Img
                  src={staticFile(theme.logoPath)}
                  style={{ height: "100%", width: "auto", maxWidth: 92, objectFit: "contain" }}
                />
              </div>
            )}
            <span
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: "#FFFFFF",
                letterSpacing: "-0.01em",
              }}
            >
              {theme.systemName}
            </span>
          </div>
        </div>

        <div
          style={{
            padding: "6px 14px",
            borderRadius: 999,
            background: "rgba(18, 19, 22, 0.85)",
            border: `1px solid ${ZUSE_BRAND.border}`,
            fontFamily: theme.fonts.mono,
            fontSize: 13,
            color: ZUSE_BRAND.crimson,
            fontWeight: 700,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          {stepLabel}
        </div>
      </div>

      {/* Main Content Layout: Simple Title + Real Captured UI */}
      <div
        style={{
          position: "absolute",
          inset: "88px 56px 40px 56px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
        }}
      >
        {/* Simple, direct title */}
        <div
          style={{
            textAlign: "center",
            transform: `translateY(${(1 - headerEnter) * 18}px)`,
            opacity: headerEnter,
            maxWidth: 1320,
          }}
        >
          <div
            style={{
              fontSize: 44,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
              lineHeight: 1.12,
            }}
          >
            {title}{" "}
            <span style={{ color: theme.colors.primary }}>{highlight}</span>
          </div>
          <div
            style={{
              fontSize: 20,
              color: ZUSE_BRAND.muted,
              marginTop: 6,
              fontWeight: 400,
            }}
          >
            {caption}
          </div>
        </div>

        {/* Real System Screen inside 3D DeviceFrame */}
        <div
          style={{
            flex: 1,
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <CameraRig
            fromScale={fromScale}
            toScale={toScale}
            fromY={14}
            toY={0}
            fromRotateY={fromRotateY}
            toRotateY={toRotateY}
            fromRotateX={3}
            toRotateX={1}
            durationInFrames={durationInFrames}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 36, position: "relative" }}>
              <DeviceFrame
                theme={{
                  ...theme,
                  mode: "dark",
                  colors: {
                    ...theme.colors,
                    bgElevated: ZUSE_BRAND.surface,
                    surface: "#0B0B0D",
                    border: ZUSE_BRAND.border,
                    textMuted: ZUSE_BRAND.muted,
                  },
                }}
                kind="desktop"
                width={mobileScreenPath ? 1080 : 1260}
                height={mobileScreenPath ? 675 : 720}
                titleBarText={urlBar ?? `${theme.domainTag} · ${theme.systemName}`}
              >
                <div style={{ width: "100%", height: "100%", overflow: "hidden", position: "relative" }}>
                  <Img
                    src={staticFile(screenPath)}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: imageObjectPosition,
                      transform: `scale(${imgZoom})`,
                    }}
                  />
                  {cursorPoints.length > 0 && (
                    <Cursor points={cursorPoints} color={theme.colors.primary} />
                  )}
                </div>
              </DeviceFrame>

              {mobileScreenPath && (
                <DeviceFrame
                  theme={{
                    ...theme,
                    mode: "dark",
                    colors: {
                      ...theme.colors,
                      surface: "#0B0B0D",
                      border: ZUSE_BRAND.border,
                    },
                  }}
                  kind="mobile"
                  width={310}
                  height={630}
                >
                  <Img
                    src={staticFile(mobileScreenPath)}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "top center",
                    }}
                  />
                </DeviceFrame>
              )}
            </div>
          </CameraRig>

          {/* Optional clean bottom-right real feature chips */}
          {highlights.length > 0 && (
            <div
              style={{
                position: "absolute",
                bottom: 8,
                right: 12,
                display: "flex",
                gap: 10,
                zIndex: 30,
              }}
            >
              {highlights.map((item, idx) => {
                const chipEnter = spring({
                  frame: Math.max(0, frame - 18 - idx * 7),
                  fps,
                  config: PREMIUM_SPRING,
                })
                return (
                  <div
                    key={item}
                    style={{
                      opacity: chipEnter,
                      transform: `translateY(${(1 - chipEnter) * 14}px)`,
                      padding: "10px 18px",
                      borderRadius: 12,
                      background: "rgba(11, 11, 13, 0.9)",
                      border: `1px solid ${ZUSE_BRAND.border}`,
                      boxShadow: "0 14px 36px rgba(0,0,0,0.5)",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontSize: 15,
                      fontWeight: 600,
                      color: "#F3F4F6",
                    }}
                  >
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: ZUSE_BRAND.crimson,
                      }}
                    />
                    {item}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  )
}
