import React from "react"
import { interpolate, useCurrentFrame } from "remotion"

interface MetricCounterProps {
  from?: number
  to: number
  startFrame?: number
  durationInFrames?: number
  prefix?: string
  suffix?: string
  decimals?: number
  style?: React.CSSProperties
}

export const MetricCounter: React.FC<MetricCounterProps> = ({
  from = 0,
  to,
  startFrame = 8,
  durationInFrames = 40,
  prefix = "",
  suffix = "",
  decimals = 0,
  style,
}) => {
  const frame = useCurrentFrame()
  const progress = interpolate(frame, [startFrame, startFrame + durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })
  // Ease out cubic
  const eased = 1 - Math.pow(1 - progress, 3)
  const val = from + (to - from) * eased

  const formatted = val.toLocaleString("pt-BR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })

  return (
    <span style={style}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}
