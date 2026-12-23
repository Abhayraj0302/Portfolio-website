"use client"

import { useSyncExternalStore } from "react"

/**
 * First-visit intro state, kept on `<html data-intro>` so CSS can react to it
 * before React hydrates:
 *   "play"   the plate draws; hero text is hidden under blocks
 *   "reveal" blocks wipe off, covers and guides fade out
 *   (unset)  normal page
 */
export type IntroPhase = "off" | "play" | "reveal"

export const INTRO_SEEN_KEY = "intro-seen"

const listeners = new Set<() => void>()

function read(): IntroPhase {
  const value = document.documentElement.dataset.intro
  return value === "play" || value === "reveal" ? value : "off"
}

export function setIntroPhase(phase: IntroPhase) {
  const root = document.documentElement
  if (phase === "off") {
    delete root.dataset.intro
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, "1")
    } catch {
      // Private mode: the intro may play again next load, which is fine.
    }
  } else {
    root.dataset.intro = phase
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useIntroPhase(): IntroPhase {
  // The server, and the hydration pass, always see "off" so markup matches.
  return useSyncExternalStore(subscribe, read, () => "off")
}
