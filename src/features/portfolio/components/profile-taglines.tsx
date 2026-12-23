"use client"

import { useRef } from "react"
import { useInView, usePageInView } from "motion/react"

import { BlockReveal } from "@/components/intro/block-reveal"
import { useIntroPhase } from "@/components/intro/intro-store"
import { TextSwap } from "@/components/text-swap"

export function ProfileTaglines({
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "ref"> & {
  children: string[]
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isPageInView = usePageInView()
  const isInView = useInView(ref)
  const introPhase = useIntroPhase()

  return (
    <div ref={ref} {...props}>
      <BlockReveal delay={0.1}>
        <TextSwap
          className="font-mono text-sm text-balance text-muted-foreground"
          interval={3}
          // Hold the first tagline still while the intro measures it
          play={isPageInView && isInView && introPhase === "off"}
        >
          {children}
        </TextSwap>
      </BlockReveal>
    </div>
  )
}
