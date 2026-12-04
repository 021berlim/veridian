import React from "react"
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion"
import { PREMIUM_SPRING, FAST_SPRING, ZUSE_BRAND } from "./types"
import type { ProjectTheme } from "./types"

const ZUSE_FONT = "Inter, -apple-system, BlinkMacSystemFont, sans-serif"

/* =========================================================================
   1. KINETIC WORD BEAT (Ref: SgmuplXU2iY 00:00–00:03)
   Minimalist 1–3 word beats with Zuse Labs typography & negative space
   ========================================================================= */
export interface WordBeat {
  text: string
  highlight?: string
  duration: number
}

export const KineticWordBeat: React.FC<{
  beats: WordBeat[]
  accentColor: string
  logoPath?: string | null
  systemName: string
}> = ({ beats, accentColor, logoPath, systemName }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  let cursor = 0
  let activeIdx = beats.length - 1
  let localFrame = 0
  for (let i = 0; i < beats.length; i++) {
    if (frame < cursor + beats[i].duration) {
      activeIdx = i
      localFrame = frame - cursor
      break
    }
    cursor += beats[i].duration
  }
  const beat = beats[activeIdx]
  const s = spring({ frame: localFrame, fps, config: FAST_SPRING })
  const fadeOut = interpolate(
    localFrame,
    [beat.duration - 6, beat.duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  )
  const opacity = Math.min(interpolate(localFrame, [0, 6], [0, 1], { extrapolateRight: "clamp" }), fadeOut)
  const blur = interpolate(localFrame, [0, 7], [10, 0], { extrapolateRight: "clamp" })

  return (
    <AbsoluteFill
      style={{
        background: ZUSE_BRAND.bg,
        fontFamily: ZUSE_FONT,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Subtle Zuse crimson radial breath */}
      <div
        style={{
          position: "absolute",
          width: 720,
          height: 720,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentColor}24 0%, transparent 68%)`,
          filter: "blur(60px)",
        }}
      />

      {/* Discreet Zuse corner mark */}
      <Img
        src={staticFile(ZUSE_BRAND.logoNegativa)}
        style={{
          position: "absolute",
          top: 44,
          left: 56,
          height: 28,
          opacity: 0.72,
          objectFit: "contain",
        }}
      />

      {/* Beat text */}
      <div
        style={{
          opacity,
          transform: `scale(${0.92 + s * 0.08}) translateY(${(1 - s) * 18}px)`,
          filter: `blur(${blur}px)`,
          display: "flex",
          alignItems: "center",
          gap: 24,
          textAlign: "center",
          padding: "0 96px",
        }}
      >
        {activeIdx === beats.length - 1 && logoPath && (
          <div
            style={{
              width: 76,
              height: 76,
              borderRadius: 20,
              background: "rgba(255,255,255,0.06)",
              border: `1px solid ${ZUSE_BRAND.border}`,
              padding: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 20px 50px rgba(0,0,0,0.5)`,
            }}
          >
            <Img
              src={staticFile(logoPath)}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>
        )}
        <div
          style={{
            fontSize: 84,
            fontWeight: 300,
            letterSpacing: "-0.04em",
            color: "#FFFFFF",
            lineHeight: 1.05,
          }}
        >
          {beat.text}{" "}
          {beat.highlight && (
            <span style={{ fontWeight: 600, color: accentColor }}>{beat.highlight}</span>
          )}
        </div>
      </div>

      {/* Tiny discreet system name at bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 42,
          fontSize: 14,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.38)",
          fontWeight: 500,
        }}
      >
        {systemName}
      </div>
    </AbsoluteFill>
  )
}

/* =========================================================================
   2. MULTI-SCREEN SURROUND (Ref: SgmuplXU2iY 00:07–00:09)
   4 angled real screens framing one minimal central statement
   ========================================================================= */
export const MultiScreenSurround: React.FC<{
  screens: [string, string, string, string]
  centerText: string
  centerHighlight?: string
  accentColor: string
  durationInFrames: number
}> = ({ screens, centerText, centerHighlight, accentColor, durationInFrames }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  const enter = spring({ frame, fps, config: PREMIUM_SPRING })
  const drift = interpolate(frame, [0, durationInFrames], [0, 1])
  const exit = interpolate(frame, [durationInFrames - 10, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })

  const positions: Array<{
    top?: number | string
    bottom?: number | string
    left?: number | string
    right?: number | string
    tx?: string
    ty?: string
    rotX: number
    rotY: number
    rotZ: number
  }> = [
    { top: -210 + drift * 35, left: "50%", tx: "-50%", rotX: 28, rotY: 0, rotZ: -2 },
    { bottom: -210 + drift * 35, left: "50%", tx: "-50%", rotX: -28, rotY: 0, rotZ: 2 },
    { left: -340 + drift * 40, top: "50%", ty: "-50%", rotX: 0, rotY: 28, rotZ: -3 },
    { right: -340 + drift * 40, top: "50%", ty: "-50%", rotX: 0, rotY: -28, rotZ: 3 },
  ]

  return (
    <AbsoluteFill
      style={{
        background: ZUSE_BRAND.bg,
        fontFamily: ZUSE_FONT,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        opacity: exit,
        perspective: 1400,
      }}
    >
      {/* 4 real screens orbiting perimeter */}
      {screens.map((src, i) => {
        const p = positions[i]
        const cardStyle: React.CSSProperties = {
          position: "absolute",
          width: 680,
          height: 425,
          borderRadius: 20,
          overflow: "hidden",
          border: `1px solid ${ZUSE_BRAND.border}`,
          boxShadow: "0 30px 90px rgba(0,0,0,0.75)",
          opacity: enter * 0.92,
          transform: `translate(${p.tx ?? "0"}, ${p.ty ?? "0"}) scale(${0.86 + enter * 0.14}) rotateX(${p.rotX}deg) rotateY(${p.rotY}deg) rotateZ(${p.rotZ}deg)`,
          ...(p.top !== undefined ? { top: p.top } : {}),
          ...(p.bottom !== undefined ? { bottom: p.bottom } : {}),
          ...(p.left !== undefined ? { left: p.left } : {}),
          ...(p.right !== undefined ? { right: p.right } : {}),
        }
        return (
          <div key={i} style={cardStyle}>
            <Img
              src={staticFile(src)}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }}
            />
          </div>
        )
      })}

      {/* Center breathing vignette + 2–4 word statement */}
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 360,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${ZUSE_BRAND.bg} 45%, transparent 100%)`,
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          transform: `scale(${0.92 + enter * 0.08})`,
          fontSize: 64,
          fontWeight: 300,
          letterSpacing: "-0.035em",
          color: "#FFFFFF",
          padding: "0 48px",
        }}
      >
        {centerText}{" "}
        {centerHighlight && (
          <span style={{ fontWeight: 600, color: accentColor }}>{centerHighlight}</span>
        )}
      </div>
    </AbsoluteFill>
  )
}

/* =========================================================================
   3. MACRO SCREEN INSPECT (Ref: SgmuplXU2iY 00:15–00:23)
   Full-bleed 3D angled real screen -> smooth macro zoom into real detail
   + interactive animated cursor click + minimal 2–4 word floating caption
   ========================================================================= */
export const MacroScreenInspect: React.FC<{
  screenPath: string
  label: string
  accentColor: string
  durationInFrames: number
  focusX?: number // 0..100 %
  focusY?: number // 0..100 %
  zoomFrom?: number
  zoomTo?: number
  rotateYFrom?: number
  rotateYTo?: number
  clickAtFrame?: number
  cursorStartX?: number // px in 1920
  cursorStartY?: number // px in 1080
  cursorEndX?: number
  cursorEndY?: number
}> = ({
  screenPath,
  label,
  accentColor,
  durationInFrames,
  focusX = 50,
  focusY = 40,
  zoomFrom = 0.94,
  zoomTo = 1.38,
  rotateYFrom = -10,
  rotateYTo = -2,
  clickAtFrame = 55,
  cursorStartX = 1220,
  cursorStartY = 760,
  cursorEndX = 960,
  cursorEndY = 520,
}) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  const enter = spring({ frame, fps, config: PREMIUM_SPRING })
  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })
  // Smooth ease-in-out
  const eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2

  const exit = interpolate(frame, [durationInFrames - 10, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })

  const scale = interpolate(eased, [0, 1], [zoomFrom, zoomTo])
  const rotateY = interpolate(eased, [0, 1], [rotateYFrom, rotateYTo])
  const rotateX = interpolate(eased, [0, 1], [6, 1.5])

  // Cursor movement & click ripple
  const cursorT = interpolate(frame, [14, clickAtFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })
  const cursorEased = 1 - Math.pow(1 - cursorT, 3)
  const cx = interpolate(cursorEased, [0, 1], [cursorStartX, cursorEndX])
  const cy = interpolate(cursorEased, [0, 1], [cursorStartY, cursorEndY])
  const cursorOpacity = interpolate(frame, [10, 18, durationInFrames - 12, durationInFrames - 4], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })
  const isClicking = frame >= clickAtFrame && frame <= clickAtFrame + 18
  const rippleProgress = isClicking ? (frame - clickAtFrame) / 18 : 0
  const cursorScale = frame >= clickAtFrame && frame <= clickAtFrame + 5 ? 0.85 : 1

  return (
    <AbsoluteFill
      style={{
        background: ZUSE_BRAND.bg,
        fontFamily: ZUSE_FONT,
        overflow: "hidden",
        opacity: exit,
        perspective: 1600,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Ambient edge glow */}
      <div
        style={{
          position: "absolute",
          width: 1100,
          height: 680,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentColor}22 0%, transparent 70%)`,
          filter: "blur(65px)",
        }}
      />

      {/* 3D Cinema Screen */}
      <div
        style={{
          width: 1520,
          height: 950,
          borderRadius: 24,
          overflow: "hidden",
          border: `1px solid rgba(255,255,255,0.12)`,
          boxShadow: `0 50px 140px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.05)`,
          transform: `scale(${scale * (0.94 + enter * 0.06)}) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`,
          transformOrigin: `${focusX}% ${focusY}%`,
        }}
      >
        <Img
          src={staticFile(screenPath)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top center",
          }}
        />
      </div>

      {/* Interactive Pointer Cursor */}
      <div
        style={{
          position: "absolute",
          left: cx,
          top: cy,
          opacity: cursorOpacity,
          transform: `scale(${cursorScale})`,
          pointerEvents: "none",
          zIndex: 40,
        }}
      >
        {isClicking && (
          <div
            style={{
              position: "absolute",
              left: -22,
              top: -22,
              width: 44,
              height: 44,
              borderRadius: "50%",
              border: `2.5px solid ${accentColor}`,
              transform: `scale(${0.4 + rippleProgress * 1.8})`,
              opacity: 1 - rippleProgress,
            }}
          />
        )}
        <svg width="34" height="34" viewBox="0 0 28 28" fill="none">
          <path
            d="M5 3L22 14.5L13.5 16.5L9.5 24.5L5 3Z"
            fill="#FFFFFF"
            stroke="#0B0B0D"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Ultra-minimal floating bottom-left caption (only 2–4 words, zero clutter) */}
      <div
        style={{
          position: "absolute",
          bottom: 42,
          left: 56,
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "12px 22px",
          borderRadius: 999,
          background: "rgba(11, 11, 13, 0.84)",
          border: `1px solid ${ZUSE_BRAND.border}`,
          backdropFilter: "blur(12px)",
          opacity: enter,
          transform: `translateY(${(1 - enter) * 16}px)`,
          zIndex: 50,
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: ZUSE_BRAND.crimson,
            boxShadow: `0 0 12px ${ZUSE_BRAND.crimson}`,
          }}
        />
        <span
          style={{
            fontSize: 20,
            fontWeight: 400,
            letterSpacing: "-0.02em",
            color: "#FFFFFF",
          }}
        >
          {label}
        </span>
      </div>
    </AbsoluteFill>
  )
}

/* =========================================================================
   4. PROGRESS PULSE BEAT (Ref: SgmuplXU2iY 00:11–00:13)
   Clean minimalist progress bar -> checkmark done state
   ========================================================================= */
export const ProgressPulseBeat: React.FC<{
  label: string
  doneLabel: string
  accentColor: string
  durationInFrames: number
}> = ({ label, doneLabel, accentColor, durationInFrames }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  const pct = Math.round(
    interpolate(frame, [4, 40], [12, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  )
  const isDone = frame >= 44
  const doneSpring = spring({ frame: Math.max(0, frame - 44), fps, config: FAST_SPRING })
  const barOpacity = interpolate(frame, [38, 45], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })
  const exit = interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })

  return (
    <AbsoluteFill
      style={{
        background: ZUSE_BRAND.bg,
        fontFamily: ZUSE_FONT,
        justifyContent: "center",
        alignItems: "center",
        opacity: exit,
      }}
    >
      {/* Bar phase */}
      {!isDone && (
        <div
          style={{
            opacity: barOpacity,
            width: 920,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
            }}
          >
            <span style={{ fontSize: 28, fontWeight: 300, color: ZUSE_BRAND.muted }}>
              {label}
            </span>
            <span style={{ fontSize: 54, fontWeight: 600, color: "#FFFFFF", letterSpacing: "-0.03em" }}>
              <span style={{ color: accentColor }}>{pct}</span>
              <span style={{ color: "rgba(255,255,255,0.28)", fontWeight: 300 }}>/100</span>
            </span>
          </div>
          <div
            style={{
              height: 22,
              borderRadius: 999,
              background: "rgba(255,255,255,0.06)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${pct}%`,
                height: "100%",
                borderRadius: 999,
                background: `linear-gradient(90deg, ${ZUSE_BRAND.crimson}, ${accentColor})`,
                boxShadow: `0 0 36px ${accentColor}88`,
              }}
            />
          </div>
        </div>
      )}

      {/* Done checkmark phase */}
      {isDone && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            transform: `scale(${0.82 + doneSpring * 0.18})`,
            opacity: doneSpring,
          }}
        >
          <div
            style={{
              fontSize: 44,
              fontWeight: 300,
              letterSpacing: "-0.03em",
              color: accentColor,
            }}
          >
            {doneLabel}
          </div>
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: "50%",
              background: `radial-gradient(circle at 30% 30%, ${accentColor}30, rgba(255,255,255,0.04))`,
              border: `2px solid ${accentColor}`,
              boxShadow: `0 0 60px ${accentColor}55`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="54" height="54" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 13l4 4L19 7"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      )}
    </AbsoluteFill>
  )
}

/* =========================================================================
   5. MINIMAL BRAND OUTRO (Ref: SgmuplXU2iY 00:26–00:32)
   3 rhythmic verbs -> Client Real PNG Logo -> Zuse Labs Official PNG Logo
   ========================================================================= */
export const MinimalBrandOutro: React.FC<{
  theme: ProjectTheme
  verbs: [string, string, string]
}> = ({ theme, verbs }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  // Phase A: 0..48 -> 3 rhythmic verbs
  const showVerbs = frame < 50
  const v1 = spring({ frame, fps, config: FAST_SPRING })
  const v2 = spring({ frame: Math.max(0, frame - 11), fps, config: FAST_SPRING })
  const v3 = spring({ frame: Math.max(0, frame - 22), fps, config: FAST_SPRING })
  const verbsFade = interpolate(frame, [40, 50], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })

  // Phase B: 50..120 -> Client Logo + Zuse Labs Logo
  const brandEnter = spring({ frame: Math.max(0, frame - 50), fps, config: PREMIUM_SPRING })
  const brandOpacity = interpolate(frame, [50, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })

  return (
    <AbsoluteFill
      style={{
        background: ZUSE_BRAND.bg,
        fontFamily: ZUSE_FONT,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Subtle Zuse crimson glow */}
      <div
        style={{
          position: "absolute",
          width: 820,
          height: 820,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${ZUSE_BRAND.crimsonGlow} 0%, transparent 66%)`,
          filter: "blur(70px)",
          opacity: 0.75,
        }}
      />

      {showVerbs && (
        <div
          style={{
            opacity: verbsFade,
            display: "flex",
            alignItems: "center",
            gap: 24,
            fontSize: 72,
            fontWeight: 300,
            letterSpacing: "-0.04em",
          }}
        >
          <span style={{ opacity: v1, color: theme.colors.primary, fontWeight: 500 }}>
            {verbs[0]}
          </span>
          <span style={{ opacity: v2, color: "#FFFFFF" }}>{verbs[1]}</span>
          <span style={{ opacity: v3, color: ZUSE_BRAND.crimson, fontWeight: 500 }}>
            {verbs[2]}
          </span>
        </div>
      )}

      {!showVerbs && (
        <div
          style={{
            opacity: brandOpacity,
            transform: `translateY(${(1 - brandEnter) * 24}px) scale(${0.95 + brandEnter * 0.05})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 36,
          }}
        >
          {/* System Real PNG Logo + Name */}
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            {theme.logoPath && (
              <div
                style={{
                  height: 76,
                  minWidth: 76,
                  borderRadius: 18,
                  background: theme.mode === "light" ? "#FFFFFF" : "rgba(255,255,255,0.06)",
                  border: `1px solid ${ZUSE_BRAND.border}`,
                  padding: "10px 14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Img
                  src={staticFile(theme.logoPath)}
                  style={{ height: "100%", width: "auto", maxWidth: 160, objectFit: "contain" }}
                />
              </div>
            )}
            <div
              style={{
                fontSize: 64,
                fontWeight: 600,
                letterSpacing: "-0.035em",
                color: "#FFFFFF",
              }}
            >
              {theme.systemName}
            </div>
          </div>

          {/* Thin divider */}
          <div style={{ width: 96, height: 1, background: ZUSE_BRAND.border }} />

          {/* Official Zuse Labs Logo + URL */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            <Img
              src={staticFile(ZUSE_BRAND.logoNegativa)}
              style={{ height: 54, objectFit: "contain" }}
            />
            <div
              style={{
                fontSize: 16,
                letterSpacing: "0.14em",
                color: ZUSE_BRAND.muted,
                fontWeight: 400,
              }}
            >
              zuselabs.com.br
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  )
}
