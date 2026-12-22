import {
  CodeXmlIcon,
  Rocket01Icon,
  Settings02Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "gsx-gwalior",
    companyName: "GSX Gwalior Club",
    companyIcon: <HugeiconsIcon icon={UserGroupIcon} strokeWidth={1.75} />,
    location: "Gwalior, India",
    locationType: "On-site",
    positions: [
      {
        id: "1",
        title: "Technical Team Member",
        employmentPeriod: { start: "09.2026" },
        employmentType: "Club",
        icon: <HugeiconsIcon icon={CodeXmlIcon} strokeWidth={1.75} />,
        description: "- Created the club website, built from scratch.",
        skills: ["Web development"],
      },
    ],
  },
  {
    id: "aerospace-club-mits",
    companyName: "Aerospace Club, MITS",
    companyIcon: <HugeiconsIcon icon={UserGroupIcon} strokeWidth={1.75} />,
    location: "MITS Gwalior",
    locationType: "On-site",
    positions: [
      {
        id: "1",
        title: "Technical Team Member",
        employmentPeriod: { start: "09.2026" },
        employmentType: "Club",
        icon: <HugeiconsIcon icon={Settings02Icon} strokeWidth={1.75} />,
        description:
          "- Maintains and works with the club's technical equipment and technical responsibilities.",
      },
    ],
  },
  {
    id: "sih-2026",
    companyName: "Smart India Hackathon 2026",
    companyIcon: <HugeiconsIcon icon={Rocket01Icon} strokeWidth={1.75} />,
    location: "MITS Gwalior",
    locationType: "On-site",
    positions: [
      {
        id: "1",
        title: "Technical Team Member",
        employmentType: "Hackathon",
        icon: <HugeiconsIcon icon={CodeXmlIcon} strokeWidth={1.75} />,
        description: `- Built the front-end of the team's web application from scratch, as one of 4 members.
- Worked on a system for detecting AI-generated images.
- Selected from the college-level round.`,
        skills: ["Front-end", "Web", "AI image detection", "Teamwork"],
      },
    ],
  },
  {
    id: "hackignite-2025",
    companyName: "HackIgnite 2025",
    companyIcon: <HugeiconsIcon icon={Rocket01Icon} strokeWidth={1.75} />,
    location: "MITS Gwalior",
    locationType: "On-site",
    positions: [
      {
        id: "1",
        title: "Participant",
        employmentType: "Hackathon",
        icon: <HugeiconsIcon icon={CodeXmlIcon} strokeWidth={1.75} />,
        description: `- First hackathon: a 12-hour, college-level event.
- Finished in the top 10.`,
      },
    ],
  },
  {
    id: "nakshatra",
    companyName: "Nakshatra",
    companyIcon: <HugeiconsIcon icon={Rocket01Icon} strokeWidth={1.75} />,
    location: "National level",
    positions: [
      {
        id: "1",
        title: "Volunteer",
        employmentType: "Hackathon",
        icon: <HugeiconsIcon icon={UserGroupIcon} strokeWidth={1.75} />,
        description: "- Volunteered at a national-level 12-hour hackathon.",
      },
    ],
  },
]

export const VISIBLE_EXPERIENCES = EXPERIENCES.filter((item) => !item.draft)
