import { flushSync } from "react-dom"

/*
 * Circular theme reveal with the View Transitions API.
 *
 * The "circle" variant of Magic UI's Animated Theme Toggler
 * (https://magicui.design/docs/components/animated-theme-toggler, MIT),
 * reduced to a function so the site's existing toggle button can trigger it.
 * See THIRD_PARTY_NOTICES.md.
 */

type ThemeName = "light" | "dark"

let isTransitioning = false

/**
 * Coordinates are percentages of the snapshot box: Chrome can render absolute
 * px clip-paths on ::view-transition-new(root) unscaled at fractional display
 * scales for the first transition after load.
 */
function circleClipPaths(x: number, y: number, width: number, height: number) {
  const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
  const at = `${(x / width) * 100}% ${(y / height) * 100}%`
  // circle() percentage radii resolve against hypot(w, h) / sqrt(2).
  const r = (radius / (Math.hypot(width, height) / Math.SQRT2)) * 100
  return [`circle(0% at ${at})`, `circle(${r}% at ${at})`]
}

/**
 * Switches to `theme`, revealing it through a circle that grows from the
 * centre of `origin`. `apply` must perform the theme change (e.g. next-themes'
 * setTheme); it runs inside the transition so the snapshot shows the new
 * theme. Falls back to an instant switch without View Transitions support or
 * with reduced motion.
 */
export function startThemeTransition(
  theme: ThemeName,
  apply: () => void,
  { origin, duration = 500 }: { origin?: Element | null; duration?: number } = {}
) {
  const root = document.documentElement

  // next-themes applies its class from an effect; set it directly too, so
  // the "after" snapshot is the new theme no matter when that effect runs.
  const applyNow = () => {
    root.classList.remove("light", "dark")
    root.classList.add(theme)
    root.style.colorScheme = theme
    flushSync(apply)
  }

  const width = window.innerWidth
  const height = window.innerHeight
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches

  if (
    reducedMotion ||
    typeof document.startViewTransition !== "function" ||
    width <= 0 ||
    height <= 0
  ) {
    applyNow()
    return
  }

  // A second click mid-reveal would snapshot a half-revealed page.
  if (isTransitioning) return

  const rect = origin?.getBoundingClientRect()
  const x = rect ? rect.left + rect.width / 2 : width / 2
  const y = rect ? rect.top + rect.height / 2 : height / 2
  const clipPath = circleClipPaths(x, y, width, height)

  isTransitioning = true
  root.dataset.themeTransition = "active"
  root.style.setProperty("--theme-transition-duration", `${duration}ms`)
  // Pin the collapsed circle in CSS so Firefox never paints the new theme
  // unclipped between the snapshot and the JS animation below.
  root.style.setProperty("--theme-transition-clip-from", clipPath[0])

  const cleanup = () => {
    isTransitioning = false
    delete root.dataset.themeTransition
    root.style.removeProperty("--theme-transition-duration")
    root.style.removeProperty("--theme-transition-clip-from")
  }

  let transition: ViewTransition
  try {
    transition = document.startViewTransition(applyNow)
  } catch {
    cleanup()
    applyNow()
    return
  }

  transition.finished.finally(cleanup).catch(() => {})
  transition.ready
    .then(() => {
      root.animate(
        { clipPath },
        {
          duration,
          easing: "ease-in-out",
          fill: "forwards",
          pseudoElement: "::view-transition-new(root)",
        }
      )
    })
    .catch(() => {})
}
