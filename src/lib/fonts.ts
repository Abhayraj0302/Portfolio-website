import { Caveat } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { GeistSans } from "geist/font/sans"

const fontHandwritten = Caveat({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-handwritten",
})

export const fontVariables = [
  GeistSans.variable,
  GeistMono.variable,
  fontHandwritten.variable,
  "[--font-sans:var(--font-geist-sans)]",
  "[--font-mono:var(--font-geist-mono)]",
].join(" ")
