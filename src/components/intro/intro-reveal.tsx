"use client"

import { useEffect, useLayoutEffect, useState } from "react"
import { animate, motion, useMotionValue, useTransform } from "motion/react"

import { setIntroPhase, useIntroPhase } from "./intro-store"

/*
 * First-visit intro plate, drawn over the real page and measured from it.
 *
 * A faint grid fades in, then the drawing's guides drop in: the column's
 * borders, the content edges inside its padding and the centre line. Rows run
 * across at the header and the profile header, crosshairs mark where they
 * meet, and dimension lines count up to the real pixel sizes. The profile
 * header sits underneath in blocks (BlockReveal); everything else waits under
 * covers. Then the blocks wipe off and the plate clears.
 */

const DRAW = [0.65, 0, 0.35, 1] as const
const OUT = [0.16, 1, 0.3, 1] as const

/**
 * Seconds from the first measurement until the reveal starts: the moment the
 * last row guide finishes running across (0.2s delay + 2 x 0.1s stagger + 1s).
 * The blocks have filled in by then, and the dimension counts finish while
 * the guides are still fading out.
 */
const REVEAL_AT = 1.4
/** Seconds the reveal takes before the plate unmounts */
const REVEAL_FOR = 1.5
/** Hard cap so the intro never holds the page */
const FAILSAFE = 5

const GUIDE = "absolute bg-foreground/20"
const LABEL =
  "relative bg-background px-1.5 font-mono text-[10px] leading-4 text-muted-foreground tabular-nums whitespace-nowrap"

type Frame = {
  outerL: number
  outerR: number
  left: number
  right: number
  pad: number
  headerBottom: number
  top: number
  bottom: number
  avatar?: { x: number; y: number; w: number; h: number }
}

function measure(): Frame | null {
  const hero = document.querySelector<HTMLElement>("[data-intro-hero]")
  const header = document.querySelector("header")
  if (!hero) return null

  const h = hero.getBoundingClientRect()
  const pad = 16 // panels inset their content by p-4
  const avatar = hero
    .querySelector("[data-intro-avatar]")
    ?.getBoundingClientRect()

  return {
    outerL: Math.round(h.left),
    outerR: Math.round(h.right),
    left: Math.round(h.left + pad),
    right: Math.round(h.right - pad),
    pad,
    headerBottom: Math.round(header?.getBoundingClientRect().bottom ?? 0),
    top: Math.round(h.top),
    bottom: Math.round(h.bottom),
    avatar: avatar
      ? {
          x: Math.round(avatar.left),
          y: Math.round(avatar.top),
          w: Math.round(avatar.width),
          h: Math.round(avatar.height),
        }
      : undefined,
  }
}

/** A number that counts up to `to` while its line draws */
function Count({ to, delay }: { to: number; delay: number }) {
  const value = useMotionValue(0)
  const text = useTransform(value, (v) => String(Math.round(v)))

  useLayoutEffect(() => {
    const controls = animate(value, to, { duration: 0.9, delay, ease: OUT })
    return () => controls.stop()
  }, [value, to, delay])

  return <motion.span>{text}</motion.span>
}

const tick = (delay: number, axis: "x" | "y") => ({
  hidden: axis === "x" ? { scaleX: 0 } : { scaleY: 0 },
  show: {
    ...(axis === "x" ? { scaleX: 1 } : { scaleY: 1 }),
    transition: { duration: 0.3, delay },
  },
})

/** Horizontal dimension: end ticks, a line drawn out from the middle, the length counting up */
function HDim({ x, w, y, delay, label }: { x: number; w: number; y: number; delay: number; label?: string }) {
  return (
    <div
      className="absolute flex h-4 items-center justify-center text-foreground/45"
      style={{ left: x, width: w, top: y - 8 }}
    >
      <motion.span variants={tick(delay, "y")} className="absolute left-0 h-3 w-px bg-current" />
      <motion.span
        variants={{
          hidden: { scaleX: 0 },
          show: { scaleX: 1, transition: { duration: 0.9, ease: OUT, delay } },
        }}
        className="absolute inset-x-0 h-px origin-center bg-current"
      />
      <motion.span variants={tick(delay, "y")} className="absolute right-0 h-3 w-px bg-current" />
      <motion.span
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3, delay } } }}
        className={LABEL}
      >
        {label ?? <Count to={w} delay={delay} />}
      </motion.span>
    </div>
  )
}

/** Vertical dimension: the same parts on end */
function VDim({ x, y, h, delay }: { x: number; y: number; h: number; delay: number }) {
  return (
    <div
      className="absolute flex w-4 flex-col items-center justify-center text-foreground/45"
      style={{ left: x - 8, top: y, height: h }}
    >
      <motion.span variants={tick(delay, "x")} className="absolute top-0 h-px w-3 bg-current" />
      <motion.span
        variants={{
          hidden: { scaleY: 0 },
          show: { scaleY: 1, transition: { duration: 0.9, ease: OUT, delay } },
        }}
        className="absolute inset-y-0 w-px origin-center bg-current"
      />
      <motion.span variants={tick(delay, "x")} className="absolute bottom-0 h-px w-3 bg-current" />
      <motion.span
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3, delay } } }}
        className={`${LABEL} px-0! py-1`}
      >
        <Count to={h} delay={delay} />
      </motion.span>
    </div>
  )
}

export function IntroReveal() {
  const phase = useIntroPhase()
  const [frame, setFrame] = useState<Frame | null>(null)
  const playing = phase !== "off"

  // Measure once styled and again when fonts land or the window resizes.
  useEffect(() => {
    if (!playing) return

    // Restored mid-page (reload after scrolling): the hero is off screen.
    if (window.scrollY > 0) {
      setIntroPhase("off")
      return
    }

    const read = () => setFrame(measure())
    const raf = requestAnimationFrame(read)
    document.fonts?.ready.then(read)
    window.addEventListener("resize", read)

    // Scrolling during the plate skips straight to the reveal.
    const skip = () => setIntroPhase("reveal")
    window.addEventListener("scroll", skip, { once: true, passive: true })

    const failsafe = setTimeout(() => setIntroPhase("off"), FAILSAFE * 1000)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", read)
      window.removeEventListener("scroll", skip)
      clearTimeout(failsafe)
    }
  }, [playing])

  // The timeline starts on the first measurement.
  const measured = frame !== null
  useEffect(() => {
    if (!measured || phase !== "play") return
    const timer = setTimeout(() => setIntroPhase("reveal"), REVEAL_AT * 1000)
    return () => clearTimeout(timer)
  }, [measured, phase])

  useEffect(() => {
    if (phase !== "reveal") return
    const timer = setTimeout(() => setIntroPhase("off"), REVEAL_FOR * 1000)
    return () => clearTimeout(timer)
  }, [phase])

  // Until measured, a plain cover keeps the first paint blank. CSS shows it
  // only while <html data-intro="play">, so it is inert on normal visits.
  if (!playing || !frame) {
    return (
      <div
        aria-hidden
        data-intro-cover=""
        className="pointer-events-none fixed inset-0 z-100 hidden bg-background"
      />
    )
  }

  const m = frame
  const mid = Math.round((m.outerL + m.outerR) / 2)
  const cols = [
    { x: m.outerL },
    { x: m.left, faint: true },
    { x: mid, faint: true },
    { x: m.right, faint: true },
    { x: m.outerR },
  ]
  const rows = [m.headerBottom, m.top, m.bottom]
  // Phones have no gutter beside the column: vertical dimensions move inside.
  const gutter = m.outerL >= 40
  const exit = phase === "reveal"

  return (
    <motion.div
      aria-hidden
      initial="hidden"
      animate={exit ? "exit" : "show"}
      className="pointer-events-none fixed inset-0 z-100 overflow-hidden"
    >
      {/* Above and below the profile header stays covered until the reveal */}
      <motion.div
        variants={{
          exit: { opacity: 0, transition: { duration: 0.5, delay: 0.3, ease: "easeOut" } },
        }}
        className="absolute inset-x-0 top-0 bg-background"
        style={{ height: Math.max(0, m.top) }}
      />
      <motion.div
        variants={{
          exit: { opacity: 0, transition: { duration: 0.6, delay: 0.35, ease: "easeOut" } },
        }}
        className="absolute inset-x-0 bottom-0 bg-background"
        style={{ top: m.bottom }}
      />

      <motion.div
        variants={{
          exit: { opacity: 0, transition: { duration: 0.8, delay: 0.45, ease: "easeOut" } },
        }}
        className="absolute inset-0"
      >
        {/* Faint 24px grid aligned to the content edge */}
        <motion.div
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
          }}
          className="absolute inset-0 [--grid:color-mix(in_oklab,var(--foreground)_6%,transparent)] mask-[radial-gradient(ellipse_at_50%_35%,black_30%,transparent_80%)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--grid) 1px, transparent 1px), linear-gradient(to bottom, var(--grid) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            backgroundPosition: `${m.left}px ${m.top}px`,
          }}
        />

        {/* Column guides drop in: borders bright, content edges and centre faint */}
        {cols.map((c, i) => (
          <motion.span
            key={`c${i}`}
            variants={{
              hidden: { scaleY: 0 },
              show: { scaleY: 1, transition: { duration: 0.9, ease: DRAW, delay: 0.05 + i * 0.06 } },
            }}
            className={`${GUIDE} top-0 bottom-0 w-px origin-top ${c.faint ? "bg-foreground/8" : ""}`}
            style={{ left: c.x }}
          />
        ))}

        {/* Then the rows run across */}
        {rows.map((y, i) => (
          <motion.span
            key={`r${i}`}
            variants={{
              hidden: { scaleX: 0 },
              show: { scaleX: 1, transition: { duration: 1, ease: DRAW, delay: 0.2 + i * 0.1 } },
            }}
            className={`${GUIDE} right-0 left-0 h-px origin-left`}
            style={{ top: y }}
          />
        ))}

        {/* Padding bands between the column border and the content, hatched */}
        {[m.outerL, m.right].map((x, i) => (
          <motion.span
            key={`p${i}`}
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { duration: 0.5, delay: 0.55 } },
            }}
            className="absolute [--hatch:color-mix(in_oklab,var(--foreground)_10%,transparent)]"
            style={{
              left: x,
              width: m.pad,
              top: m.top,
              height: m.bottom - m.top,
              backgroundImage:
                "repeating-linear-gradient(45deg, var(--hatch) 0 1px, transparent 1px 6px)",
            }}
          />
        ))}

        {/* Crosshairs where the column borders meet the profile header's rows */}
        {[m.top, m.bottom].flatMap((y, ri) =>
          [m.outerL, m.outerR].map((x, ci) => (
            <motion.span
              key={`x${ri}${ci}`}
              variants={{
                hidden: { opacity: 0, scale: 0.4 },
                show: { opacity: 1, scale: 1, transition: { duration: 0.35, delay: 0.75 + ri * 0.08 } },
              }}
              className="absolute size-2.75 -translate-x-1/2 -translate-y-1/2 text-foreground/60"
              style={{ left: x, top: y }}
            >
              <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current" />
              <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
            </motion.span>
          ))
        )}

        {/* The lengths, each counting up to its real value */}
        <HDim x={m.outerL} w={m.outerR - m.outerL} y={m.top - 22} delay={0.45} />
        <HDim x={m.outerL} w={m.pad} y={m.bottom + 18} delay={0.7} label={String(m.pad)} />
        <HDim x={m.right} w={m.pad} y={m.bottom + 18} delay={0.75} label={String(m.pad)} />
        {m.top - m.headerBottom > 40 && (
          <VDim
            x={gutter ? m.outerL - 20 : m.left + 10}
            y={m.headerBottom}
            h={m.top - m.headerBottom}
            delay={0.55}
          />
        )}
        <VDim
          x={gutter ? m.outerR + 20 : m.right - 10}
          y={m.top}
          h={m.bottom - m.top}
          delay={0.65}
        />
        {m.avatar && gutter && (
          <HDim
            x={m.avatar.x}
            w={m.avatar.w}
            y={m.avatar.y - 14}
            delay={0.8}
          />
        )}
      </motion.div>
    </motion.div>
  )
}
