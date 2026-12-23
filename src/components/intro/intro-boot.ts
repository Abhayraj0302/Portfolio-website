/**
 * Runs before first paint (inlined in <head>). Plays on the home page only,
 * once per session, never with reduced motion. Self-contained: serialised.
 */
export function introBootScript() {
  try {
    const onHome = location.pathname === "/" && !location.hash
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
    const seen = sessionStorage.getItem("intro-seen") === "1"
    if (onHome && !reduced && !seen) {
      document.documentElement.dataset.intro = "play"
    }
  } catch {
    // Storage or matchMedia unavailable: skip the intro.
  }
}
