# Reference Website Analysis: chanhdai.com (Phase 1)

> **Source:** `/Users/abhayraj/projects/chanhdai.com` (read-only). Analysed 2026-12-21 at git HEAD `74ad65f1` ("Merge pull request #1671 from ncdai/staging", 4,482 commits). Upstream: https://github.com/ncdai/chanhdai.com.
> **Live site:** https://chanhdai.com/. The served HTML was downloaded once and compared with the source (§16). The live site sends **Markdown instead of HTML** to clients whose `Accept` header asks for `text/markdown` (see `next.config.ts`), so the HTML has to be requested with a browser-like `Accept: text/html`.
> **Method:** static reading of the source, config and asset files, plus the 7 screenshots in `docs/sections/` and the downloaded live HTML. The site was **not** run or built: there is no `node_modules` in the reference, and installing or building inside it is out of scope. Anything that only shows at runtime and was not visible in a screenshot is marked *(unverified at runtime)*.
> **Personal data:** every name, link, number and claim quoted below belongs to the original owner (Nguyen Chanh Dai, "ncdai"). They are quoted only so we know what to replace, and **none of them may appear in our portfolio**. The owner's `TRADEMARK.md` makes this a licence condition too (§19.1).
> **Document status:** the formatting follows an earlier analysis of a different reference (`My-Portfolio-`). The owner has since deleted that file, so **this is the only reference analysis in the project**.

---

## 1. Overview

- **What it is:** a **Next.js 16 (App Router) portfolio, blog and shadcn component registry** in one app. The `package.json` description reads "A pixel-perfect dev portfolio and shadcn registry."
- **Visual identity:** a **technical-drawing / CAD-blueprint aesthetic** on a strictly monochrome zinc palette:
  - one **768px column** (`md:max-w-3xl`) framed by vertical hairlines (`border-x border-x-line`)
  - **full-bleed horizontal hairlines** that run edge to edge of the viewport (`screen-line-top/bottom` utilities)
  - **45° hatched "stripe" bands** as section separators (`stripe-divider`)
  - **dimension annotations** like an engineering drawing: "768" above the column, "Ø160" beside the avatar, "1280" under the footer logotype, a "30°" angle on the isometric mark
  - **handwritten margin notes** in a handwriting font ("follows your cursor / click for a sound", "follow me", "big thanks") with hand-drawn arrows
  - **square corners almost everywhere** ("eink" buttons, tags, icon tiles); only the avatar is round
  - **mono type** for data (overview rows, tags, footer values)
- **Theme:** **light and dark** are both first-class. Default is `system`, persisted in `localStorage.theme`. All 7 screenshots show **dark**.
- **Home page:** one long page of stacked "panels" (§7). There is no single-page hash routing; every other page is a real Next.js route.
- **Personality layer:** sounds (a metal click on the logo, a soft click on the theme toggle, "tiks" success sounds on copy), mobile haptics, many keyboard shortcuts (§10.4), a pronounce-my-name button, a live local clock, and a time-of-day greeting.

---

## 2. Technology stack

| Concern | What is used | Notes |
|---|---|---|
| Framework | **Next.js `16.5.3`** (App Router, `typedRoutes: true`, `reactStrictMode`) + **React `19.3.1`** | Server components by default; client components marked `"use client"`. |
| Language | **TypeScript `6.0.3`**, strict | `@total-typescript/ts-reset` via `reset.d.ts`. |
| Package manager | **pnpm** (`packageManager: pnpm@12.4.2`, `engines.node >=22.x`) | **Bun** runs the scripts in `src/scripts/*.mts` (`registry:build`, `capture`, `numbers:sync`, …). `.nvmrc` pins Node. |
| Styling | **Tailwind CSS v4 `4.3.5`** via `@tailwindcss/postcss` (`postcss.config.mjs`) | CSS-first config in `src/styles/globals.css` (`@theme inline`, `@utility`, `@custom-variant`). **No `tailwind.config.*`.** |
| Component system | **shadcn/ui** (`shadcn@4.23.0`, style `base-nova`, baseColor `zinc`) on **Base UI** (`@base-ui/react@1.10.0`), not Radix | `components.json` also lists third-party registries (`@kibo-ui`, `@react-bits`, `@soundcn`, `@bklit`, `@shadcncraft`). |
| CSS add-ons | `tw-animate-css` (enter/exit keyframes), `@tailwindcss/typography` (`prose-*`), `shadcn/tailwind.css` | Plus a vendored **shadcn "typeset"** stylesheet (`src/styles/typeset.css`, 499 lines). |
| Animation | **Motion** (`motion@13.4.0`, `motion/react`) | Springs, `AnimatePresence`, `useInView`, `usePageInView`, `useReducedMotion`. |
| Text morph | `torph` | Rolling digits in the live clock (`useTextMorph`). |
| Icons | **Hugeicons** (`@hugeicons/react` + `core-free-icons`), **lucide-react**, **Tabler** (`@tabler/icons-react`, copy-button states), plus hand-written brand SVGs in `src/components/icons.tsx` | Stroke width is almost always `1.75`. |
| Theming | `next-themes` (`attribute="class"`, `defaultTheme="system"`, `storageKey="theme"`, `disableTransitionOnChange`) | Plus an inline pre-paint script for `<meta name="theme-color">` and an `os-macos` class. |
| State | `jotai` (global), `nuqs` (URL query state) | |
| Command palette | `cmdk` (`src/components/command-menu.tsx`, 767 lines) | ⌘K / Ctrl+K. |
| Hotkeys | `react-hotkeys-hook` | §10.4. |
| Route progress | `@bprogress/next` (2px bar, `color: var(--foreground)`, 500ms delay, no spinner) | |
| Content | MDX via `next-mdx-remote` + `fumadocs-core`; `react-markdown` + `remark-gfm` + `rehype-raw` for inline Markdown in data | Code highlighting: `shiki` + `rehype-pretty-code`. |
| Charts / data | `d3-*` (contribution graph, insights), `date-fns`, `@date-fns/tz` | |
| Sound / haptics | `@rexa-developer/tiks` (`useTiks().success()`), soundcn hooks (`src/hooks/soundcn`), `web-haptics`, `src/registry/lib/haptic` | |
| Analytics | **OpenPanel** (`@openpanel/web`, `src/lib/openpanel.ts`, typed events in `src/lib/events.ts`) | Credits in the footer. |
| Ads | Carbon Ads (`src/config/ads.ts`), **off unless env vars are set** | One `carbon` mention exists in the live home HTML *(placement not inspected)*. |
| Consent | `@c15t/nextjs` | `consent-manager` registry component. |
| Fonts | `geist` package (Geist Sans / Mono / Serif) + local `DaiViet-Regular.woff2` (handwriting, OFL 1.1) + local `ChicagoKare` (iPod only, lazy) | §4.2. |
| Testing / quality | Vitest, ESLint 9 (`eslint-config-next`, `better-tailwindcss`), Prettier (+ import and Tailwind sorting), husky + lint-staged | |
| Hosting | **Vercel** (footer "Deployed on ▲") | Build info comes from `VERCEL_ENV` / `VERCEL_GIT_COMMIT_SHA`. |
| External data | GitHub REST API (star count, `GITHUB_API_TOKEN`), `github-contributions-api.jogruber.de/v4` (contribution graph), `assets.chanhdai.com` (Cloudflare R2 CDN for images, audio and video) | Cached with `unstable_cache`, revalidated daily. |

**Not needed for a personal portfolio** (they exist to run the registry or the business): Puppeteer capture scripts, the R2 upload scripts, the Carbon Ads, the Discord feedback webhook, the iPod Classic component, `p5` (the "Daikanoid" 404 game), and `@shadcncraft` licence headers.

---

## 3. Folder structure

```text
src/
  app/
    layout.tsx                 root: fonts, theme-color script, JSON-LD WebSite, <Providers>, NuqsAdapter
    (app)/                     everything with the site chrome
      layout.tsx               SiteHeader + <main px-2> + SiteFooterCad + mobile bottom fade + SiteBottomNav + ScrollToTop
      app-layout-root.tsx      sets data-layout="wide" for the (wide) group
      page.tsx                 HOME: the ordered list of portfolio panels
      (pages)/                 768px pages with pt-12: blog, bookmarks, components, craft, font, insights, sponsors, testimonials, timeline
      (docs)/                  blog/[slug], components/[slug] (MDX documents) with an h-12 framed spacer
      (wide)/                  blocks list and viewer, components/showcase (container width)
    (llms)/                    llms.txt and *.md mirrors of every section (about.md, experience.md, …)
    (rss)/                     RSS feeds for blog, components, blocks
    (preview)/                 iframe previews for registry items
    og/                        dynamic Open Graph images (domain, font, simple)
    vcard/route.ts             downloadable vCard
    robots.ts, sitemap.ts, manifest.webmanifest, not-found.tsx
  components/                  site chrome and shared pieces (site-header, site-footer-cad, nav*, theme-toggle, command-menu, dimension, …)
  components/ui/               shadcn/Base UI primitives (button, tag, icon-tile, tooltip, collapsible, kbd, separator, toast, …)
  components/animated-icons/   Motion icons (volume, chevron-down, sun, moon, …)
  config/                      site.ts (nav, theme colours, social), json-ld.ts, registry.ts, ads.ts
  features/
    portfolio/                 HOME SECTIONS: components/, data/ (content), types/
    blog/, doc/                MDX content (doc/content/blog, doc/content/components) and rendering
    blocks/, sponsor/, bookmark/, craft/, font/
  registry/                    the published shadcn registry: components/, blocks/, hooks/, lib/, examples/ (+ generated __index__)
  hooks/, lib/, utils/         use-is-scrolled, use-media-query, use-meta-color; fonts.ts, events.ts, build-info.ts; format, copy, url, string
  styles/                      globals.css, typeset.css, scroll-fade-effect.css, marquee.css, cover-flow.css, style-preview.css
  assets/fonts/                DaiViet-Regular.woff2/.otf, ChicagoKare, Geist TTFs (for OG images)
public/r/                      generated registry JSON (never edit)
```

**The content model is clean and modular**, which helps a lot with replication:
- All home-page content lives in `src/features/portfolio/data/*.ts(x)`, typed by `src/features/portfolio/types/*.ts`.
- `USER` (`data/user.ts`) is the single source for name, bio, taglines, location, timezone, encoded email and phone, avatars, OG media and keywords. `SITE_INFO`, metadata and JSON-LD all derive from it.
- `SOCIAL` (`data/social-links.ts`) is the single source for social profiles; icons are bound separately in `components/social-link-icons.tsx`.
- Some owner identity is still **hard-coded outside the data layer**: `SITE_TITLE = "chanhdai.com"` and `INSPIRED_BY` in `site-footer-cad.tsx`; `SOURCE_CODE_GITHUB_REPO` and `SPONSORSHIP_URL` in `config/site.ts`; `authors` and `creator: "ncdai"` in `app/layout.tsx`; favicon URLs on `assets.chanhdai.com`; the mark, wordmark, isometric mark and signature components; and `<link rel="me" href="https://portfolios.here/chanh-dai">` in `page.tsx`.

---

## 4. Design system

### 4.1 Colour

All colours are CSS variables in `src/styles/globals.css`, declared in **OKLCH** and mapped to Tailwind tokens through `@theme inline`. The palette is **Tailwind zinc** with exactly one accent (blue), used for "info" dots.

| Token | Light (`:root`) | Dark (`.dark`) | Used for |
|---|---|---|---|
| `--background` | white `oklch(1 0 0)` | zinc-950 `oklch(0.141 0.005 285.823)` ≈ `#09090b` | page, header, footer cells |
| `--foreground` | zinc-950 | zinc-50 `oklch(0.985 0 0)` ≈ `#fafafa` | text, eink borders (light), tooltip background |
| `--muted-foreground` | zinc-500 | zinc-400 `oklch(0.705 0.015 286.067)` | secondary text, nav links, meta rows, icons |
| `--muted` / `--accent` / `--secondary` | zinc-100 | zinc-800 | hover fills |
| `--accent-muted` | `color-mix(accent 50%, transparent)` | `color-mix(accent 20%, transparent)` | **the row hover fill** (projects, positions, components, testimonials) |
| `--border` | zinc-200 | zinc-800 | default borders, timeline connector lines |
| **`--line`** | `color-mix(in oklab, var(--border) 64%, var(--background))` | same formula, using the dark values (declared once on `:root`; `.dark` sits on the same `<html>` element, so it resolves against the dark variables) | **every frame hairline, screen line, stripe and dashed divider**. This token defines the look. |
| `--card` / `--popover` / `--surface` | white / zinc-50 | zinc-900 | popovers, code figures |
| `--ring` | zinc-400 | zinc-500 | focus rings (`ring-3 ring-ring/50`) |
| `--info` | `oklch(0.623 0.214 259.815)` (blue) | same | "current employer" ping dot, "new/updated" dots |
| `--link` | blue-700 | blue-500 | prose links *(rarely used on home)* |
| `--success` / `--destructive` | green-500 / red-600 | green-500 / red-700 | toasts, errors |
| `--dimension` / `--dimension-foreground` | zinc-400 mixed 60% into background / zinc-400 | zinc-700 mixed 80% / zinc-700 | dimension lines and their labels |
| `--selection` / `--selection-foreground` | zinc-950 / zinc-50 | zinc-50 / zinc-950 | `::selection` is **inverted** |
| `--chart-1…5` | greys | greys | contribution levels use `muted-foreground` at 5/20/40/60/80% |

- **Handwritten notes and the footer signature** are the only coloured text: `text-blue-900` in light mode, `text-muted-foreground` (or `foreground` for the signature) in dark mode.
- **Meta theme colours:** `META_THEME_COLORS = { light: "#ffffff", dark: "#09090b" }` (`config/site.ts`). The live HTML ships `#ffffff`, and the inline script swaps it before paint for dark users.
- **Grayscale-until-hover** is a rule across the site. Company logos, testimonial avatars and emoji, and blog cover images are `grayscale` and regain colour on hover (`transition-[filter] duration-300 ease-[cubic-bezier(0.42,0,0.58,1)]`).
- **Scrollbar:** 5px, thumb `var(--border)`, radius 5px, transparent track; `scrollbar-width: thin` for Firefox.

### 4.2 Typography

- **Families** (`src/lib/fonts.ts`; CSS variables are set on `<html>`):
  - `--font-sans` → **Geist Sans** (body, headings; `--font-heading` = sans)
  - `--font-mono` → **Geist Mono**, with `font-feature-settings: "ss01", "zero"` (slashed zero, alternate glyphs)
  - `--font-serif` → **Geist Serif** (testimonial quotes)
  - `--font-handwritten` → **DaiViet** (local woff2, SIL OFL 1.1, by the owner; margin notes)
  - `--font-chicago-kare` → iPod component only, `preload: false`
- **Body:** browser default 16px, `antialiased`, `text-rendering: optimizeLegibility`, `font-synthesis-weight: none`.
- **Weights:** effectively **400 and 500 only**. Headings are `font-medium`; `font-semibold` and `font-bold` do not appear on the home page.
- **Tracking:** headings use `tracking-tight`; uppercase labels use `tracking-wide` / `tracking-wider`.

**Role scale (from the components):**

| Role | Classes | ≈ px | Where |
|---|---|---|---|
| Profile name (h1) | `text-3xl/none font-medium tracking-tight` | 30 / 30 | `profile-header.tsx` |
| Panel title (h2) | `font-heading text-3xl font-medium tracking-tight text-balance` | 30 / 36 | `PanelTitle` in `panel.tsx` |
| Panel count superscript | `text-sm font-medium text-muted-foreground`, `top-[-0.75em] ml-1` | 14 | `PanelTitleSup`, e.g. "Projects ⁽⁶⁾" |
| Inner page title | `text-4xl font-medium tracking-tight` | 36 | `PageHeadingTitle` |
| Company name (h3) | `text-xl/6 font-medium` | 20 / 24 | `experience-item.tsx` |
| Row title (position, school, project, award) | `text-base font-medium` / `leading-snug` | 16 | position, education, project and recognition items |
| Blog card title | `text-lg/snug font-medium` | 18 | `post-item.tsx` |
| Body / About bullets | `.typeset` with `--typeset-size: 1em`, `--typeset-leading: 1.75` | 16 / 28 | `hello.tsx` |
| Description prose in rows | `.typeset-description`: 15px / 1.6 | 15 / 24 | experience, education, projects |
| Meta rows | `text-sm text-muted-foreground` | 14 | dates, type, duration, location |
| Data rows (overview) | `font-mono text-sm` | 14 | `IntroItem` |
| Taglines | `font-mono text-sm text-muted-foreground` | 14 | `ProfileTaglines` |
| Nav links | `text-sm font-medium tracking-wide text-muted-foreground` | 14 | `nav.tsx` |
| Tags / chips | `font-mono text-xs` | 12 | `Tag`, tech-stack badges |
| Uppercase band labels | `text-sm/none font-medium tracking-wide uppercase text-muted-foreground` | 14 | "PROUDLY SUPPORTED BY", "TRUSTED BY…", "GROWING WITH…" |
| Footer field labels | `text-[0.625rem]/4 font-medium tracking-wider uppercase` | 10 | `Field` in `site-footer-cad.tsx` |
| Footer values | `font-mono text-sm` | 14 | |
| Dimension labels | `font-mono text-xs/none tabular-nums` | 12 | `DimensionValue` |
| Handwritten notes | `font-handwritten text-base/none tracking-tighter` | 16 | `HandwrittenNote` |

- **Numbers** use `tabular-nums` everywhere (dates, durations, stars, stats, clock).
- **Line wrapping:** `text-balance` on titles; `text-pretty` on captions.
- **Typeset (`src/styles/typeset.css`)** is vendored shadcn typography: headings 600 weight; h1 1.75em, h2 1.25em, h3 1.125em; paragraphs flow with `margin-block-start: var(--typeset-flow)`. On mobile it renders at `--typeset-size × 1.125` and from 48rem up at `--typeset-size`.

### 4.3 Spacing and layout

- **Column:** `mx-auto md:max-w-3xl` (**768px**) on header, home, footer and `(pages)`. Below 768px the column is full width minus `<main className="px-2">` (8px gutters), so the frame lines stay visible on phones.
- **Wide layout:** `(wide)` routes set `data-layout="wide"` on the root, and the header and footer switch to Tailwind's `container`.
- **Inner padding:** panels use `px-4` / `p-4` (16px). Overview rows have `gap-x-4 gap-y-2.5`; tag lists `gap-1.5`; social buttons `gap-2`.
- **Header height:** `--header-height: --spacing(15)` = **60px**, plus a `pt-1` top inset.
- **Separator band:** `--separator-height: --spacing(8)` = **32px** (`stripe-divider`). The footer opens with a 48px (`h-12`) band.
- **Scroll offsets:** `[id] { scroll-mt-18 }` (72px) globally; panels use `scroll-mt-[calc(var(--header-height)+var(--separator-height))]` (92px); experience and education anchors use `scroll-mt-14`.
- **Mobile bottom fade:** `--fade-bottom-height: --spacing(24)` = 96px, a gradient plus `backdrop-blur-[1px]` fixed to the bottom of the screen, `lg:hidden`.
- **Grid systems inside panels:**
  - Overview: 1 column → `sm:grid-cols-2`, with a **dashed vertical centre line**
  - Components: 1 → `sm:2` → `md:3` columns, with background column rules
  - Blocks, Blog, Sponsors: 1 → `sm:2` with `gap-4`, and alternating rows getting full-bleed lines
  - Tech stack: `sm:grid-cols-[12rem_1fr]` (`--col-left-width: --spacing(48)`) with a dashed rule at 12rem

### 4.4 Lines, shape, surfaces and effects (the signature system)

These utilities, all in `globals.css`, are what make the site look like a drawing. Replicating them exactly matters more than anything else.

| Utility | Implementation | Effect |
|---|---|---|
| `screen-line-top` / `screen-line-bottom` | `::before` / `::after` absolutely positioned `left:-100vw; w-[200vw]; h-px; bg-line; -z-1` | A hairline that **spans the whole viewport** from inside the 768px column. Parents use `overflow-x-clip`. |
| `screen-line-top-none` / `-bottom-none` | `content:none` | Removes the line where panels meet. |
| `screen-dashed-line-*` | same, with a 4px-on/2px-off dash gradient | Dashed full-bleed line. |
| `diagonal-stripes` | `repeating-linear-gradient(315deg, line/56% 0 1px, transparent 0 50%)`, `bg-size 10px 10px` | Fine 45° hatching. |
| `stripe-divider` | `relative h-8`; `::before` spanning 200vw with `diagonal-stripes` | **The section separator band.** |
| `dot-grid` | 1px radial dots every 8px at 5% | Used in registry/demos, not on home. |
| `link` | underline only on hover, `underline-offset-3` | Overview links, company names. |
| `link-underline` | always underlined at `decoration-current/30`, full colour on hover | About links, footer links, "Source: GitHub". |
| `extend-touch-target` | `::after -inset-2` on coarse pointers | Larger tap areas. |

- **Radii:** essentially **0**. `Button variant="eink"` forces `rounded-none`; `Tag`, `IconTile` and tech-stack badges have no radius. The exceptions are the avatar (`rounded-full`), tooltips and popovers (`rounded-lg` / `rounded-xl`), the mobile nav popover (`rounded-xl`) and ghost buttons (`rounded-lg`).
- **"eink" button:** `border-foreground` (dark: `border-muted-foreground`), `bg-background`, hover `bg-muted`. Used for Show more/less, All components/blocks/posts, social icons and ScrollToTop.
- **IconTile:** 24×24 square, 1px `border-foreground` (dark: `muted-foreground`), icon 16px. Used in overview rows, positions, schools, projects, awards and components.
- **Tag:** `border bg-zinc-50 dark:bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-muted-foreground`, square.
- **Shadows:** none on content. Only floating layers have them: the mobile bottom nav (`shadow-md` plus `ring ring-foreground`), popovers and toasts.
- **Insets instead of borders:** `inset-ring-1` is used for the avatar ring, tech badges, testimonial spotlight and blog image frames.
- **Blur:** only the mobile bottom fade (1px) and `TextSwap` / tooltip transitions.

### 4.5 Motion tokens

- **`--expo-out`:** a CSS `linear()` easing that approximates expo-out (`globals.css` `:root`).
- **Grayscale reveal:** `duration-300 ease-[cubic-bezier(0.42,0,0.58,1)]`.
- **Hover fills:** `transition-[background-color] ease-out` (Tailwind default 150ms).
- **Custom keyframes:**
  - `animate-blink` (2s, step-end): the clock colon
  - `animate-spin-ccw`, `animate-spinner-opacity`
  - `animate-ping`: the current-employer dot
- **Motion springs in use:**
  - **TextSwap:** `visualDuration 0.35, bounce 0`; exit 0.2s easeOut; y ∓0.25em with `blur(2px)`
  - **Isometric mark:** mass 0.5, damping 18, stiffness 200 for the press; cursor highlight stiffness 300, damping 30, mass 0.1
  - **Footer logotype gradient:** stiffness 150, damping 25
  - **ChevronsUpDown morph:** 0.15s (`duration={0.15}`)
  - **LogosCarousel:** 2,400ms cycle, 125ms stagger, 0.5s transitions, ease-out-quad
- **Theme toggle icon:** the half-filled circle rotates 180° over 500ms in dark mode (`motion-safe:transition-transform!` beats next-themes' `disableTransitionOnChange`).
- **Reduced motion:** honoured through `useReducedMotion` in TextSwap, the isometric mark, the footer logotype and LogosCarousel, and through `motion-safe:` on CSS animations.

### 4.6 Breakpoints

- **Tailwind v4 defaults:** `sm` 40rem (640), `md` 48rem (768), `lg` 64rem (1024), `xl` 80rem (1280).
- **Custom thresholds in the markup:**
  - `min-[24rem]` (384px): avatar grows from 120px to 128px
  - `min-[49rem]` (784px): the "768" frame dimension appears, once there is room outside the column
  - `@2xl` container query (42rem): the sponsor strip switches from a 3-column static grid to the 4-column animated carousel
- **Pointer-based variants:**
  - `pointer-fine:` / `pointer-coarse:`: copy buttons are always visible on touch; the isometric-mark note needs a fine pointer
  - `(hover: none)`: disables cursor tracking on the mark
- **JS media queries:**
  - `useMediaQuery("(min-width: 40rem)")` in `NavMobile` (the popover only below sm)
  - `Testimonials`: the marquee plays only on sm and up

---

## 5. Global shell

### 5.1 Root (`src/app/layout.tsx`)

- `<html lang="en" class={fontVariables} suppressHydrationWarning>`. The live HTML confirms the font variables and the `[--font-sans:var(--font-geist-sans)]` arbitrary properties.
- **Inline `<head>` scripts:**
  - set `theme-color` to `#09090b` before paint for dark users
  - add `os-macos` on Apple platforms (shows ⌘ instead of Ctrl)
  - set `data-sidebar-open` from localStorage
  - the theme script is injected twice (raw `<script>` plus `next/script`) because the raw tag doesn't run on not-found pages
- **Metadata:**
  - title template `%s – {name}`; default `{displayName} – {jobTitle}`
  - keywords, OG `type: profile` (first/last name, username, gender) and a Twitter large card
  - favicons (`.ico`, light and dark SVG through `prefers-color-scheme`, apple-touch) on the owner's CDN
- **JSON-LD:** a `WebSite` here, plus `ProfilePage` on home and a `Person` from `config/json-ld.ts`.
- **`Providers`** (`components/providers.tsx`): Jotai → ThemeProvider → ProgressProvider (2px bar) → TooltipProvider (delay 0) + `KeyboardShortcuts`, then `Toaster`.

### 5.2 App layout (`src/app/(app)/layout.tsx`)

```text
<AppLayoutRoot>   group/layout, data-layout="wide" on (wide) routes
  <SiteHeader/>   sticky
  <main class="max-w-screen overflow-x-clip px-2">{children}</main>
  <SiteFooterCad/>
  mobile bottom fade (lg:hidden)
  <SiteBottomNav/>  mobile only (sm:hidden)
  <ScrollToTop/>    dynamic import
</AppLayoutRoot>
```

`overflow-x-clip` on `main`, header and footer is what keeps the 200vw screen lines from creating horizontal scroll.

### 5.3 Inner page shells

- `(pages)/layout.tsx`: `mx-auto border-x border-x-line pt-12 md:max-w-3xl`, a framed column with 48px of top air.
- `(docs)/layout.tsx`: a framed `h-12` spacer above the MDX document.
- `PageHeading` / `PageHeadingTagline` / `PageHeadingTitle` (`components/page-heading.tsx`): a small uppercase tagline above a 36px title bounded by full-bleed lines.

---

## 6. Navigation

### 6.1 Header (`components/site-header.tsx`): verified in all 7 screenshots

- **Bar:** `sticky top-0 z-50 h-(--header-height)`, `bg-background`, `pt-1`. The inner bar is the framed column with `screen-line-top screen-line-bottom` and `pl-4 pr-2`.
- **Left: brand mark.** `ChanhDaiMark` (a pixel "CD" monogram, 24px tall) links to `/`.
  - It is wrapped in **`BrandContextMenu`**. Right-click shows: Open Link in New Tab, Copy Mark as SVG, Copy Logotype as SVG (with toast and success sound), Brand Guidelines, Download Brand Assets.
- **Middle:** a spacer, then `NavDesktop` (hidden below sm).
  - `MAIN_NAV`: **Components, Blocks, Craft, Font, Sponsors**. Blog is commented out.
  - Links are 14px medium muted; hover and `aria-current=page` turn them to foreground.
  - Live HTML confirms these five.
- **Right cluster,** separated by 20px vertical `Separator`s:
  1. **CommandMenu trigger:** a search icon plus `⌘ K` kbd chips on macOS (`Ctrl K` elsewhere), from md up; hidden in the header below sm.
  2. **`NavItemGitHub` → `GitHubStars`:** GitHub glyph plus a compact count ("2.5K" in the screenshots), 13px tabular. Tooltip shows the full count ("2,4xx stars"). The count is fetched server-side and cached 24h.
  3. **`ThemeToggle`:** a "Dark Side" half-circle icon, 14px. Tooltip "Toggle mode [D]". Plays a soft click and updates the meta colour.
- **Screenshot detail:** in screenshots 4–7 the GitHub button has a **rounded focus ring**. That is `focus-visible:ring-3 ring-ring/50` from a keyboard or click focus, not a permanent style.

### 6.2 Mobile bottom nav (`components/site-bottom-nav.tsx`) *(unverified at runtime; no mobile screenshot)*

- **Container:** a floating pill, `fixed bottom-[calc(0.5rem+safe-area)] left-1/2 -translate-x-1/2`, `bg-popover py-1 pr-1 pl-2.5 shadow-md ring ring-foreground` (dark: `ring-muted-foreground`), **square corners**, `sm:hidden`.
- **Contents:** the CommandMenu trigger (styled as text, min-width 80px), a 24px vertical separator, then `NavMobile`.
- **`NavMobile`:** a two-bar hamburger that morphs into an "X" (each bar translates ±3px and rotates ±45°).
  - It opens a modal **Popover above** the pill: 192px wide, `rounded-xl p-1`, with links Home + MAIN_NAV; the active link gets `bg-accent`.
  - Opening and closing fire `haptic()`.

### 6.3 Command menu (`components/command-menu.tsx`)

- Opens with **⌘K / Ctrl+K** or the triggers.
- **Dialog:** `rounded-xl bg-background ring-1 ring-border`; the list is `min-h-80` with a scroll-fade mask.
- **Input placeholder:** "Type a command or search…".
- **Groups:** Menu, Portfolio, Blog, Social Links, Brand Assets, Theme, Other, Components, Blocks, Bookmarks.
- **Footer row:** the brand mark plus key hints.
- Rows can carry favicon images and mono `CommandShortcut`s (`tracking-[0.2em]`).

### 6.4 Scroll to top (`components/scroll-to-top.tsx`): verified in screenshots 2–7

- An `eink` `icon-sm` (32px, square) button with `ArrowUpIcon` (stroke 1.75), fixed bottom-right: right 16px / lg 32px; bottom 8 / 16 / 32px.
- **Visible after 400px of scroll** (`useIsScrolled`).
- **30% opacity while scrolling down, 100% when scrolling up or on hover**, with a 300ms transition. Screenshots show both states (faint in shots 3–5, solid in 6–7).
- Jumps instantly (`behavior: "instant"`).

---

## 7. Home page: section-by-section (`src/app/(app)/page.tsx`)

**Wrapper:**
- `[--separator-height:--spacing(8)]` and a 768px column.
- Panels (`data-slot=panel`) get `scroll-mt` = header + separator.

**Order (confirmed against the live HTML):**

```text
FrameWidthDimension
ProfileHeader                        ── Separator
Overview · SocialLinks · GitHubContributions        ── Separator
Hello · SponsorsCarousel · Testimonials · Numbers   ── Separator
Components ── Blocks ── Blog ── TechStack ── Experiences ── Education ── Projects ── Recognition   (Separator between each)
Sponsors
(footer)
```

**Panel primitive** (`features/portfolio/components/panel.tsx`):
- `Panel`: a `<section>` with `screen-line-top screen-line-bottom border-x border-x-line`
- `PanelHeader`: `screen-line-bottom px-4`
- `PanelTitle`: h2, 30px
- `PanelTitleSup`: the "(n)" count
- `PanelDescription`, `PanelContent` (`p-4`)

**Title anchors:**
- Every titled panel renders `<a href="#id">Title</a>` plus **`PanelTitleCopy`**.
- `PanelTitleCopy` is a ghost 28px copy button with a link icon. It fades in on title hover or focus and copies the section's deep-link URL.
- Anchor ids: `hello`, `components`, `blocks`, `blog`, `stack`, `experience`, `education`, `projects`, `recognition`, `sponsors`; `numbers` and `testimonials` have ids but no visible title.

### 7.1 Frame width dimension (`frame-width-dimension.tsx`): screenshot 1

- **Purpose:** decoration; labels the column width like a blueprint.
- **Layout:** a 16px-tall band with `pt-2` above the profile header. Extension lines at both frame edges and a horizontal dimension line with arrowheads and the centred value **"768"**.
- **Style:**
  - `text-dimension` for the lines and `text-dimension-foreground` for the value (mono 12px, tabular)
  - arrows are 9×7 outlined triangles drawn on half-pixels (`components/dimension.tsx`)
- **Responsive:** `hidden min-[49rem]:block`.
- **The value is hard-coded `768`**; it does not measure. The footer one does measure (§8.2).

### 7.2 Profile header (`profile-header.tsx`): screenshots 1 and 2

- **Purpose:** identity hero.
- **Grid:** `grid-cols-[auto_1fr] grid-rows-[1fr_auto]`, framed, `overflow-y-clip`.
  1. **Figure (top-right; full width on mobile):** **`ChanhDaiMarkIsometric`**, a 556×354 SVG of the owner's "CD" monogram drawn as **isometric hatched blocks**, with a "30°" angle annotation and dashed construction lines (visible in screenshot 1).
     - A **radial-gradient stroke highlight follows the cursor** (window-relative, sprung), and only while the mark is in view.
     - **Tap or click** presses the blocks down 16px (spring) and plays `metalClickSound`.
     - Disabled under reduced motion and on hover-less devices.
     - **Handwritten note** to its right in the gutter: "follows your cursor / click for a sound" with an arrow. Shown only at `xl` and above with a fine pointer.
  2. **Avatar (bottom-left, spans both rows on sm+):**
     - Circle 120px → 128px (≥384px) → **160px** (sm+).
     - **Two images:** `avatarOutline` (line-art style, light mode) and `avatarMonochrome` (dark mode), swapped by `dark:hidden` / `dark:block`.
     - Ring `inset-ring-1 inset-ring-foreground` (dark: `/20`).
     - **"Ø160" diameter dimension** in the left gutter from `lg` (`diameter-dimension.tsx`).
  3. **Name row:**
     - h1 30px medium, `lang="vi"`.
     - **Verified badge** (`verified-icon.tsx`, 18px filled rosette).
     - **`PronounceMyName`**: a 20px animated volume icon. It plays `namePronunciationUrl` (an mp3), hotkey **P**, with `active:scale-[0.9]` and a 48px touch target on coarse pointers.
  4. **Taglines row** (`profile-taglines.tsx`):
     - 50px tall on mobile, 36px on sm+, `border-t border-line`.
     - **`TextSwap`** cycles `USER.taglines` every **3s** in mono 14px muted, with a blur-slide transition.
     - Pauses when the tab is hidden or the row is off-screen.
     - Screenshots show "I own a vintage iPhone." and "Creating with code. Small details matter.", which confirms the rotation.
- **Lines:** the name and tagline rows are separated by `border-line` hairlines that continue the frame (visible in screenshot 1 as horizontal rules to the right of the avatar).

### 7.3 Overview (`overview/*`): screenshots 1 and 2

- **Purpose:** contact and status data sheet.
- **Layout:** `PanelContent` grid; 1 column, 2 from sm. A **dashed vertical rule** sits at the column split (`border-dashed border-line`, `max-sm:hidden`).
- **Row anatomy (`IntroItem`):** `flex items-center gap-4 font-mono text-sm`, an `IconTile` (24px square, Hugeicons at stroke 1.75), then the content.
- **Rows:**
  1. **`JobItem`** (spans 2 columns): "{title} @{company}".
     - The company is a `link` that jumps to `#experience-{id}`.
     - The icon follows the title: `CodeXml` for developer/engineer, `Bulb` for founder, `Briefcase` otherwise.
  2. **Location:** `Location01Icon`, linked to a Google Maps search.
  3. **`CurrentLocalTimeItem`:**
     - Draws an **SVG clock face whose hands show the real time** in the owner's `timeZone`.
     - Text is `hh:mm AM/PM` with **digits that roll** (torph, 600ms) and a **blinking colon** synced to the wall clock (screenshot 1 caught the colon off: "09 31 PM").
     - Then a muted "// 1h ahead", "// Xh behind" or "// same time", relative to the visitor.
     - An inline pre-hydration script paints the correct value with no flash.
  4. **`EmailItem`:**
     - The address is stored **base64-encoded** (`emailB64`) and decoded by an inline script before paint, so it never appears as plain text in the HTML.
     - A `mailto:` link; a ghost copy button fades in on hover (always visible on touch).
     - Hotkey **Shift+E** copies it, with toast "Email copied" and the success sound.
  5. **`PhoneItem`:** the same pattern; formatted with `libphonenumber-js`; `tel:` link; **Shift+P** copies.
- **Commented out in source:** website and pronouns rows.

### 7.4 Social links (`social-links.tsx`): screenshots 1 and 2

- **Layout:** a row of `eink` `icon-sm` (32px square, 16px icon) buttons: **X, GitHub, LinkedIn**, from `SOCIAL_LINKS`.
- **Tooltip:** "{title} ({handle})".
- Links carry `?utm_source=chanhdai.com` (`addQueryParams`, `UTM_PARAMS`).
- **Handwritten note "follow me"** with an arrow in the **left** gutter from `lg`.
- Top and bottom screen lines are removed so it merges with Overview.

### 7.5 GitHub contributions (`github-contributions/*`, `registry/components/contribution-graph`): screenshot 2

- **Data:** server-fetched from `NEXT_PUBLIC_GITHUB_CONTRIBUTIONS_API_URL/{username}?y=last` (the jogruber API) and cached daily. Streamed with `Suspense`; the fallback is a spinner in a 186px box.
- **Graph:**
  - 12px **square** cells (`blockRadius 0`) with 2px gaps
  - month labels on top
  - 5 levels: `fill-muted-foreground` at 5 / 20 / 40 / 60 / 80%
  - each cell has a tooltip: "N contributions on d MMM yyyy"
- **Footer:** "5.7K contributions, 21 Dec 2025 – 21 Dec 2026. Source: GitHub." (`link-underline`), and a "Less ■■■■■ More" legend on the right.
- Hidden entirely if the API returns no data.

### 7.6 Hello / About (`hello.tsx`, `hello-title.tsx`): screenshot 2

- **Title:** a time-of-day greeting, **"Good morning / afternoon / evening"** (0–12 / 12–17 / 17+ local hours).
  - The server renders "Hello"; an inline script swaps it before paint.
  - The visible title is `aria-hidden`; the real h2 is an sr-only "About".
- **Body:** `USER.about` Markdown in `.typeset` (16/28) with bullets indented 14px. Links use `link-underline` and pick up UTM params.
- **Closes with its own stripe band** framed by lines.

### 7.7 "Proudly supported by" (`sponsors-carousel.tsx`) *(no screenshot; screenshot 2 ends at its label)*

- **Layout:** the label sits centred on a background chip, over a backdrop of **dashed vertical column rules** (3 columns, 4 from `@2xl`).
- **Below `@2xl`:** a static 3-column logo grid.
- **From `@2xl`:** **`LogosCarousel`** with 4 columns, swapping logos in a ripple every 2.4s.
- Logos render at `text-foreground/90`.
- Handwritten note "big thanks" in the left gutter from `lg`.

### 7.8 "Trusted by top builders on 𝕏" (`testimonials.tsx`) *(unverified at runtime; no screenshot)*

- Opens with a stripe band and a centred uppercase label.
- **Mobile:** a stacked list of the first 9 testimonials.
- **sm and up:**
  - Featured testimonials sit in a 2-column grid of **`TestimonialSpotlight`** cards: square, `inset-ring-foreground/20`, with a cursor-following radial highlight at 50% size.
  - Then **two `Marquee` rows** (speed 30, opposite directions, 320px items, auto-fill) inside a `border-foreground/20` frame.
  - Marquees pause off-screen, in hidden tabs and below sm.
- **Item:** quote in **Geist Serif** 16px; Twemoji and avatar are greyscale until hover; author name links to the tweet over the whole card.
- Handwritten note "made my day, keeps me going" in the right gutter from `xl`.

### 7.9 "Growing with the community" (`numbers/index.tsx`) *(no screenshot)*

- A stripe band, centred uppercase label, then a `<dl>` of four rows: **GitHub stars, X followers, npm downloads, Page views**.
- Each row: label, then a **dashed leader line** (`after:border-dashed`), then a compact value (14px medium tabular) with an exact-value tooltip.
- Data comes from `data/numbers.json`, synced by `pnpm numbers:sync`.

### 7.10 Components (`components.tsx`) *(no screenshot)*

- Title "Components⁽⁵¹⁾" (live count 51).
- **Grid:** 1 → 2 → 3 columns of the first 9 component docs, with background column rules and full-bleed lines under each row.
- **`ComponentItem`:** a `p-4` link, title clamped to one line, hover `bg-accent-muted`; a 6px blue `ComponentItemDot` for new or updated items.
- Footer button: eink sm "All components →".
- Handwritten note "free to copy / yours to keep" in the right gutter from `xl`.

### 7.11 Blocks (`blocks/index.tsx`) *(no screenshot)*

- Title "Blocks⁽¹⁴⁾". A 2-column grid (`gap-4`) of the first 4 `BlockItem` previews; "All blocks →".
- Handwritten note "same deal, bigger pieces" in the left gutter from `xl`.

### 7.12 Blog (`blog.tsx`, `features/blog/components/post-item.tsx`) *(no screenshot)*

- Title "Blog⁽¹⁵⁾". A 2-column grid of 4 `PostItem`s; "All posts →".
- **`PostItem`:**
  - 1200×630 cover, greyscale until hover, with a 15% inset ring
  - title 18px medium with a blue dot if new
  - date "d MMM yyyy"
  - the whole card is the link; hover `bg-accent-muted`

### 7.13 Stack (`tech-stack.tsx`, `data/tech-stack.tsx`): screenshot 3

- Title "Stack" (no count). The rows group `TECH_STACK` by category: **01 Language, 02 Frontend, 03 Backend & Database, 04 Workflow & AI, 05 Analytics, 06 Design**.
- **Row layout:**
  - `sm:grid-cols-[12rem_1fr]`, `py-4`, `border-b border-line`
  - a **dashed vertical rule** at 12rem
  - left: mono zero-padded index ("01", muted/80) plus the category name (14px)
  - right: wrapped badges
- **Badge:** a 24px-tall link with `font-mono text-xs`, 14px brand icon (`muted-foreground/80`), `bg-zinc-50/80 dark:bg-zinc-900/80 inset-ring-1 inset-ring-border`, square. Opens the tool's site.
- An item can belong to several categories (`categories: string[]`).

### 7.14 Experience (`experiences/*`, `data/experiences.tsx`): screenshots 3, 4 and 5

- **Purpose:** work history grouped by company. The first **3 companies** are shown; the rest sit behind **"Show more ⌄" / "Show less"** (eink sm button, chevron rotates 180°).
- **Company header (`ExperienceItem`):**
  - 24px logo, **round and greyscale until the company block is hovered**; or a fallback icon, or a 8px grey dot
  - company name 20px medium `link`
  - right side (stacked on mobile): "Location (Remote)" muted 14px, plus a **pinging blue dot** for the current employer (`animate-ping` on `bg-info`)
  - the block has `id="experience-{id}"`, the target of the Overview job link
- **Position (`ExperiencePositionItem`)**, a Base UI `Collapsible`:
  - Row: IconTile (role icon: code, bulb, pen, …), title 16px medium, and a **ChevronsUpDown icon that morphs** (outward to inward chevrons, 0.15s) on the right.
  - **The whole trigger row has a hover fill** (`before:` pseudo with `bg-accent-muted`, inset beside the tile).
  - Meta line, indented 36px (`pl-9`): "Full-time | 01.2026 — ∞ | 1y", with vertical separators. The ∞ is Hugeicons `Infinity01`. Duration is computed by `formatDuration` (`1y 4m`, month-inclusive).
  - Expanded content: Markdown bullets in `.typeset-description` (15/24).
  - **Skills Tags are always visible**, below the collapsible.
  - **Vertical timeline:** a 1px `bg-border` line at `left-3` (through the tile centres), ending in an **L-shaped elbow** (`border-b border-l`) at the last position. Screenshot 4 shows these corners.
  - `isExpanded: true` opens a position by default; positions without a description are `disabled` (no icon, no hover).
- **Expand/collapse:** the content panel has **no height animation** in source (no `--collapsible-panel-height` transition), so it snaps; only the chevron icon animates *(snap behaviour unverified at runtime)*.

### 7.15 Education (`education/*`, `data/education.ts`): screenshot 5

- The same visual language as positions: an IconTile (graduation cap), school name 16px medium, the chevrons morph, and a meta line "08.2018 — 08.2026 | Bachelor's degree | Information Systems".
- Optional description; skills tags. Each school is its own `p-4` block with a full-bleed bottom line and the elbow connector.
- No "Show more" (all items are rendered).

### 7.16 Projects (`projects/*`, `data/projects.tsx`): screenshots 5 and 6

- Title "Projects⁽⁶⁾". **`CollapsibleList`** with `max={3}` and a "Show more" button for the rest.
- **Row (`ProjectItem`):**
  - IconTile in a `mx-4` gutter, then a **dashed vertical rule** (`border-l border-dashed`) before the content (visible in screenshot 6)
  - title 16px medium, period "05.2025 — ∞" (single-date projects show one date)
  - on the right: a **link icon** (Hugeicons `Link04`, tooltip "Open project", hit area −8px) and the chevrons icon
  - **the whole row is clickable** through an `absolute inset-0` span inside the trigger; hover `bg-accent-muted`
- **Expanded content** (`border-t border-line p-4`): a Markdown description with bullets, then skill tags.
- **Screenshot 6 observation:** expanded rows sit in a slightly lighter surface. This comes from the hover fill (`accent-muted`) under the pointer, not from a separate token *(inferred)*.

### 7.17 Recognition (`recognition/*`, `data/recognition.ts`, `data/awards.tsx`, `data/certifications.ts`, `data/intellectual-property.ts`): screenshot 6 (first rows only)

- Title "Recognition⁽⁴⁹⁾". `CollapsibleList` with max 3.
- Entries are a union: **award** (`AwardRow`) or **credential** (certificate, trademark or copyright; `CredentialRow`).
- **Row:** the same anatomy as projects.
  - Awards: meta "Award | {prize} | {MM.yyyy} | {grade or context}"; an optional paperclip reference link with a tooltip.
  - Credentials: an issuer icon from a closed map (`ISSUER_ICONS`: Google, Meta, Microsoft, Coursera, Vercel, …) and an external `ArrowUpRight` link.
- Expandable only when a description exists.

### 7.18 Sponsors: "Backed by the community" (`sponsors.tsx`) *(no screenshot)*

- Title with a mobile line break, then `PanelDescription`: "Grateful to the sponsors who make this open-source work possible."
- A 2-column grid of featured-tier sponsor logos (min height 90px, max logo width 300px), hover `bg-accent-muted`, links `rel="noopener sponsored"`.
- Bottom screen line removed; the footer's stripe band follows.

---

## 8. Footer

### 8.1 CAD title block (`components/site-footer-cad.tsx`): screenshot 7 (lower rows)

- Modelled on an **engineering drawing's title block**.
- **Opening:** a 48px stripe band, then a title row: "**chanhdai.com**" (medium) beside the package description (muted).
- **Grid:** `<dl class="grid grid-cols-2 gap-px bg-line font-mono md:grid-cols-4">`. The 1px gaps over a `bg-line` background **draw the cell borders**. Each cell is `bg-background px-4 py-3`.
- **Cells,** in order (all 14 labels confirmed in the live HTML):

| Label | Value |
|---|---|
| Crafted by | X handle link |
| Build | short commit SHA link, or "unavailable"; plus "(local)" / "(preview)" off production |
| Build date | `BUILD_TIMESTAMP` from `next.config.ts` `env` |
| Registry | "80 items" (`registry-stats.json`) |
| Deployed on | "▲" (sr-only "Vercel") |
| Source code | GitHub |
| License | MIT License |
| Typeface | Geist (links to vercel.com/font) |
| Stack (2 columns) | `next@16.5.3`, `react@19.3.1`, `@base-ui/react@1.10.0`, `shadcn@4.23.0`, `tailwindcss@4.3.5`, read from `package.json` by `getStack()` |
| Analytics | OpenPanel |
| For agents | `llms.txt`, `index.md` |
| Inspired by (2 columns) | a 2-column list of 9 names |
| Social | X, GitHub, LinkedIn |
| Approved by | the **handwritten signature SVG** (`chanhdai-signature.tsx`; blue-900 in light, foreground in dark) above a rule and the name in uppercase |

- **Typography:** labels 10px uppercase tracking-wider muted; values mono 14px; links `link-underline`.

### 8.2 Interactive logotype (`components/site-footer-brand.tsx`): screenshot 7

- A **1410×258 pixel-grid wordmark** of the owner's name, at container width and **pushed 37.5% below the fold line** so it reads as cropped.
- **Layers:**
  1. glyphs filled with an **8px 45° hatch pattern** (`stroke-line`)
  2. an outline in the background colour (clears the hatch)
  3. glyphs filled with a **linear gradient** from transparent to foreground; **its x1 follows the cursor** (spring 150/25) and resets to the centre on leave
  4. an outline at `foreground/10`
- In dark mode, a 50%-wide glow hairline sits under it.
- **Below:** `LogotypeWidthDimension` **measures the real rendered width** with a `ResizeObserver` and prints it ("1280" in screenshot 7, a 1280px container).
- **End:** a 96px spacer (`--fade-bottom-height`) and the safe-area inset.

---

## 9. Other pages (outside the home page; documented for completeness)

| Route | Group | Purpose |
|---|---|---|
| `/components`, `/components/[slug]` | pages / docs | Registry component index and MDX docs with live previews, code tabs, TOC minimap |
| `/components/showcase` | wide | Component showcase |
| `/blocks`, `/blocks/[category]`, `/blocks/[category]/[name]` | wide | Block gallery and resizable viewer |
| `/blog`, `/blog/[slug]` | pages / docs | Post list with search (`PostSearchInput`) and MDX posts (`prose-ncdai`, `typeset`) |
| `/craft` | pages | Craft gallery (video and image captures) |
| `/font` | pages | DaiViet font specimen (type tester, glyph inspector) |
| `/sponsors`, `/testimonials`, `/bookmarks`, `/insights`, `/timeline` | pages | Lists; `insights` shows OpenPanel charts |
| `not-found.tsx` | root | 404 with the "Daikanoid" p5 brick-breaker game (`registry/blocks/not-found-01`) |
| `/llms.txt`, `/*.md` | llms | Markdown mirrors for AI agents; also served on `Accept: text/markdown` |
| `/blog/rss`, `/components/rss`, `/blocks/rss` | rss | Feeds |
| `/og/*`, `/vcard`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | root | Metadata endpoints |

---

## 10. Interactions and animations: consolidated

### 10.1 Hover and press

| Element | Behaviour | Source |
|---|---|---|
| Nav links | muted → foreground | `nav.tsx` |
| Ghost buttons (GitHub, theme, copy) | `hover:bg-muted` (dark `/50`), `active:scale-[0.98]` | `ui/button.tsx` |
| eink buttons | `hover:bg-muted`, square | `ui/button.tsx` |
| Rows (positions, projects, recognition, components, blog, sponsors, testimonials) | `bg-accent-muted` fill, `ease-out` | various |
| Logos, avatars, emoji, covers | greyscale → colour, 300ms | experience, testimonials, post-item |
| Panel titles | the copy-link button fades in | `panel-title-copy.tsx` |
| Email / phone rows | the copy button fades in | `email-item.tsx`, `phone-item.tsx` |
| Pronounce button | muted → foreground, `active:scale-[0.9]` | `pronounce-my-name.tsx` |
| Isometric mark | cursor-tracking highlight; press sinks the blocks with a sound | `chanhdai-mark-isometric.tsx` |
| Footer logotype | the gradient follows the cursor | `site-footer-brand.tsx` |
| Testimonial spotlight | a radial light follows the cursor | `registry/components/testimonial-spotlight` |
| ScrollToTop | 30% → 100% opacity | `scroll-to-top.tsx` |

### 10.2 Tooltips (`components/ui/tooltip.tsx`)

- Base UI tooltip with **0 delay** (`TooltipProvider delay={0}`).
- **Inverted colours:** `bg-foreground text-background`, `rounded-lg px-4 py-2 text-sm`, with a rotated-square arrow.
- Animation: `fade-in zoom-in-95` plus a 2-unit slide from the side; `data-instant:duration-0` when moving between tooltips.
- Used on GitHub stars, theme toggle (with a `Kbd`), social icons, contribution cells, stats, project and recognition links.

### 10.3 Expand / collapse

- `CollapsibleList` and the Experience "Show more" (the label switches through `group-data-open/closed`; the chevron rotates).
- Per-row `Collapsible` with the morphing `ChevronsUpDownIcon`.
- The content panels snap (see §7.14).

### 10.4 Keyboard

| Keys | Action | Source |
|---|---|---|
| ⌘K / Ctrl+K | Command menu | `command-menu.tsx` |
| D | Toggle theme | `theme-toggle.tsx` |
| P | Play name pronunciation | `pronounce-my-name.tsx` |
| Shift+E / Shift+P | Copy email / phone | overview items |
| `g` then `h` / `c` / `b` / `r` / `f` / `l` / `s` / `m` / `i` / `t` | Go to Home / Components / Blocks / Craft / Font / Blog / Sponsors / Bookmarks / Insights / Testimonials | `keyboard-shortcuts.tsx` |

### 10.5 Sound, haptics, toasts

- **Sounds:**
  - `metalClickSound` on the mark
  - `clickSoftSound` at volume 0.3 on the theme toggle
  - `useTiks().success()` after copies
- **Haptics:** `haptic()` (Vibration API, or an iOS `<input switch>` trick) on the mobile nav.
- **Toasts:** `toast.add({ type: "success", title: "Email copied" })` (`components/ui/toast.tsx`).

### 10.6 Load-time and ambient motion

- **No page-transition or scroll-reveal system** exists. Sections appear statically, and route changes show only the 2px top progress bar.
- **Ambient loops:**
  - tagline TextSwap (3s)
  - LogosCarousel (2.4s)
  - testimonial marquees
  - clock colon blink (2s) and digit roll (each minute)
  - current-employer ping
- All ambient loops pause when off-screen or the tab is hidden, where implemented (`useInView`, `usePageInView`).
- **Pre-hydration inline scripts** (`InlineScript`) give a no-flash first paint for the clock, the greeting, and the email and phone reveal.

---

## 11. Responsive behaviour (from source; only desktop at 1440px CSS width was seen in screenshots)

| Width | Changes |
|---|---|
| < 384px | Avatar 120px. Overview 1 column. Tagline row 50px (two lines). |
| < 640px (mobile) | **Header:** desktop nav and the search trigger are hidden (logo, GitHub stars and theme toggle remain). **Bottom floating nav pill** appears (search plus hamburger popover). Bottom fade gradient. Profile mark takes the full width above the avatar and name. Company location stacks under the name. Testimonials become a stacked list (no marquee). Components, Blocks, Blog and Sponsors are 1 column with lines on every item. Tech stack categories stack above their badges. Footer grid 2 columns. Copy buttons always visible (coarse pointer). |
| ≥ 640px (sm) | Avatar 160px. Overview 2 columns with a dashed centre rule. Grids go to 2 columns. Marquee testimonials. Header nav and search visible; bottom nav hidden. |
| ≥ 768px (md) | Column locks at 768px. Components 3 columns. ⌘K chips visible. Footer grid 4 columns. Typeset uses the base size. |
| ≥ 784px | "768" frame dimension visible. |
| ≥ 1024px (lg) | Left-gutter handwritten notes ("follow me", "big thanks") and the Ø160 dimension appear. Bottom fade hidden. ScrollToTop moves to 32px insets. |
| ≥ 1280px (xl) | Right and left xl notes ("follows your cursor…", "free to copy…", "made my day…", "same deal…"). |
| `@2xl` container (sponsor strip ≥ 672px) | Static logo grid → animated 4-column carousel. |

---

## 12. Assets and icons

- **Images, audio and video live on the owner's CDN** (`assets.chanhdai.com`, allowed in `next.config.ts` `images.remotePatterns`): avatars (outline and monochrome), company logos, OG image and video, favicons, the name-pronunciation mp3, testimonial avatars, blog covers. **None are in the repo.**
- **`public/`** only holds `r/` (generated registry JSON).
- **Fonts:** `src/assets/fonts/` (DaiViet `.woff2`/`.otf`, ChicagoKare, Geist TTFs used by the OG image routes). Geist web fonts come from the `geist` npm package through `next/font`.
- **Sound data:** `src/lib/soundcn/*` (inline sound data used by `useSound`).
- **Icons:**
  - **Hugeicons** (stroke 1.75) for UI glyphs: location, mail, call, briefcase, bulb, code, graduation cap, infinity, link, box, champion, paperclip
  - **lucide** for arrows and chevrons
  - **Tabler** for copy, check and x
  - `src/components/icons.tsx` for brand marks (X, GitHub, LinkedIn, TS, JS, Bun, OpenAI, shadcn, Vercel, Google, Meta, …)
  - `src/components/animated-icons/` for Motion icons
- **Brand SVG components (owner-only, see §19.1):** `chanhdai-mark.tsx`, `chanhdai-wordmark.tsx`, `chanhdai-signature.tsx`, `features/portfolio/components/chanhdai-mark-isometric.tsx`, and the logotype paths inside `site-footer-brand.tsx`.

---

## 13. Reusable component inventory

| Component | File | Role |
|---|---|---|
| `Panel`, `PanelHeader`, `PanelTitle`, `PanelTitleSup`, `PanelDescription`, `PanelContent` | `features/portfolio/components/panel.tsx` | the section frame |
| `PanelTitleCopy` | `…/panel-title-copy.tsx` | copy section link |
| `Separator` (stripe band) | inline in `app/(app)/page.tsx` | section divider |
| Line and pattern utilities | `styles/globals.css` (`screen-line-*`, `stripe-divider`, `diagonal-stripes`, `link`, `link-underline`) | the drawing system |
| `Dimension`, `DimensionLine`, `DimensionExtensionLine`, `DimensionValue` | `components/dimension.tsx` | blueprint annotations |
| `FrameWidthDimension`, `DiameterDimension`, `LogotypeWidthDimension` | `features/portfolio/components/*`, `site-footer-brand.tsx` | dimension uses |
| `HandwrittenNote`, `HandwrittenArrow` | `…/handwritten-note.tsx` | margin notes |
| `IconTile` (aka `IntroItemIcon`) | `components/ui/icon-tile.tsx` | square icon frame |
| `Tag` | `components/ui/tag.tsx` | mono chip |
| `Button` (variants incl. **`eink`**) | `components/ui/button.tsx` | buttons |
| `Tooltip*`, `Kbd`, `Separator`, `Collapsible*`, `Popover`, `ContextMenu`, `Toast` | `components/ui/*` | shadcn / Base UI primitives |
| `Collapsible` (with context) + `CollapsibleChevronsUpDownIcon` | `components/collapsible-animated.tsx` | animated-icon collapsible |
| `CollapsibleList` | `components/collapsible-list.tsx` | "show first N, then Show more" list |
| `CopyButton` | `components/copy-button.tsx` → `registry/components/copy-button` | copy with idle, done and error icons |
| `Markdown` | `components/markdown.tsx` | data-driven rich text (GFM, external links, UTM) |
| `InlineScript` | `components/inline-script.tsx` | pre-hydration paint |
| `IntroItem*`, `JobItem`, `CurrentLocalTimeItem`, `EmailItem`, `PhoneItem`, `RevealEncodedTextScript` | `features/portfolio/components/overview/*` | overview rows |
| `ProfileTaglines` + `TextSwap` | `…/profile-taglines.tsx`, `registry/components/text-swap` | rotating tagline |
| `PronounceMyName` + `VolumeIcon` + `useSound` | `…/pronounce-my-name.tsx` | audio button |
| `ContributionGraph*` | `registry/components/contribution-graph` | heatmap |
| `ExperienceItem`, `ExperiencePositionItem` | `…/experiences/*` | work timeline |
| `EducationItem` | `…/education/education-item.tsx` | school timeline |
| `ProjectItem` | `…/projects/project-item.tsx` | collapsible project row |
| `RecognitionItem` (`AwardRow` / `CredentialRow`) | `…/recognition/recognition-item.tsx` | awards and certificates |
| `TechStack` | `…/tech-stack.tsx` | categorised badges |
| `Numbers` / `Stat` | `…/numbers/index.tsx` | leader-line stats |
| `LogosCarousel`, `Marquee`, `Testimonial*`, `TestimonialSpotlight`, `Twemoji` | `registry/components/*`, `components/marquee.tsx` | social proof |
| `PostItem` | `features/blog/components/post-item.tsx` | blog card |
| `ComponentItem*` | `app/(app)/(pages)/components/component-item.tsx` | registry list item |
| `SiteHeader`, `NavDesktop`, `NavMobile`, `SiteBottomNav`, `GitHubStars`, `ThemeToggle`, `CommandMenu`, `BrandContextMenu`, `ScrollToTop`, `KeyboardShortcuts` | `components/*` | chrome |
| `SiteFooterCad`, `SiteFooterInteractiveLogotype` | `components/site-footer-*.tsx` | footer |
| `PageHeading*` | `components/page-heading.tsx` | inner page titles |
| Hooks: `useIsScrolled`, `useMediaQuery`, `useMetaColor`, `useIsClient`, `useClickSound`, `useSound`, `haptic` | `hooks/*`, `registry/lib/haptic` | behaviour |
| Utils: `formatCompactNumber`, `formatNumber`, `addQueryParams`, `copyText`, `decodeEmail`, `decodePhoneNumber`, `formatPhoneNumber`, `cn` | `utils/*`, `lib/utils.ts` | helpers |

---

## 14. Accessibility observations

**Strengths**
- Semantic sections, with an sr-only h2 on every untitled panel (Overview, Social links, GitHub contributions, About).
- `<dl>`/`<dt>`/`<dd>` for meta rows, with sr-only `dt` labels ("Employment Period", "Duration", …). Decorative separators are `aria-hidden`.
- `aria-current="page"` on nav. `aria-label` on icon buttons. Ongoing dates have `aria-label="Present"` on ∞.
- Every decorative layer (dimensions, notes, stripes, isometric mark) is `aria-hidden` and `pointer-events-none`.
- `useReducedMotion` in TextSwap, the isometric mark and the footer logotype; `motion-safe:` on CSS loops; loops pause off-screen.
- Touch targets enlarged on coarse pointers (`size-12` spans, `extend-touch-target`).
- Focus-visible rings on buttons and on collapsible rows (`inset-ring-2 ring/50`).

**Gaps / watch-outs**
- The greeting title is `aria-hidden` and the sr-only h2 says "About". That is fine, but the visible text is not announced.
- Base64 email and phone are written by an inline script, so no-JS visitors see empty links.
- Tooltips are hover/focus only. Contribution cells are `aria-hidden` (the totals caption carries the information).
- Several keyboard shortcuts are single letters (D, P) without modifiers, and can surprise assistive-tech users *(no opt-out seen)*.

---

## 15. Performance and implementation notes

- **Server-first:** most panels are React Server Components; only interactive leaves are client components. `dynamic()` is used for CommandMenu, BrandContextMenu, NavMobile and ScrollToTop.
- **Caching:** GitHub stars and contributions use `unstable_cache` with `revalidate: 86400`; `BUILD_TIMESTAMP` is stamped at build.
- **`optimizePackageImports`** for Hugeicons (the large icon set).
- **Static content:** all portfolio data is compiled in. Numbers are synced offline by a script, not fetched live.
- **Pre-hydration scripts** avoid layout flash and mismatches for time-dependent UI.
- **`overflow-x-clip`** (not `hidden`) is used so `position: sticky` on the header keeps working.
- **Watch-outs for a rebuild:**
  - The site targets **bleeding-edge versions** (Next 16.5, React 19.3, TS 6, Tailwind 4.3, Base UI 1.10). `AGENTS.md` warns: "This is NOT the Next.js you know… APIs, conventions, and file structure may all differ." We must read the installed Next docs before coding.
  - The registry build step (`pnpm registry:build`) is part of `build`. A portfolio-only rebuild should drop it.
  - The contributions API is a third-party service (jogruber). If it is down, the panel hides itself.

---

## 16. Live-site verification (2026-12-21)

| Check | Method | Result |
|---|---|---|
| Section order | downloaded HTML (`Accept: text/html`) | **Matches** `page.tsx`: h1 name → Overview → Social links → GitHub contributions → About → "Proudly supported by" → "Trusted by top builders on 𝕏" → "Growing with the community" → Components → Blocks → Blog → Stack → Experience → Education → Projects → Recognition → "Backed by…" |
| Panel counts | HTML | Components **51**, Blocks **14**, Blog **15**, Projects **6**, Recognition **49** |
| Header nav | HTML | Components, Blocks, Craft, Font, Sponsors |
| Footer labels | HTML | All 14 `Field` labels present in source order; Registry "80 items"; Stack versions match `package.json` |
| `<html>` | HTML | `lang="en"` plus Geist font variable classes; no `dark` class server-side (set client-side by next-themes) |
| Theme colour | HTML | `<meta name="theme-color" content="#ffffff">` server default |
| Content negotiation | fetch tool | The root URL returns **Markdown** (an llms-style index) to agent clients |
| Visual appearance, hover, animation, sound, mobile layout | — | **Not verified in a live browser.** Visuals are verified only through the 7 desktop dark-mode screenshots (§17). Mobile, light mode, sounds, haptics, the command menu, tooltips, collapsible snap and marquees remain *(unverified at runtime)*. |

---

## 17. Screenshot-based observations (`docs/sections/`)

> The prompt referred to `docs/section/`; the actual folder is **`docs/sections/`** (plural). All 7 files were inspected; none were modified. All are 2880×~1560 px, i.e. a ~1440px-wide CSS viewport at 2× density, **dark theme**.

| File | Section(s) shown | Notes and extra details |
|---|---|---|
| `Screenshot 2026-12-21 at 20.01.27.png` | Header; **FrameWidthDimension "768"**; **ProfileHeader** (isometric hatched "CD" mark with "30°" angle and dashed construction diagonals, round monochrome avatar with **"Ø160"** dimension, name, verified badge, speaker icon, tagline "I own a vintage iPhone."); handwritten "follows your cursor / click for a sound"; stripe band; **Overview** (job, location, time "09 31 PM // 1h ahead", email, phone); **Social links** (X, GitHub, LinkedIn) with "follow me" | Clock colon caught in its "off" blink phase. Frame lines continue across the viewport. The dashed diagonals of the isometric drawing extend into the gutters. |
| `…20.01.50.png` | Profile header (scrolled under the sticky header); Overview; Social links; **GitHub contributions** (Jan–Dec labels, square cells, caption "5.7K contributions, 21 Dec 2025 – 21 Dec 2026. Source: GitHub." and "Less … More"); stripe band; **Hello** "Good evening" with 2 bullets; start of "PROUDLY SUPPORTED BY" | Tagline now "Creating with code. Small details matter." (TextSwap confirmed). ScrollToTop visible at full opacity. A thin purple strip at the very top edge is most likely browser or OS chrome, not the site; the site's progress bar is foreground-coloured *(unverified)*. |
| `…20.02.02.png` | **Stack** (01–06 categories, icon badges, dashed column rule); stripe band; **Experience** first company (logo, "Melbourne, Australia (Remote)" with a blue dot), expanded position with bullets | Expanded position shows the inward-pointing (collapsed-state-swapped) chevrons glyph. ScrollToTop faded (scrolling down). |
| `…20.02.10.png` | Experience continued: skills tags; **Quaric** (two positions: Founder with tags only, Design Engineer collapsed); **Simplamo** (no current dot) | Timeline vertical line and **L-elbows** visible. GitHub nav button shows a focus ring. |
| `…20.02.17.png` | Experience end, **"Show more ⌄"** eink button; stripe; **Education** (3 schools, cap tiles, meta rows, tags); stripe; **Projects⁽⁶⁾** header and first row (link plus chevrons icons) | Confirms square eink buttons and the `PanelTitleSup` count style. |
| `…20.02.23.png` | Projects: first project expanded (description with "▲ Vercel OSS Program" underlined link, bullets, tags); two collapsed rows (mark tiles, dashed rule after the tile); "Show more"; stripe; **Recognition⁽⁴⁹⁾** first two rows | Collapsed project rows show a slightly lighter fill (hover `accent-muted`, see §7.16). |
| `…20.02.34.png` | **Footer CAD block** (rows from "DEPLOYED ON" down: Source code, License, Typeface, Stack versions, Analytics, For agents, Inspired by, Social, Approved by with signature); **interactive logotype** (hatched pixel letters) with the **"1280"** measured dimension | The top footer rows (title, Crafted by, Build, Build date, Registry) are scrolled out of view. The logotype is cropped at the baseline as designed. |

**Not covered by any screenshot:** sponsor strip contents, testimonials, numbers, Components, Blocks, Blog, the Recognition list beyond two rows, "Backed by the community", the footer's first rows, **all mobile and tablet layouts**, **light mode**, the command menu, tooltips, the context menu and the 404 page.

---

## 18. Features to preserve in replication (the "identity checklist")

These carry the reference's look. Losing any of them makes the copy read as "inspired by" rather than "reproduced":

1. **The 768px framed column**, with `border-x border-line` on header, content and footer, and 8px outer padding on mobile.
2. **Full-bleed hairlines** (`screen-line-top/bottom`) on every panel boundary, and the `--line` colour formula.
3. **45° stripe separator bands** (32px between sections, 48px into the footer).
4. **Zinc monochrome tokens** (OKLCH) for both themes; the blue `--info` used only for dots; the inverted selection.
5. **Geist Sans, Mono and Serif**; medium-weight `tracking-tight` 30px panel titles; mono for data, tags and footer values; 10px uppercase labels.
6. **Square geometry**: eink buttons, IconTiles, Tags and badges; the round avatar as the only curve.
7. **Blueprint annotations**: the frame dimension, the diameter dimension, the measured footer dimension, and the angle mark.
8. **Handwritten margin notes** with arrows, shown only where the gutter allows.
9. **The panel system**: anchor titles with a copy-link button and `(n)` counts.
10. **Overview data sheet**: IconTile rows, the live clock with rolling digits and blink, the timezone offset, and copyable obfuscated email and phone.
11. **Rotating taglines** (TextSwap, 3s).
12. **Timeline-style Experience and Education**: vertical connector, L-elbow, morphing ChevronsUpDown, meta rows with separators and ∞, tags.
13. **Collapsible rows** (Projects, Recognition) with dashed tile dividers, a link icon and "Show more" lists capped at 3.
14. **Categorised tech stack** with numbered categories and icon badges.
15. **GitHub contribution heatmap** with square cells and a caption.
16. **Grayscale-until-hover** imagery.
17. **Sticky header** with the brand mark, nav, ⌘K trigger, GitHub stars and theme toggle; the **mobile floating bottom nav**.
18. **ScrollToTop** with directional opacity.
19. **CAD title-block footer** and the **interactive hatched logotype**.
20. Keyboard shortcuts, tooltips, sounds and haptics (secondary, but part of the feel).

---

## 19. Personal content and customization points

### 19.1 Licence and brand constraints (from the reference repo)

- **Code and writing: MIT** (`LICENSE`, © 2026 Chánh Đại). Copies of substantial portions **must keep the copyright and permission notice**.
- **`TRADEMARK.md` excludes these from the MIT grant.** They **may not be reused** without permission:
  - the owner's **name, handles and domain** (`chanhdai`, `ncdai`, `chanhdai.com`)
  - **the "CD" mark and wordmark in any form, including their SVG source.** This covers `ChanhDaiMark`, `ChanhDaiWordmark`, `ChanhDaiMarkIsometric` and the footer logotype paths.
  - **avatars, portraits and likenesses** (`avatarOutline`, `avatarMonochrome`), and by extension the **signature**
  - it also says a fork must "**replace my personal details and branding** … make sure visitors can tell your site apart from mine"
- **What this means for us:** reproduce the **system** (layout, tokens, components, behaviours) under MIT with attribution. **Replace every brand artefact with Abhay's own**: his own monogram, an isometric drawing of his own monogram, his own pixel logotype, his own avatar treatment, and his own signature or none.
- **DaiViet font:** SIL OFL 1.1 (`features/font/data.ts`). Reusable if `OFL.txt` ships with it, but it is the owner's personal handwriting. A different OFL handwriting font may be the better choice for identity (decision for later).

### 19.2 Owner-specific content to replace

| Location | Content |
|---|---|
| `features/portfolio/data/user.ts` | names, username, gender, pronouns, bio, taglines, address, `timeZone`, `emailB64`, `phoneNumberB64`, website, job title, jobs, about Markdown, avatar / OG / audio URLs, keywords, `dateCreated` |
| `features/portfolio/data/social-links.ts` | X, GitHub, LinkedIn handles and URLs |
| `features/portfolio/data/experiences.tsx`, `education.ts`, `projects.tsx`, `tech-stack.tsx`, `awards.tsx`, `certifications.ts`, `intellectual-property.ts`, `recognition.ts`, `testimonials.tsx`, `numbers.json`, `timeline.ts`, `insights.ts` | all career content |
| `features/sponsor/data.tsx`, `features/bookmark/data.tsx` | sponsors and bookmarks |
| `features/doc/content/blog/*`, `components/*` | posts and component docs |
| `config/site.ts` | `SOURCE_CODE_GITHUB_REPO`, `SPONSORSHIP_URL`, `UTM_PARAMS`, `MAIN_NAV` |
| `components/site-footer-cad.tsx` | `SITE_TITLE`, `INSPIRED_BY`, OpenPanel link |
| `app/layout.tsx`, `app/(app)/page.tsx` | `authors`, `creator`, favicons, `rel="me"` link |
| `components/chanhdai-*.tsx`, `chanhdai-mark-isometric.tsx`, `site-footer-brand.tsx`, `brand-context-menu.tsx` | brand artwork and brand menu |
| Handwritten note copy | "follows your cursor…", "follow me", "big thanks", "made my day…", "free to copy…", "same deal…" |

### 19.3 Mapping to Abhay's content (from `docs/ABOUT_ME.md`; which sections are included is settled by the screenshots in §22)

| Reference section | Abhay content available today | Status |
|---|---|---|
| Profile header (name, taglines, avatar) | Name, AI undergraduate identity, interests; photo `docs/WhatsApp Image 2026-12-21 at 19.04.21.jpeg` (would need an outline and a monochrome treatment to match) | ✅ available |
| Overview (job, location, time, email) | "B.Tech AI student @ MITS Gwalior" row; Gwalior, MP, India; `Asia/Kolkata`; email `work.abhay03@gmail.com` (approved). **Phone excluded** (§22.4). | ✅ |
| Social links | X `Abhayraj03_`, GitHub `Abhayraj0302`, LinkedIn: all approved in `ABOUT_ME.md` | ✅ |
| GitHub contributions | handle `Abhayraj0302` | ✅ |
| Hello / About bullets | Professional introduction, interests | ✅ |
| Stack (categorised) | Kotlin, Jetpack Compose, Android SDK, Python, FastAPI, C++, Java, Agentic AI / RAG tools, dev tools | ✅ (levels partly placeholder) |
| Experience | Smart India Hackathon 2026, college hackathon, clubs (Aerospace Club, GSX Gwalior); no jobs yet | ⚠️ could be reframed as "Experience & activities" |
| Education | MITS Gwalior, B.Tech AI, 2nd year; graduation year placeholder | ✅ |
| Projects | SpendLite, LoopIn, SkillPilot-AI | ✅ (links and screenshots placeholder) |
| Recognition | none verified yet | ❌ |
| Components / Blocks / registry, Blog, Sponsors carousel, Testimonials, Numbers, Sponsors | none | ❌ (these sections exist because of the owner's open-source business) |
| Footer CAD block | can carry Abhay's own build, stack, source, social and typeface | ✅ |

---

## 20. Technical considerations and implementation challenges

1. **Toolchain versions.** The reference is on Next 16.5 / React 19.3 / TS 6 / Tailwind 4.3 / Base UI 1.10. We should choose current stable versions at implementation time and read the installed Next docs, as `AGENTS.md` instructs. Base UI (not Radix) shapes the `render` prop pattern used throughout (`<Button render={<a …/>} nativeButton={false}>`).
2. **Screen-line technique.** The 200vw pseudo-elements need `overflow-x-clip` on every ancestor at viewport width (header, main, footer). `-z-1` layering needs `isolate` on the root (`AppLayoutRoot`).
3. **The `--line` colour-mix** depends on both variables being redefined on the same element as `.dark` (`<html>`). Moving the theme class to `<body>` would break it.
4. **Pre-hydration inline scripts** (clock, greeting, email decode) are serialised with `Function.prototype.toString()`, so those functions must stay self-contained. This pattern breaks easily under minifier or refactor changes.
5. **The isometric mark and pixel logotype** are hand-built SVGs (363 lines; a 32-unit glyph grid). **We must design our own** (§19.1), which is the largest design task in the replication.
6. **Avatar dual-image theme swap** needs two processed versions of Abhay's photo (an outline drawing and a monochrome image).
7. **External data:** the GitHub stars token (`GITHUB_API_TOKEN`) and the third-party contributions API; both cache for 24h and fall back gracefully.
8. **Sound assets** (`soundcn` data) and `tiks`. These are optional extras but part of the feel; the pronunciation audio would need Abhay's own recording.
9. **Registry coupling.** The header, command menu and home sections import registry and doc data (`__blocks__.json`, `getAllDocs`, `getComponentDocs`). A portfolio-only build must cut these dependencies.
10. **Collapsible animation.** The reference snaps the panels open. If we want smooth height we would be *deviating*; to stay faithful we keep the snap.
11. **Analytics and ads** are env-gated and can be left out without visual change.

---

## 21. Summary

- **Architecture:**
  - A Next.js App Router app with route groups for chrome-wrapped pages `(app)`, agent Markdown `(llms)`, feeds `(rss)` and previews `(preview)`.
  - The home page is a server-rendered stack of `Panel` sections fed by a typed data layer (`features/portfolio/data`).
  - Interactivity comes from small client components using Motion, Base UI and hotkeys.
- **Design:**
  - A monochrome zinc, Geist-typed, square-cornered, 768px-column **technical drawing**.
  - Full-bleed hairlines, hatched separator bands, dimension annotations and handwritten margin notes.
  - The CAD title-block footer and the cursor-reactive isometric and logotype art are the signature moments.

**Sections available for replication:** Header, Frame dimension, Profile header, Overview, Social links, GitHub contributions, Hello/About, Supporters strip, Testimonials, Numbers, Components, Blocks, Blog, Stack, Experience, Education, Projects, Recognition, Sponsors, CAD footer + logotype, Mobile bottom nav, ScrollToTop, Command menu, Inner-page shell (`PageHeading`).

**Components available for replication:** see §13.

---

## 22. Section selection and pending decisions

> **Basis:** the owner selected sections by providing screenshots in `docs/sections/` (7 files, desktop, dark theme). A section that appears in a screenshot is **included**; a section that appears in none is **excluded**. These are settled decisions and are not asked again below. §22.4 lists only what the screenshots cannot answer.

### 22.1 Screenshot → reference section mapping

| # | Screenshot | Reference section(s) shown | Source component(s) |
|---|---|---|---|
| 1 | `Screenshot 2026-12-21 at 20.01.27.png` | Site header · frame width dimension ("768") · **profile header** (isometric mark, "30°" angle, Ø160 avatar, name, verified badge, pronounce button, rotating tagline, "follows your cursor / click for a sound" note) · stripe separator · **overview** (job, location, live time, email, phone) · **social links** with the "follow me" note | `SiteHeader`, `FrameWidthDimension`, `ProfileHeader`, `Overview`, `SocialLinks` |
| 2 | `…20.01.50.png` | Overview and social links (scrolled) · **GitHub contributions** heatmap and caption · stripe separator · **Hello / About** ("Good evening" plus 2 bullets) · ScrollToTop. The bottom edge shows only the cut-off "PROUDLY SUPPORTED BY" label, i.e. scroll context, not a selected section (§22.3). | `GitHubContributions`, `Hello`, `ScrollToTop` |
| 3 | `…20.02.02.png` | **Stack** (6 numbered categories with icon badges) · stripe separator · **Experience** (first company, expanded position) | `TechStack`, `Experiences` |
| 4 | `…20.02.10.png` | **Experience** continued (skill tags, multi-position company, collapsed positions, timeline connector and L-elbows, current-employer dot) | `ExperienceItem`, `ExperiencePositionItem` |
| 5 | `…20.02.17.png` | **Experience** "Show more" button · stripe separator · **Education** (3 schools) · stripe separator · **Projects⁽⁶⁾** header and first row | `Experiences`, `Education`, `Projects` |
| 6 | `…20.02.23.png` | **Projects** (expanded row with description, bullets and tags; collapsed rows; "Show more") · stripe separator · **Recognition⁽⁴⁹⁾** header and first rows | `ProjectItem`, `CollapsibleList`, `Recognition` |
| 7 | `…20.02.34.png` | **Footer CAD title block** (Deployed on, Source code, License, Typeface, Stack, Analytics, For agents, Inspired by, Social, Approved by with signature) · **interactive hatched logotype** · measured "1280" dimension | `SiteFooterCad`, `SiteFooterInteractiveLogotype` |

The header appears in all 7 screenshots with every element visible: brand mark, nav links, search ⌘K trigger, GitHub stars button and theme toggle.

### 22.2 Included sections (final home order)

```text
SiteHeader (sticky)                         ── all screenshots
FrameWidthDimension "768"                   ── #1
ProfileHeader                               ── #1, #2
  ├ isometric brand mark (cursor highlight, click sound) + handwritten note
  ├ avatar Ø160 (+ diameter dimension), name, verified badge, pronounce button
  └ rotating taglines (TextSwap)
Separator
Overview (job · location · live time · email · phone)   ── #1, #2
SocialLinks (+ "follow me" note)                        ── #1, #2
GitHubContributions                                     ── #2
Separator
Hello / About (time-of-day greeting + bullets)          ── #2
Separator
TechStack                                               ── #3
Separator
Experiences (first 3 + Show more)                       ── #3, #4, #5
Separator
Education                                               ── #5
Separator
Projects (first 3 + Show more)                          ── #5, #6
Separator
Recognition (first 3 + Show more)                       ── #6
SiteFooterCad + interactive logotype + measured width   ── #7
```

**Chrome and behaviours kept because they are visible in the screenshots or are the mobile counterpart of a visible element:**
- sticky header: brand mark, nav, ⌘K command-menu trigger, GitHub stars button, theme toggle
- ScrollToTop (#2–#7)
- the mobile bottom nav (the header's mobile form, §6.2)
- the stripe separators, full-bleed lines and frame
- the dimension annotations, handwritten notes and arrows
- the click sound advertised by the note in #1
- tooltips, hover fills and grayscale-to-colour logos

**Recognition stays even though `ABOUT_ME.md` has no verified awards yet.** Only how to fill it is open (§22.4, question 2).

### 22.3 Excluded sections (absent from every screenshot)

| Reference section | Component | Notes |
|---|---|---|
| "Proudly supported by" sponsor strip | `SponsorsCarousel` | Only its label is cut off at the bottom of #2 |
| "Trusted by top builders on 𝕏" testimonials | `Testimonials` | |
| "Growing with the community" stats | `Numbers` | |
| Components⁽⁵¹⁾ | `Components` | |
| Blocks⁽¹⁴⁾ | `Blocks` | |
| Blog⁽¹⁵⁾ | `Blog` | |
| "Backed by the community" sponsors | `Sponsors` | |

**What follows from these exclusions:**
- The inner routes that serve only these sections are out of scope: `/components`, `/blocks`, `/blog`, `/craft`, `/font`, `/sponsors`, `/testimonials`, `/bookmarks`, `/insights`, `/timeline`, the registry, RSS and preview routes, and the Daikanoid 404 game. So are their command-menu groups.
- **Separator rule:** in the reference, `Hello` closes with its own internal stripe band, which was the hand-off into the now-removed social-proof group. With that group gone, `Hello`'s internal band and the page-level `Separator` would stack into two bands. Exactly one band must sit between About and Stack to match the screenshot rhythm.

### 22.4 Owner decisions (confirmed 2026-12-21)

| # | Topic | Decision | Effect on the build |
|---|---|---|---|
| 1 | Header nav | **Remove the links that point to excluded sections.** All five (Components, Blocks, Craft, Font, Sponsors) do. | The header keeps the brand mark, ⌘K command-menu trigger and theme toggle, with no text nav. `MOBILE_NAV` shrinks to **Home** only, so the mobile bottom nav shows just the ⌘K trigger; its hamburger is dropped *(implementation default)*. `g>…` shortcuts to removed pages go. |
| 2 | Experience vs Recognition | **Smart India Hackathon 2026 counts as Experience.** | SIH becomes an `Experience` entry: role "Technical team member", team of 4, front-end built from scratch, AI-generated-image detection, selected in the college-level round. Wording follows `ABOUT_ME.md`, with its placeholder for the exact problem statement still open. |
| 3 | Brand mark | **"AR" monogram.** | Design an AR pixel mark on the reference's 32-unit grid for the header; an isometric hatched version for the profile hero (same cursor highlight, press and click sound); and a hatched pixel logotype for the footer. No owner artwork is reused (§19.1). |
| 4 | Avatar | **Yes: a line-drawing (outline) version.** | Light mode: outline line-drawing derived from `docs/WhatsApp Image 2026-12-21 at 19.04.21.jpeg`. Dark mode: monochrome version of the same photo, as in the reference's dual-image swap. |
| 5 | Contact rows | **Email only.** | Overview keeps job, location, live time and **email** (`work.abhay03@gmail.com`, base64-obfuscated with Shift+E copy). The phone row and its Shift+P shortcut are removed. |
| 6 | Pronounce-my-name | **Not for now; may be added later.** | Remove the button and its P hotkey. Keep the `namePronunciationUrl` field optional in the data type so it can return without refactoring. |
| 7 | Footer fields | **Replace the reference-only fields with something creative.** | Proposal in §22.5. |
| 8 | Public source code | **No source-code link for now.** | Remove the header **GitHub stars** button and the footer **Source code** cell. The GitHub **profile** link and the contributions heatmap stay (handle `Abhayraj0302`, approved in `ABOUT_ME.md`). |
| 9 | Theme | **Default to dark, as in the screenshots.** | `ThemeProvider defaultTheme="dark"` with the toggle kept. Server `theme-color` defaults to `#09090b` and `<html>` renders with `dark` first, to avoid a light flash. |
| 10 | Toolchain | **Same tools as the original.** | Next.js App Router, React, TypeScript, Tailwind CSS v4, shadcn/ui on Base UI, Motion, Geist (`geist` package), Hugeicons + lucide + Tabler, next-themes, react-hotkeys-hook, cmdk, torph, date-fns, pnpm. Registry-only tooling is left out (§2). |
| 11 | Document | **The old `REFERENCE_ANALYSIS.md` was deleted by the owner.** | This file is the single reference analysis. |

**Socials in the Social links panel:** X (`Abhayraj03_`), GitHub (`Abhayraj0302`) and LinkedIn are all marked "Approved for portfolio use" in `ABOUT_ME.md`. They match the reference's three buttons one to one.

### 22.5 Footer proposal: an "engineering title block" for Abhay

The reference's footer is modelled on a drawing's title block but fills it with web-specific fields. The creative replacement **leans fully into the drawing metaphor** with fields a real title block carries. The cell styles stay the same: 10px uppercase labels, mono values, 1px `bg-line` grid, 2 → 4 columns.

| Cell | Value (example) | Replaces | Notes |
|---|---|---|---|
| Drawn by | AR (link to X) | Crafted by | |
| Drawing no. | `AR-2026-001`, from the build commit or date | Build | Unique per deploy |
| Date | build date | Build date | Same `BUILD_TIMESTAMP` mechanism |
| Scale | `1:1` | Registry | Pure flavour |
| Sheet | `1 of 1` | Deployed on | |
| Coordinates (2 columns) | `26.2183° N, 78.1828° E · Gwalior, IN` | Stack | Echoes the location row |
| Now building | the current project, e.g. SkillPilot-AI | Analytics | Content from `ABOUT_ME.md` |
| Currently learning | e.g. Agentic AI · RAG · FastAPI | For agents | |
| Material (2 columns) | Kotlin · Jetpack Compose · Python · Next.js | Inspired by | Short tool list as a "bill of materials" |
| Social | X, GitHub, LinkedIn | Social | Unchanged |
| Approved by | AR signature or the typed name (§22.6) | Approved by | |

The License and Typeface cells are dropped. There is no public source to license (decision 8), and the typeface is Geist, which is not Abhay's own.

### 22.6 Still open (small, can be settled during implementation)

1. **Club roles (Aerospace Club, GSX Gwalior) and the 12-hour college hackathon.** Decision 2 covers SIH only. The default is to list both clubs and the hackathon as further Experience entries, which the reference's multi-company layout supports.
2. **Recognition with no verified entries.** The panel is selected (#6), but `ABOUT_ME.md` lists no awards or certificates. The default is to **build the panel and keep it hidden until the first verified entry exists**, with no placeholder text on the public page.
3. **"Approved by" in the footer.** Use a scanned version of your handwritten signature, or set "ABHAY RAJ YADAV" under a hand-drawn AR stroke?
4. **Handwriting font for the margin notes.** The reference's DaiViet is the owner's own handwriting. The default replacement is an OFL handwriting font from Google Fonts (e.g. Caveat), chosen at implementation.
5. **Job-row wording in Overview.** The default is "B.Tech AI student @ MITS Gwalior", linking to the Education section, as the reference's job row links to Experience.
