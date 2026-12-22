// Writes public/icon.svg from the AR pixel mark (same bitmap as src/lib/pixel-glyphs.ts).
import { writeFileSync } from "node:fs"

const rows = [".##..###.", "#..#.#..#", "####.###.", "#..#.#..#"]
const U = 6
const W = rows[0].length * U
const H = rows.length * U
const pad = (W - H) / 2
let d = ""
rows.forEach((row, y) =>
  [...row].forEach((c, x) => {
    if (c === "#") d += `M${x * U} ${y * U + pad}h${U}v${U}h-${U}Z`
  })
)
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 ${W + 12} ${W + 12}"><style>path{fill:#09090b}@media (prefers-color-scheme:dark){path{fill:#fafafa}}</style><path d="${d}"/></svg>\n`
writeFileSync(new URL("../public/icon.svg", import.meta.url), svg)
