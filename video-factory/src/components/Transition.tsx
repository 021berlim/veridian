import React from "react"
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion"

interface TransitionProps {
  durationInFrames: number
  type?: "zoom-fade" | "slide-left" | "fade"
  children: React.ReactNode
}

export const Transition: React.FC<TransitionProps> = ({
  durationInFrames,
  type = "zoom-fade",
  children,
}) => {
  const frame = useCurrentFrame()
  const enter = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })
  const exit = interpolate(frame, [durationInFrames - 12, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })
  const opacity = Math.min(enter, exit)

  let transform = "none"
  if (type === "zoom-fade") {
    const scale = 0.96 + enter * 0.04
    transform = `scale(${scale})`
  } else if (type === "slide-left") {
    const tx = (1 - enter) * 60
    transform = `translateX(${tx}px)`
  }

  return (
    <AbsoluteFill style={{ opacity, transform }}>
      {children}
    </AbsoluteFill>
  )
}
