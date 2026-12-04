import React from "react"
import { interpolate, useCurrentFrame } from "remotion"

interface CursorPoint {
  frame: number
  x: number
  y: number
  click?: boolean
}

interface CursorProps {
  points: CursorPoint[]
  color?: string
}

export const Cursor: React.FC<CursorProps> = ({ points, color = "#ffffff" }) => {
  const frame = useCurrentFrame()
  if (points.length === 0) return null

  const frames = points.map((p) => p.frame)
  const xs = points.map((p) => p.x)
  const ys = points.map((p) => p.y)

  const x =
    points.length === 1
      ? xs[0]
      : interpolate(frame, frames, xs, { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  const y =
    points.length === 1
      ? ys[0]
      : interpolate(frame, frames, ys, { extrapolateLeft: "clamp", extrapolateRight: "clamp" })

  // Check if near a click point
  const activeClick = points.find((p) => p.click && frame >= p.frame && frame <= p.frame + 16)
  const clickProgress = activeClick ? (frame - activeClick.frame) / 16 : 0
  const scale = activeClick && frame < activeClick.frame + 5 ? 0.86 : 1

  const opacity = interpolate(frame, [Math.max(0, frames[0] - 6), frames[0]], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: "top left",
        pointerEvents: "none",
        zIndex: 100,
      }}
    >
      {activeClick && (
        <div
          style={{
            position: "absolute",
            left: -18,
            top: -18,
            width: 36,
            height: 36,
            borderRadius: "50%",
            border: `2.5px solid ${color}`,
            transform: `scale(${0.4 + clickProgress * 1.6})`,
            opacity: 1 - clickProgress,
          }}
        />
      )}
      <svg width="32" height="32" viewBox="0 0 28 28" fill="none">
        <path
          d="M5 3L22 14.5L13.5 16.5L9.5 24.5L5 3Z"
          fill={color}
          stroke="#09090b"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
