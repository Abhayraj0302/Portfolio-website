import type { SocialProfile } from "@/features/portfolio/types/social-links"

/**
 * Keyed registry of social profiles. Icons are bound separately in
 * `social-link-icons.tsx`, keyed by the same `SocialName`.
 */
export const SOCIAL = {
  x: {
    title: "𝕏",
    handle: "@Abhayraj03_",
    href: "https://x.com/Abhayraj03_",
  },
  github: {
    title: "GitHub",
    handle: "Abhayraj0302",
    href: "https://github.com/Abhayraj0302",
  },
  linkedin: {
    title: "LinkedIn",
    handle: "abhay-raj-yadav",
    href: "https://www.linkedin.com/in/abhay-raj-yadav-32576739a",
  },
  leetcode: {
    title: "LeetCode",
    handle: "abhayraj03",
    href: "https://leetcode.com/u/abhayraj03/",
  },
} satisfies Record<string, SocialProfile>

export type SocialName = keyof typeof SOCIAL

export type SocialLink = SocialProfile & { name: SocialName }

export const SOCIAL_LINKS: SocialLink[] = (
  Object.entries(SOCIAL) as [SocialName, SocialProfile][]
).map(([name, profile]) => ({ name, ...profile }))
