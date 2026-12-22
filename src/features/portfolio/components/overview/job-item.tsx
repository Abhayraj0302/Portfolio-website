import { CodeXmlFreeIcons, GraduationCapIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import {
  IntroItem,
  IntroItemContent,
  IntroItemIcon,
  IntroItemLink,
} from "./intro-item"

type JobItemProps = {
  title: string
  company: string
  href: string
}

export function JobItem({ title, company, href }: JobItemProps) {
  return (
    <IntroItem className="sm:col-span-2">
      <IntroItemIcon>{getJobIcon(title)}</IntroItemIcon>

      <IntroItemContent>
        {title} <span aria-label="at">@</span>
        <IntroItemLink className="ml-0.5 font-medium" href={href} target="_self" rel="">
          {company}
        </IntroItemLink>
      </IntroItemContent>
    </IntroItem>
  )
}

function getJobIcon(title: string) {
  if (/(student|b\.tech|degree)/i.test(title)) {
    return <HugeiconsIcon icon={GraduationCapIcon} strokeWidth={1.75} />
  }

  return <HugeiconsIcon icon={CodeXmlFreeIcons} strokeWidth={1.75} />
}
