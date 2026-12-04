import React from "react"
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion"
import { PREMIUM_SPRING } from "./types"

interface CameraRigProps {
  fromScale?: number
  toScale?: number
  fromX?: number
  toX?: number
  fromY?: number
  toY?: number
  fromRotateY?: number
  toRotateY?: number
  fromRotateX?: number
  toRotateX?: number
  durationInFrames?: number
  children: React.ReactNode
}

export const CameraRig: React.FC<CameraRigProps> = ({
  fromScale = 0.94,
  toScale = 1.03,
  fromX = 0,
  toX = 0,
  fromY = 24,
  toY = 0,
  fromRotateY = -5,
  toRotateY = 3,
  fromRotateX = 4,
  toRotateX = 1,
  durationInFrames = 150,
  children,
}) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  const enter = spring({ frame, fps, config: PREMIUM_SPRING })
  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })

  const scale = interpolate(progress, [0, 1], [fromScale, toScale]) * (0.94 + enter * 0.06)
  const x = interpolate(progress, [0, 1], [fromX, toX])
  const y = interpolate(progress, [0, 1], [fromY, toY]) + (1 - enter) * 28
  const rotateY = interpolate(progress, [0, 1], [fromRotateY, toRotateY])
  const rotateX = interpolate(progress, [0, 1], [fromRotateX, toRotateX])

  return (
    <div
      style={{
        perspective: 1500,
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          transform: `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </div>
  )
}
