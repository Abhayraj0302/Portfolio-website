"use client"

import { useEffect, useId, useRef } from "react"
import type { Transition } from "motion/react"
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"

import { AR_MARK } from "@/lib/pixel-glyphs"
import { metalClickSound } from "@/lib/soundcn/metal-click"
import { useSound } from "@/hooks/soundcn/use-sound"

/*
 * Isometric drawing of the AR monogram, in the spirit of the hatched mark on
 * chanhdai.com. The letter plane lies flat: reading direction runs right-up,
 * rows run right-down, and each piece is extruded downwards by DEPTH cells.
 */

const UNIT = 52
const DEPTH = 0.5
const COS = Math.cos(Math.PI / 6)
const SIN = Math.sin(Math.PI / 6)
const PAD = 24

type Point = [number, number]

// Grid (gx, gy) at height z (in cells, 0 = top face) to screen space.
function project(gx: number, gy: number, z = 0): Point {
  return [(gx + gy) * COS * UNIT, (gy - gx) * SIN * UNIT + z * UNIT]
}

const filled = new Set(AR_MARK.cells.map((c) => `${c.x},${c.y}`))
const isFilled = (x: number, y: number) => filled.has(`${x},${y}`)

const toPath = (points: Point[]) =>
  `M${points.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L")}Z`

// Visible side faces per cell: the -x face (normal points down-left) and the
// +y face (normal points down-right). Far cells are drawn first.
const sideFaces = [...AR_MARK.cells]
  .sort((a, b) => a.y - a.x - (b.y - b.x))
  .flatMap(({ x, y }) => {
    const faces: string[] = []
    if (!isFilled(x - 1, y)) {
      faces.push(
        toPath([
          project(x, y),
          project(x, y + 1),
          project(x, y + 1, DEPTH),
          project(x, y, DEPTH),
        ])
      )
    }
    if (!isFilled(x, y + 1)) {
      faces.push(
        toPath([
          project(x, y + 1),
          project(x + 1, y + 1),
          project(x + 1, y + 1, DEPTH),
          project(x, y + 1, DEPTH),
        ])
      )
    }
    return faces
  })

const topFaces = AR_MARK.rects.map(({ x, y, w, h }) =>
  toPath([project(x, y), project(x + w, y), project(x + w, y + h), project(x, y + h)])
)

const allPoints = AR_MARK.cells.flatMap(({ x, y }) => [
  project(x, y),
  project(x + 1, y),
  project(x + 1, y + 1, DEPTH),
  project(x, y + 1, DEPTH),
])
// Compact, wide cover: the frame is widened to ASPECT around the centred mark.
const ASPECT = 1.8
const contentMinX = Math.min(...allPoints.map((p) => p[0])) - PAD
const contentMaxX = Math.max(...allPoints.map((p) => p[0])) + PAD
const minY = Math.min(...allPoints.map((p) => p[1])) - PAD
const maxY = Math.max(...allPoints.map((p) => p[1])) + PAD / 2
const HEIGHT = maxY - minY
const WIDTH = Math.max(contentMaxX - contentMinX, HEIGHT * ASPECT)
const minX = (contentMinX + contentMaxX - WIDTH) / 2
const maxX = minX + WIDTH

// The topmost vertex carries the 30° angle annotation.
const apex = AR_MARK.cells
  .flatMap(({ x, y }) => [project(x, y), project(x + 1, y)])
  .reduce((best, p) => (p[1] < best[1] || (p[1] === best[1] && p[0] > best[0]) ? p : best))
const ANGLE_RADIUS = 72
const angleEnd: Point = [
  apex[0] + ANGLE_RADIUS * COS,
  apex[1] + ANGLE_RADIUS * SIN,
]
const labelAngle = Math.PI / 12
const angleLabel: Point = [
  apex[0] + (ANGLE_RADIUS + 18) * Math.cos(labelAngle),
  apex[1] + (ANGLE_RADIUS + 18) * Math.sin(labelAngle),
]

// Construction lines along both isometric axes through the centre.
const centre = project(AR_MARK.width / 2, AR_MARK.height / 2, DEPTH / 2)
const AXIS = 2400
const axes: [Point, Point][] = [
  [
    [centre[0] - AXIS * COS, centre[1] + AXIS * SIN],
    [centre[0] + AXIS * COS, centre[1] - AXIS * SIN],
  ],
  [
    [centre[0] - AXIS * COS, centre[1] - AXIS * SIN],
    [centre[0] + AXIS * COS, centre[1] + AXIS * SIN],
  ],
]

const pressTransition: Transition = {
  type: "spring",
  mass: 0.5,
  damping: 18,
  stiffness: 200,
}

export function ArMarkIsometric() {
  const id = useId()
  const ids = {
    hatch: `ar-hatch-${id}`,
    glow: `ar-glow-${id}`,
  }

  const ref = useRef<SVGSVGElement>(null)
  const [play] = useSound(metalClickSound)
  const shouldReduceMotion = useReducedMotion()
  const isInView = useInView(ref, { margin: "80px" })

  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)
  const cx = useSpring(useTransform(mouseX, [0, 1], [minX, maxX]), {
    stiffness: 300,
    damping: 30,
    mass: 0.1,
  })
  const cy = useSpring(useTransform(mouseY, [0, 1], [minY, maxY]), {
    stiffness: 300,
    damping: 30,
    mass: 0.1,
  })

  useEffect(() => {
    if (shouldReduceMotion || !isInView) return
    if (window.matchMedia("(hover: none)").matches) return

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth)
      mouseY.set(e.clientY / window.innerHeight)
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [shouldReduceMotion, isInView, mouseX, mouseY])

  return (
    <motion.svg
      ref={ref}
      className="h-auto w-full touch-manipulation overflow-visible [--pattern:color-mix(in_oklab,var(--foreground)_12%,var(--background))] [--stroke:color-mix(in_oklab,var(--foreground)_16%,var(--background))]"
      viewBox={`${minX.toFixed(2)} ${minY.toFixed(2)} ${WIDTH.toFixed(2)} ${HEIGHT.toFixed(2)}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      initial="normal"
      whileTap="pressed"
      onTap={() => play()}
    >
      <defs>
        <pattern
          id={ids.hatch}
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M-1 1l2 -2M0 10l10 -10M9 11l2 -2"
            stroke="var(--pattern)"
            strokeWidth="1"
          />
        </pattern>

        <motion.radialGradient
          id={ids.glow}
          gradientUnits="userSpaceOnUse"
          cx={cx}
          cy={cy}
          r={UNIT * 4}
        >
          <stop offset="0" stopColor="var(--foreground)" stopOpacity="0.9" />
          <stop offset="1" stopColor="var(--foreground)" stopOpacity="0" />
        </motion.radialGradient>
      </defs>

      <g strokeDasharray="4 6" stroke="var(--stroke)" strokeWidth="1">
        {axes.map(([a, b], index) => (
          <path key={index} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} />
        ))}
      </g>

      <motion.g
        variants={{ normal: { y: 0 }, pressed: { y: UNIT * DEPTH * 0.5 } }}
        transition={pressTransition}
      >
        <g stroke="var(--stroke)" strokeWidth="1" strokeLinejoin="round">
          {sideFaces.map((d, index) => (
            <path key={`s${index}`} d={d} fill="var(--background)" />
          ))}
          {topFaces.map((d, index) => (
            <path key={`t${index}`} d={d} fill={`url(#${ids.hatch})`} />
          ))}
        </g>

        {/* Top faces are never occluded, so only their edges take the
            cursor highlight. */}
        <g stroke={`url(#${ids.glow})`} strokeWidth="1" strokeLinejoin="round">
          {topFaces.map((d, index) => (
            <path key={`g${index}`} d={d} />
          ))}
        </g>
      </motion.g>

      <g className="text-dimension-foreground" stroke="currentColor" strokeWidth="1">
        <path d={`M${apex[0]} ${apex[1]}H${apex[0] + ANGLE_RADIUS + 12}`} />
        <path
          d={`M${apex[0] + ANGLE_RADIUS} ${apex[1]}A${ANGLE_RADIUS} ${ANGLE_RADIUS} 0 0 1 ${angleEnd[0]} ${angleEnd[1]}`}
        />
        <text
          x={angleLabel[0]}
          y={angleLabel[1]}
          fill="currentColor"
          stroke="none"
          className="font-mono text-[13px]"
          dominantBaseline="middle"
        >
          30°
        </text>
      </g>
    </motion.svg>
  )
}
