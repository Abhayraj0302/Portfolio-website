import {
  AiIdeaIcon,
  Message01Icon,
  Wallet01Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "spendlite",
    title: "SpendLite",
    period: { start: "04.2026", end: "08.2026" },
    link: "https://github.com/Abhayraj0302/SpendLite-App",
    skills: [
      "Kotlin",
      "Jetpack Compose",
      "MVVM",
      "Clean Architecture",
      "Hilt",
      "Room",
      "Firebase Auth",
      "Cloud Firestore",
      "Coroutines",
      "Navigation Compose",
    ],
    description: `Offline-first expense tracker for Android, designed and built from scratch.
- Income and expense tracking with categories, a running-balance dashboard and monthly summaries
- Room as the local source of truth, synchronised with Cloud Firestore
- Email/password and Google sign-in with authentication timeout guards
- Aggregation offloaded to \`Dispatchers.Default\`; \`graphicsLayer\` animations to avoid extra recompositions
- 14 JVM unit tests for core logic
`,
    icon: <HugeiconsIcon icon={Wallet01Icon} strokeWidth={1.75} />,
  },
  {
    id: "loopin",
    title: "LoopIn",
    period: { start: "08.2026", end: "09.2026" },
    link: "https://github.com/Abhayraj0302/Loopin",
    skills: [
      "Kotlin",
      "Jetpack Compose",
      "MVVM",
      "Clean Architecture",
      "Hilt",
      "Coroutines & Flow",
      "Firebase Auth",
      "Cloud Firestore",
      "FCM",
      "Cloud Functions",
    ],
    description: `Real-time messaging app for Android, designed and built from scratch.
- Real-time messages with typing indicators, read receipts and image sharing
- Firestore snapshot listeners bridged through Kotlin \`callbackFlow\`
- Atomic username reservation with Firestore transactions and live availability checks
- Push notifications with Firebase Cloud Messaging and per-user preferences
- Images resized from 12 MP to 1024 px with a 700 KB upload cap
`,
    icon: <HugeiconsIcon icon={Message01Icon} strokeWidth={1.75} />,
  },
  {
    id: "skillpilot-ai",
    title: "SkillPilot-AI",
    period: { start: "11.2026" },
    link: "https://github.com/Abhayraj0302/SkillPilot-AI",
    skills: ["Android", "Kotlin", "FastAPI", "AI"],
    description: `An AI project in active development. I'm building its Android application from scratch, alongside FastAPI and AI tooling in the wider stack.`,
    icon: <HugeiconsIcon icon={AiIdeaIcon} strokeWidth={1.75} />,
  },
]
