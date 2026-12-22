/**
 * Pixel-grid lettering for the "AR" brand: the header mark, the isometric hero
 * mark and the footer logotype are all generated from these bitmaps, so the
 * three always agree.
 *
 * A bitmap is a list of rows; `#` is a filled cell and any other character is
 * empty. Cells are decomposed into rectangles ("pieces"): vertical stems first,
 * then horizontal runs. Pieces keep visible seams between them, the same way
 * the blocks of a technical drawing do.
 */

export type Cell = { x: number; y: number }

export type Rect = { x: number; y: number; w: number; h: number }

export type Glyph = {
  width: number
  height: number
  cells: Cell[]
  rects: Rect[]
}

export function parseBitmap(rows: string[]): boolean[][] {
  const width = Math.max(...rows.map((row) => row.length))
  return rows.map((row) =>
    Array.from({ length: width }, (_, x) => row[x] === "#")
  )
}

/** Vertical stems (2+ cells) first, then the remaining cells as row runs. */
export function decompose(grid: boolean[][]): Rect[] {
  const height = grid.length
  const width = grid[0]?.length ?? 0
  const used = grid.map((row) => row.map(() => false))
  const rects: Rect[] = []

  for (let x = 0; x < width; x++) {
    let y = 0
    while (y < height) {
      if (!grid[y][x]) {
        y++
        continue
      }
      let end = y
      while (end + 1 < height && grid[end + 1][x]) end++
      const length = end - y + 1
      if (length >= 2) {
        rects.push({ x, y, w: 1, h: length })
        for (let i = y; i <= end; i++) used[i][x] = true
      }
      y = end + 1
    }
  }

  for (let y = 0; y < height; y++) {
    let x = 0
    while (x < width) {
      if (!grid[y][x] || used[y][x]) {
        x++
        continue
      }
      let end = x
      while (end + 1 < width && grid[y][end + 1] && !used[y][end + 1]) end++
      rects.push({ x, y, w: end - x + 1, h: 1 })
      for (let i = x; i <= end; i++) used[y][i] = true
      x = end + 1
    }
  }

  return rects
}

export function buildGlyph(rows: string[]): Glyph {
  const grid = parseBitmap(rows)
  const cells: Cell[] = []
  grid.forEach((row, y) =>
    row.forEach((filled, x) => {
      if (filled) cells.push({ x, y })
    })
  )
  return {
    width: grid[0]?.length ?? 0,
    height: grid.length,
    cells,
    rects: decompose(grid),
  }
}

/** "AR" monogram on a 9×4 grid (A, one column of air, R). */
export const AR_MARK = buildGlyph([
  ".##.." + "###.",
  "#..#." + "#..#",
  "####." + "###.",
  "#..#." + "#..#",
])

/** Logotype letters on an 8-row grid. */
const LETTERS: Record<string, string[]> = {
  A: [".##.", "#..#", "#..#", "#..#", "####", "#..#", "#..#", "#..#"],
  B: ["###.", "#..#", "#..#", "###.", "#..#", "#..#", "#..#", "###."],
  H: ["#..#", "#..#", "#..#", "####", "#..#", "#..#", "#..#", "#..#"],
  Y: ["#..#", "#..#", "#..#", ".##.", ".##.", ".##.", ".##.", ".##."],
  R: ["###.", "#..#", "#..#", "###.", "#.#.", "#..#", "#..#", "#..#"],
  J: ["####", "...#", "...#", "...#", "...#", "#..#", "#..#", ".##."],
  " ": ["..", "..", "..", "..", "..", "..", "..", ".."],
}

/** Joins letters with one empty column between them. */
export function buildWord(word: string): Glyph {
  const rows = Array.from({ length: 8 }, () => "")
  ;[...word.toUpperCase()].forEach((char, index) => {
    const letter = LETTERS[char] ?? LETTERS[" "]
    letter.forEach((row, y) => {
      rows[y] += (index > 0 ? "." : "") + row
    })
  })
  return buildGlyph(rows)
}

export const LOGOTYPE = buildWord("Abhay Raj")

export function rectPath(rect: Rect, unit: number, offset = 0) {
  const x = rect.x * unit + offset
  const y = rect.y * unit + offset
  const w = rect.w * unit
  const h = rect.h * unit
  return `M${x} ${y}h${w}v${h}h${-w}Z`
}
