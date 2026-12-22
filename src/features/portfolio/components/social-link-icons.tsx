import { siLeetcode } from "simple-icons"

import { BrandIcon, GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons"
import type { SocialName } from "@/features/portfolio/data/social-links"

/**
 * Presentation binding for social profiles, keyed by `SocialName` so it
 * stays exhaustive with the data.
 */
export const SOCIAL_ICONS: Record<SocialName, React.JSX.Element> = {
  x: <XIcon />,
  github: <GitHubIcon />,
  linkedin: <LinkedInIcon />,
  leetcode: <BrandIcon icon={siLeetcode} />,
}
