import {
  AiBrain01Icon,
  AiChat02Icon,
  AiMagicIcon,
  ApiIcon,
  HardDriveIcon,
  InternetIcon,
  Layers01Icon,
  Navigation03Icon,
  Shield01Icon,
  VectorSquareIcon,
  WifiDisconnected01Icon,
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
  siGradle,
  siIntellijidea,
  siJetpackcompose,
  siJsonwebtokens,
  siJunit5,
  siKotlin,
  siLangchain,
  siMaterialdesign,
  siMongodb,
  siPostman,
  siPython,
} from "simple-icons"

import { BrandIcon } from "@/components/icons"

import type { TechStack } from "../types/tech-stack"

/** Generic outline icon, for concepts and libraries without a brand logo */
const Hi = ({ icon }: { icon: typeof ApiIcon }) => (
  <HugeiconsIcon icon={icon} strokeWidth={1.75} />
)

// Items render in this order within each category. Skill levels are kept in
// docs/ABOUT_ME.md only; the section shows tools, not levels.
export const TECH_STACK: TechStack[] = [
  // 01 Language
  { key: "cpp", title: "C++", href: "https://isocpp.org", icon: <BrandIcon icon={siCplusplus} />, categories: ["Language"] },
  { key: "kotlin", title: "Kotlin", href: "https://kotlinlang.org", icon: <BrandIcon icon={siKotlin} />, categories: ["Language"] },
  { key: "python", title: "Python", href: "https://www.python.org", icon: <BrandIcon icon={siPython} />, categories: ["Language"] },

  // 02 Android
  { key: "compose", title: "Jetpack Compose", href: "https://developer.android.com/compose", icon: <BrandIcon icon={siJetpackcompose} />, categories: ["Android"] },
  { key: "android-sdk", title: "Android SDK", href: "https://developer.android.com", icon: <BrandIcon icon={siAndroid} />, categories: ["Android"] },
  { key: "material-3", title: "Material 3", href: "https://m3.material.io", icon: <BrandIcon icon={siMaterialdesign} />, categories: ["Android"] },
  { key: "mvvm", title: "MVVM Architecture", href: "https://developer.android.com/topic/architecture", icon: <Hi icon={Layers01Icon} />, categories: ["Android"] },
  { key: "hilt", title: "Dependency Injection (Hilt)", href: "https://dagger.dev/hilt", icon: <Hi icon={WorkflowSquare03Icon} />, categories: ["Android"] },
  { key: "local-persistence", title: "Local Persistence (Room, DataStore)", href: "https://developer.android.com/training/data-storage/room", icon: <Hi icon={HardDriveIcon} />, categories: ["Android"] },
  { key: "networking", title: "Networking (Retrofit, OkHttp)", href: "https://square.github.io/retrofit/", icon: <Hi icon={InternetIcon} />, categories: ["Android"] },
  { key: "coroutines-flows", title: "Coroutines & Reactive Flows", href: "https://kotlinlang.org/docs/flow.html", icon: <BrandIcon icon={siKotlin} />, categories: ["Android"] },
  { key: "navigation-compose", title: "Navigation Compose", href: "https://developer.android.com/develop/ui/compose/navigation", icon: <Hi icon={Navigation03Icon} />, categories: ["Android"] },
  { key: "auth-security", title: "Authentication & Security", href: "https://developer.android.com/privacy-and-security/security-tips", icon: <Hi icon={Shield01Icon} />, categories: ["Android"] },
  { key: "unit-testing", title: "Unit Testing", href: "https://developer.android.com/training/testing/local-tests", icon: <BrandIcon icon={siJunit5} />, categories: ["Android"] },
  { key: "offline-first", title: "Offline-First Architecture", href: "https://developer.android.com/topic/architecture/data-layer/offline-first", icon: <Hi icon={WifiDisconnected01Icon} />, categories: ["Android"] },

  // 03 Backend & Database
  { key: "fastapi", title: "FastAPI", href: "https://fastapi.tiangolo.com", icon: <BrandIcon icon={siFastapi} />, categories: ["Backend & Database"] },
  { key: "rest-apis", title: "RESTful API Development", href: "https://developer.mozilla.org/en-US/docs/Glossary/REST", icon: <Hi icon={ApiIcon} />, categories: ["Backend & Database"] },
  { key: "auth", title: "Authentication & Authorization (JWT, OAuth 2.0)", href: "https://oauth.net/2/", icon: <BrandIcon icon={siJsonwebtokens} />, categories: ["Backend & Database"] },
  { key: "mongodb", title: "MongoDB Atlas", href: "https://www.mongodb.com/atlas", icon: <BrandIcon icon={siMongodb} />, categories: ["Backend & Database"] },
  { key: "firebase", title: "Firebase (Auth, Firestore, FCM)", href: "https://firebase.google.com", icon: <BrandIcon icon={siFirebase} />, categories: ["Backend & Database"] },

  // 04 AI
  { key: "rag", title: "Retrieval-Augmented Generation (RAG)", href: "https://en.wikipedia.org/wiki/Retrieval-augmented_generation", icon: <Hi icon={AiBrain01Icon} />, categories: ["AI"] },
  { key: "agentic-ai", title: "Agentic AI (LangChain, LangGraph)", href: "https://www.langchain.com/langgraph", icon: <BrandIcon icon={siLangchain} />, categories: ["AI"] },
  { key: "llm-integration", title: "LLM Integration", href: "https://en.wikipedia.org/wiki/Large_language_model", icon: <Hi icon={AiChat02Icon} />, categories: ["AI"] },
  { key: "prompt-engineering", title: "Prompt Engineering", href: "https://en.wikipedia.org/wiki/Prompt_engineering", icon: <Hi icon={AiMagicIcon} />, categories: ["AI"] },
  { key: "vector-search", title: "Vector Search & Embeddings", href: "https://en.wikipedia.org/wiki/Vector_database", icon: <Hi icon={VectorSquareIcon} />, categories: ["AI"] },

  // 05 Tools
  { key: "git-github", title: "Git & GitHub", href: "https://github.com", icon: <BrandIcon icon={siGit} />, categories: ["Tools"] },
  { key: "android-studio", title: "Android Studio", href: "https://developer.android.com/studio", icon: <BrandIcon icon={siAndroidstudio} />, categories: ["Tools"] },
  { key: "intellij-idea", title: "IntelliJ IDEA", href: "https://www.jetbrains.com/idea/", icon: <BrandIcon icon={siIntellijidea} />, categories: ["Tools"] },
  { key: "vscode", title: "VS Code", href: "https://code.visualstudio.com", icon: <IconBrandVscode strokeWidth={1.75} />, categories: ["Tools"] },
  { key: "postman", title: "Postman", href: "https://www.postman.com", icon: <BrandIcon icon={siPostman} />, categories: ["Tools"] },
  { key: "gradle", title: "Gradle (Kotlin DSL)", href: "https://docs.gradle.org/current/userguide/kotlin_dsl.html", icon: <BrandIcon icon={siGradle} />, categories: ["Tools"] },
]
