import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "Abhay Raj",
  lastName: "Yadav",
  displayName: "Abhay Raj Yadav",
  initials: "AR",
  username: "Abhayraj0302",
  bio: "AI undergraduate building native Android apps and exploring Agentic AI.",
  taglines: [
    "Building things with Kotlin & Compose.",
    "AI undergrad at MITS Gwalior.",
    "Exploring Agentic AI and RAG.",
    "Learning by building.",
  ],
  address: "Gwalior, Madhya Pradesh, India",
  coordinates: "26.2183° N, 78.1828° E",
  emailB64: "d29yay5hYmhheTAzQGdtYWlsLmNvbQ==", // work.abhay03@gmail.com
  jobTitle: "AI Undergraduate",
  jobs: [
    {
      title: "B.Tech AI student",
      company: "MITS Gwalior",
      href: "#education",
    },
  ],
  about: `- AI undergrad (2nd year, MITS Gwalior) building native Android apps with Kotlin & Jetpack Compose.
- Exploring Python backends (FastAPI) and Agentic AI: RAG, LangChain, LangGraph.
`,
  avatar: "/images/avatar-portrait.webp",
  avatarLight: "/images/avatar-line.webp",
  // namePronunciationUrl: added later
  keywords: [
    "Abhay Raj Yadav",
    "Abhayraj0302",
    "Android developer",
    "Kotlin",
    "Jetpack Compose",
    "MITS Gwalior",
    "Agentic AI",
  ],
  timeZone: "Asia/Kolkata",
  nowBuilding: "SkillPilot-AI",
  currentlyLearning: ["Agentic AI", "RAG", "FastAPI"],
  material: ["Kotlin", "Jetpack Compose", "Python", "Firebase"],
}
