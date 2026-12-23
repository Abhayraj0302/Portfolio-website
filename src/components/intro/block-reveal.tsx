"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

import { useIntroPhase } from "./intro-store"

type Rect = { x: number; y: number; w: number; h: number }

const DRAW = [0.65, 0, 0.35, 1] as const

/** One rectangle per rendered line of text, from the text's own line boxes. */
function measureLines(el: HTMLElement): Rect[] {
  const base = el.getBoundingClientRect()
  const range = document.createRange()
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  const lines: Rect[] = []

  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent?.trim()) continue
    range.selectNodeContents(node)
    for (const r of Array.from(range.getClientRects())) {
      if (r.width < 1 || r.height < 1) continue
      const x = r.left - base.left
      const y = r.top - base.top
      const centre = y + r.height / 2
      const line = lines.find(
        (l) => Math.abs(l.y + l.h / 2 - centre) < Math.max(l.h, r.height) / 2
      )
      if (line) {
        const right = Math.max(line.x + line.w, x + r.width)
        const bottom = Math.max(line.y + line.h, y + r.height)
        line.x = Math.min(line.x, x)
        line.y = Math.min(line.y, y)
        line.w = right - line.x
        line.h = bottom - line.y
      } else {
        lines.push({ x, y, w: r.width, h: r.height })
      }
    }
  }

  return lines
}

/**
 * Covers its content with flat blocks during the first-visit intro: they fill
 * in line by line, then wipe off left to right when the intro reveals. Outside
 * the intro it renders its children untouched (the blocks never mount).
 */
export function BlockReveal({
  as: Tag = "div",
  box = false,
  delay = 0,
  className,
  contentClassName,
  children,
}: {
  as?: "div" | "span"
  /** One block over the whole element (images) instead of one per line */
  box?: boolean
  /** Seconds before this element's blocks start wiping */
  delay?: number
  className?: string
  contentClassName?: string
  children: React.ReactNode
}) {
  const phase = useIntroPhase()
  const ref = useRef<HTMLElement>(null)
  const [rects, setRects] = useState<Rect[]>([])
  const active = phase !== "off"

  useEffect(() => {
    const el = ref.current
    if (!active || !el) return

    const read = () =>
      setRects(
        box
          ? [{ x: 0, y: 0, w: el.offsetWidth, h: el.offsetHeight }]
          : measureLines(el)
      )

    const raf = requestAnimationFrame(read)
    document.fonts?.ready.then(read)
    const observer = new ResizeObserver(() => requestAnimationFrame(read))
    observer.observe(el)

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [active, box])

  return (
    <Tag
      ref={ref as React.Ref<never>}
      data-intro-block=""
      className={cn("relative block", className)}
    >
      {/* Hidden by CSS while the intro plays (opacity keeps the layout we
          measure), then shown under the blocks as they wipe off. */}
      <Tag data-intro-content="" className={cn("block", contentClassName)}>
        {children}
      </Tag>

      {active &&
        rects.map((r, i) => (
          <motion.span
            key={i}
            aria-hidden
            className={cn(
              "pointer-events-none absolute z-10 bg-accent",
              box ? "rounded-[inherit]" : "rounded-[3px]"
            )}
            style={{
              left: r.x,
              top: r.y + (box ? 0 : 1),
              width: r.w,
              height: r.h - (box ? 0 : 2),
            }}
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={phase === "reveal" ? "open" : "blocked"}
            variants={{
              // Fill in quickly, line by line, like a pen filling a box
              blocked: {
                clipPath: "inset(0 0% 0 0%)",
                transition: { duration: 0.45, ease: DRAW, delay: 0.3 + i * 0.06 },
              },
              // Then wipe off left to right over the real text
              open: {
                clipPath: "inset(0 0% 0 100%)",
                transition: { duration: 0.6, ease: DRAW, delay: delay + i * 0.08 },
              },
            }}
          />
        ))}
    </Tag>
  )
}
