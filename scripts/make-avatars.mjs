// Builds the profile pictures:
//   public/images/avatar-portrait.webp  colour illustration (dark theme)
//   public/images/avatar-line.webp      line drawing (light theme)
// Usage: node scripts/make-avatars.mjs [portrait.jpg] [line-drawing.jpg]
import { join } from "node:path"
import sharp from "sharp"

const root = new URL("..", import.meta.url).pathname
const portrait = process.argv[2] ?? join(root, "docs/image_5d2c91a3.jpg")
const lineDrawing = process.argv[3] ?? join(root, "docs/image_f894ef4d.jpg")
const SIZE = 320

async function squareCrop(input) {
  const { width, height } = await sharp(input).metadata()
  const side = Math.min(width, height)
  return { left: Math.round((width - side) / 2), top: 0, width: side, height: side }
}

await sharp(portrait)
  .rotate()
  .extract(await squareCrop(portrait))
  .resize(SIZE, SIZE)
  .webp({ quality: 88 })
  .toFile(join(root, "public/images/avatar-portrait.webp"))

// The line drawing comes with its own circular frame (inner edge at about
// 30–992px on the 1024px source). Crop just inside it so the site's own ring
// is the only one shown.
await sharp(lineDrawing)
  .rotate()
  .extract({ left: 33, top: 33, width: 957, height: 957 })
  .resize(SIZE, SIZE)
  .webp({ quality: 90 })
  .toFile(join(root, "public/images/avatar-line.webp"))

console.log("avatars written")
