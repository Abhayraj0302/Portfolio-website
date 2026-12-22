import "server-only"

import { SOCIAL } from "./social-links"
import { getCachedContributions } from "./get-cached-contributions"

export function getGitHubContributions() {
  return getCachedContributions(SOCIAL.github.handle)
}
