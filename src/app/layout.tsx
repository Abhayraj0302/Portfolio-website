import "@/styles/globals.css"

import type { Metadata, Viewport } from "next"
import dynamic from "next/dynamic"

import { META_THEME_COLORS, SITE_INFO } from "@/config/site"
import { fontVariables } from "@/lib/fonts"
import { cn } from "@/lib/utils"
import { introBootScript } from "@/components/intro/intro-boot"
import { IntroReveal } from "@/components/intro/intro-reveal"
import { Providers } from "@/components/providers"
import { SiteBottomNav } from "@/components/site-bottom-nav"
import { SiteFooterCad } from "@/components/site-footer-cad"
import { SiteHeader } from "@/components/site-header"
import { USER } from "@/features/portfolio/data/user"

const ScrollToTop = dynamic(() =>
  import("@/components/scroll-to-top").then((mod) => mod.ScrollToTop)
)

// Dark is the default; only an explicit light choice switches the meta color.
const themeScript = String.raw`
  try {
    var t = localStorage.theme;
    var light = t === 'light' || (t === 'system' && window.matchMedia('(prefers-color-scheme: light)').matches);
    if (light) {
      document.querySelector('meta[name="theme-color"]').setAttribute('content', '${META_THEME_COLORS.light}')
    }
  } catch (_) {}
  try {
    if (/(Mac|iPhone|iPod|iPad)/i.test(navigator.platform)) {
      document.documentElement.classList.add('os-macos')
    }
  } catch (_) {}
`

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.url),
  title: {
    template: `%s – ${SITE_INFO.name}`,
    default: `${USER.displayName} – ${USER.jobTitle}`,
  },
  description: SITE_INFO.description,
  keywords: SITE_INFO.keywords,
  authors: [{ name: USER.displayName, url: SITE_INFO.url }],
  creator: USER.displayName,
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: META_THEME_COLORS.dark,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={cn("dark", fontVariables)} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          dangerouslySetInnerHTML={{ __html: `(${introBootScript.toString()})()` }}
        />
      </head>

      <body>
        <Providers>
          <div className="group/layout relative isolate">
            <SiteHeader />
            <main className="max-w-screen overflow-x-clip px-2">{children}</main>
            <SiteFooterCad />
            <div
              className="pointer-events-none fixed inset-x-0 bottom-0 z-50 lg:hidden"
              aria-hidden
            >
              <div className="h-(--fade-bottom-height) bg-linear-to-b from-transparent to-background mask-linear-[to_top,var(--background)_25%,transparent] backdrop-blur-[1px]" />
              <div className="bg-background pb-[env(safe-area-inset-bottom,0)]" />
            </div>
            <SiteBottomNav />
            <ScrollToTop />
            <IntroReveal />
          </div>
        </Providers>
      </body>
    </html>
  )
}
