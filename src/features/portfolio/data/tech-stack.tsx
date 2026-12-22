import {
  AiBrain01Icon,
  DatabaseIcon,
  Navigation03Icon,
  WorkflowSquare03Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { IconBrandVscode } from "@tabler/icons-react"
import {
  siAndroid,
  siAndroidstudio,
  siCplusplus,
  siFastapi,
  siFirebase,
  siGit,
  siGithub,
  siIntellijidea,
  siJetpackcompose,
  siKotlin,
  siLangchain,
  siLanggraph,
  siMongodb,
  siOpenjdk,
  siPostgresql,
  siPython,
  siSqlite,
} from "simple-icons"

import { BrandIcon } from "@/components/icons"

import type { TechStack } from "../types/tech-stack"

const Hi = ({ icon }: { icon: typeof DatabaseIcon }) => (
  <HugeiconsIcon icon={icon} strokeWidth={1.75} />
)

// Levels are kept in docs/ABOUT_ME.md; the section shows tools, not levels.
export const TECH_STACK: TechStack[] = [
  // 01 Language
  { key: "kotlin", title: "Kotlin", href: "https://kotlinlang.org", icon: <BrandIcon icon={siKotlin} />, categories: ["Language"] },
  { key: "python", title: "Python", href: "https://www.python.org", icon: <BrandIcon icon={siPython} />, categories: ["Language"] },
  { key: "java", title: "Java", href: "https://openjdk.org", icon: <BrandIcon icon={siOpenjdk} />, categories: ["Language"] },
  { key: "cpp", title: "C++", href: "https://isocpp.org", icon: <BrandIcon icon={siCplusplus} />, categories: ["Language"] },

  // 02 Android
  { key: "compose", title: "Jetpack Compose", href: "https://developer.android.com/compose", icon: <BrandIcon icon={siJetpackcompose} />, categories: ["Android"] },
  { key: "android-sdk", title: "Android SDK", href: "https://developer.android.com", icon: <BrandIcon icon={siAndroid} />, categories: ["Android"] },
  { key: "hilt", title: "Hilt", href: "https://dagger.dev/hilt", icon: <Hi icon={WorkflowSquare03Icon} />, categories: ["Android"] },
  { key: "room", title: "Room", href: "https://developer.android.com/training/data-storage/room", icon: <BrandIcon icon={siSqlite} />, categories: ["Android"] },
  { key: "navigation-compose", title: "Navigation Compose", href: "https://developer.android.com/develop/ui/compose/navigation", icon: <Hi icon={Navigation03Icon} />, categories: ["Android"] },
  { key: "coroutines", title: "Coroutines/Flow", href: "https://kotlinlang.org/docs/coroutines-overview.html", icon: <BrandIcon icon={siKotlin} />, categories: ["Android"] },

  // 03 Backend & Database
  { key: "fastapi", title: "FastAPI", href: "https://fastapi.tiangolo.com", icon: <BrandIcon icon={siFastapi} />, categories: ["Backend & Database"] },
  { key: "postgresql", title: "PostgreSQL", href: "https://www.postgresql.org", icon: <BrandIcon icon={siPostgresql} />, categories: ["Backend & Database"] },
  { key: "mongodb", title: "MongoDB", href: "https://www.mongodb.com", icon: <BrandIcon icon={siMongodb} />, categories: ["Backend & Database"] },
  { key: "firebase-auth", title: "Firebase Auth", href: "https://firebase.google.com/products/auth", icon: <BrandIcon icon={siFirebase} />, categories: ["Backend & Database"] },
  { key: "firestore", title: "Cloud Firestore", href: "https://firebase.google.com/products/firestore", icon: <Hi icon={DatabaseIcon} />, categories: ["Backend & Database"] },
  { key: "fcm", title: "FCM", href: "https://firebase.google.com/products/cloud-messaging", icon: <BrandIcon icon={siFirebase} />, categories: ["Backend & Database"] },

  // 04 AI
  { key: "rag", title: "RAG", href: "https://en.wikipedia.org/wiki/Retrieval-augmented_generation", icon: <Hi icon={AiBrain01Icon} />, categories: ["AI"] },
  { key: "langchain", title: "LangChain", href: "https://www.langchain.com", icon: <BrandIcon icon={siLangchain} />, categories: ["AI"] },
  { key: "langgraph", title: "LangGraph", href: "https://www.langchain.com/langgraph", icon: <BrandIcon icon={siLanggraph} />, categories: ["AI"] },

  // 05 Tools
  { key: "git", title: "Git", href: "https://git-scm.com", icon: <BrandIcon icon={siGit} />, categories: ["Tools"] },
  { key: "github", title: "GitHub", href: "https://github.com", icon: <BrandIcon icon={siGithub} />, categories: ["Tools"] },
  { key: "android-studio", title: "Android Studio", href: "https://developer.android.com/studio", icon: <BrandIcon icon={siAndroidstudio} />, categories: ["Tools"] },
  { key: "intellij-idea", title: "IntelliJ IDEA", href: "https://www.jetbrains.com/idea/", icon: <BrandIcon icon={siIntellijidea} />, categories: ["Tools"] },
  { key: "vscode", title: "VS Code", href: "https://code.visualstudio.com", icon: <IconBrandVscode strokeWidth={1.75} />, categories: ["Tools"] },
]
