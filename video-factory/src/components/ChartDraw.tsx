import React from "react"
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion"
import { PREMIUM_SPRING } from "./types"

interface BarChartProps {
  values: number[]
  labels?: string[]
  color: string
  secondaryColor?: string
  height?: number
  textColor?: string
}

export const ChartDraw: React.FC<BarChartProps> = ({
  values,
  labels,
  color,
  secondaryColor,
  height = 170,
  textColor = "#94a3b8",
}) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const maxVal = Math.max(...values, 1)

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, width: "100%" }}>
      <div
        style={{
          height,
          display: "flex",
          alignItems: "flex-end",
          gap: 12,
          paddingTop: 10,
        }}
      >
        {values.map((v, i) => {
          const s = spring({
            frame: Math.max(0, frame - i * 4 - 6),
            fps,
            config: PREMIUM_SPRING,
          })
          const barH = Math.max(8, (v / maxVal) * (height - 16) * s)
          const isHighlight = i === values.length - 1
          return (
            <div
              key={i}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: barH,
                  borderRadius: "8px 8px 4px 4px",
                  background: isHighlight
                    ? `linear-gradient(180deg, ${color}, ${secondaryColor ?? color})`
                    : `${color}55`,
                  boxShadow: isHighlight ? `0 0 24px ${color}66` : "none",
                }}
              />
            </div>
          )
        })}
      </div>
      {labels && (
        <div style={{ display: "flex", gap: 12 }}>
          {labels.map((l, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                textAlign: "center",
                fontSize: 11,
                color: textColor,
                fontWeight: 500,
              }}
            >
              {l}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

interface DonutChartProps {
  percent: number
  color: string
  trackColor?: string
  size?: number
  strokeWidth?: number
  label?: string
  textColor?: string
}

export const DonutChart: React.FC<DonutChartProps> = ({
  percent,
  color,
  trackColor = "rgba(255,255,255,0.1)",
  size = 128,
  strokeWidth = 12,
  label,
  textColor = "#ffffff",
}) => {
  const frame = useCurrentFrame()
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const progress = interpolate(frame, [10, 55], [0, percent / 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })
  const offset = circumference * (1 - progress)

  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div
        style={{
          position: "absolute",
          textAlign: "center",
          color: textColor,
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 800 }}>
          {Math.round(progress * 100)}%
        </div>
        {label && <div style={{ fontSize: 11, opacity: 0.7 }}>{label}</div>}
      </div>
    </div>
  )
}
