"use client"

import { useCallback, useState } from "react"
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"

import { LOGOTYPE, rectPath } from "@/lib/pixel-glyphs"
import {
  Dimension,
  DimensionExtensionLine,
  DimensionLine,
} from "@/components/dimension"

// 32-unit glyph grid with a 1-unit margin so 2px strokes are not clipped.
const UNIT = 32
const VIEWBOX_WIDTH = LOGOTYPE.width * UNIT + 2
const VIEWBOX_HEIGHT = LOGOTYPE.height * UNIT + 2

const GLYPHS = LOGOTYPE.rects.map((rect) => rectPath(rect, UNIT, 1)).join("")

/** Hatched "ABHAY RAJ" logotype generated from the pixel grid. */
export function SiteFooterInteractiveLogotype() {
  const shouldReduceMotion = useReducedMotion()

  const gradientX1Raw = useMotionValue(0.5)
  const gradientX1 = useSpring(
    useTransform(gradientX1Raw, [0, 1], [0, VIEWBOX_WIDTH]),
    { stiffness: 150, damping: 25 }
  )

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    gradientX1Raw.set((event.clientX - rect.left) / rect.width)
  }

  const handleMouseLeave = () => {
    if (shouldReduceMotion) return
    gradientX1Raw.set(0.5)
  }

  return (
    <>
      <div className="screen-line-top screen-line-bottom after:z-1 after:bg-foreground/15">
        <div
          className="overflow-hidden"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="flex w-full translate-y-[30%] items-center justify-center">
            <svg
              className="mx-auto block w-4/5 max-w-[76.8rem]"
              viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Abhay Raj"
            >
              <use href="#logotype-glyphs" fill="url(#logotype-hatch)" />
              <use href="#logotype-glyphs" className="stroke-background" strokeWidth="2" />
              <use href="#logotype-glyphs" fill="url(#logotype-gradient)" />
              <use href="#logotype-glyphs" className="stroke-foreground/10" strokeWidth="2" />
              <defs>
                <path id="logotype-glyphs" d={GLYPHS} />

                <pattern
                  id="logotype-hatch"
                  x="1"
                  y="1"
                  width="8"
                  height="8"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    className="stroke-line"
                    strokeWidth="1"
                    d="M-1 1l2 -2M0 8l8 -8M7 9l2 -2"
                  />
                </pattern>

                <motion.linearGradient
                  id="logotype-gradient"
                  x1={gradientX1}
                  y1="1"
                  x2={VIEWBOX_WIDTH / 2}
                  y2={VIEWBOX_HEIGHT - 1}
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0.625" stopColor="var(--foreground)" stopOpacity="0" />
                  <stop offset="1" stopColor="var(--foreground)" />
                </motion.linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        <div
          className="pointer-events-none absolute bottom-0 left-1/2 hidden h-px w-[50%] max-w-full -translate-x-1/2 dark:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(228, 228, 231, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
          }}
          aria-hidden
        />
      </div>

      <LogotypeWidthDimension />
    </>
  )
}

function LogotypeWidthDimension() {
  const [width, setWidth] = useState(VIEWBOX_WIDTH)

  const measureRef = useCallback((node: HTMLDivElement | null) => {
    if (!node) return
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.round(entry.borderBoxSize[0].inlineSize))
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <Dimension
      ref={measureRef}
      className="relative mx-auto h-8 w-4/5 max-w-[76.8rem]"
    >
      <DimensionExtensionLine className="top-1 bottom-0 left-0" />
      <DimensionExtensionLine className="top-1 right-0 bottom-0" />
      <DimensionLine className="absolute inset-x-0 bottom-0">{width}</DimensionLine>
    </Dimension>
  )
}
