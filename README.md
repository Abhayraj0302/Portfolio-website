# Abhay Raj Yadav, portfolio

Personal portfolio built with Next.js 16, Tailwind CSS v4, Base UI and Motion.

```bash
npx pnpm@10 install
npx pnpm@10 dev          # http://localhost:3000
npx pnpm@10 build
```

- Content lives in `src/features/portfolio/data/` (source of truth: `docs/ABOUT_ME.md`).
  Missing details are marked `PLACEHOLDER` there; empty fields hide their row.
- Avatars: `node scripts/make-avatars.mjs [portrait.jpg] [line-drawing.jpg]` writes `public/images/avatar-portrait.webp` (dark) and `avatar-line.webp` (light).
- Favicon: `node scripts/make-icon.mjs`.

Design adapted from chanhdai.com (MIT); see `THIRD_PARTY_NOTICES.md`.
