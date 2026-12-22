import { Education } from "@/features/portfolio/components/education"
import { Experiences } from "@/features/portfolio/components/experiences"
import { FrameWidthDimension } from "@/features/portfolio/components/frame-width-dimension"
import { GitHubContributions } from "@/features/portfolio/components/github-contributions"
import { Hello } from "@/features/portfolio/components/hello"
import { Overview } from "@/features/portfolio/components/overview"
import { ProfileHeader } from "@/features/portfolio/components/profile-header"
import { Projects } from "@/features/portfolio/components/projects"
import {
  HAS_RECOGNITION,
  Recognition,
} from "@/features/portfolio/components/recognition"
import { SocialLinks } from "@/features/portfolio/components/social-links"
import { TechStack } from "@/features/portfolio/components/tech-stack"

export default function HomePage() {
  return (
    <div className="[--separator-height:--spacing(6)] **:data-[slot=panel]:scroll-mt-[calc(var(--header-height)+var(--separator-height))]">
      <div className="mx-auto md:max-w-3xl">
        <FrameWidthDimension />
        <ProfileHeader />
        <Separator />

        <Overview />
        <SocialLinks />
        <GitHubContributions />
        <Separator />

        <Hello />
        <Separator />

        <TechStack />
        <Separator />

        <Experiences />
        <Separator />

        <Education />
        <Separator />

        <Projects />

        {/* The footer opens with its own stripe band, so the last section
            needs no separator of its own. */}
        {HAS_RECOGNITION && (
          <>
            <Separator />
            <Recognition />
          </>
        )}
      </div>
    </div>
  )
}

function Separator() {
  return (
    <div className="stripe-divider h-(--separator-height) w-full border-x border-x-line" />
  )
}
