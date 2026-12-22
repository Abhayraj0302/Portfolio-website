import { AR_MARK, rectPath } from "@/lib/pixel-glyphs"

const UNIT = 64

const PATH = AR_MARK.rects.map((rect) => rectPath(rect, UNIT)).join("")

/** The "AR" pixel monogram. */
export function ArMark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox={`0 0 ${AR_MARK.width * UNIT} ${AR_MARK.height * UNIT}`}
      aria-hidden
      {...props}
    >
      <path fill="currentColor" d={PATH} />
    </svg>
  )
}
