# Abhay Raj Yadav — About Me

## Purpose

This document is the canonical source of truth for Abhay Raj Yadav's personal portfolio content. Personal information may only be taken from this document or from explicit owner approval. Missing or uncertain information must remain a clearly marked placeholder.

## Personal Identity

- **Full name:** Abhay Raj Yadav
- **Preferred name / display name:** Abhay Raj Yadav
- **Location:** Gwalior, Madhya Pradesh, India
- **Public display preference:** Gwalior, Madhya Pradesh, India

### Personal Introduction

I am a curious, self-driven, and adaptable individual who enjoys exploring new technologies and turning ideas into practical solutions. I believe in hands-on learning, continuous improvement, and understanding things beyond the surface. I enjoy experimenting, solving problems, collaborating with others, and challenging myself to step outside my comfort zone.

I have a strong interest in building meaningful software through native Android development, backend engineering, and Agentic AI.

### Personality and Working Style

- **Key traits:** Problem-solving, openness to learning, and comfort experimenting with new technologies.
- **Working style:** Systematic problem solver.
- **Learning approach:** Hands-on exploration, practical implementation, and continuous improvement.

## Professional Identity

### Professional Introduction

Abhay Raj Yadav is an AI undergraduate exploring the intersection of native Android engineering, Python backend development, and Agentic AI, with a focus on building scalable applications and intelligent software solutions.

### Areas of Interest

- Native Android development
- Kotlin and Jetpack Compose
- Python backend development
- FastAPI
- Agentic AI
- RAG and LLM applications
- Software architecture and practical application development

### Target Roles

- Android engineer
- Backend engineer
- AI engineer

### Career Goals

- No specific near-term career goal or post-graduation role priority was provided beyond Android engineering, backend engineering, and AI engineering.
- `[PLACEHOLDER: Add specific near-term career goals and preferred role priority.]`

### What Makes Abhay Different

Abhay enjoys exploring beyond a single domain, combining interests in native Android development, Python backend engineering, and Agentic AI. His curiosity, hands-on learning approach, problem-solving mindset, and willingness to experiment help him connect different technologies and turn ideas into practical solutions.

### Professional Strengths

- Hands-on learning
- Curiosity
- Adaptability
- Problem-solving
- Willingness to explore unfamiliar technologies
- Experience building projects across Android development, Python backend development, and AI

## Education

### Madhav Institute of Technology & Science (MITS), Gwalior

- **Degree:** B.Tech
- **Branch:** Artificial Intelligence
- **Current academic year:** 2nd year
- **Period:** 2025 – 2029
- **Expected graduation year:** 2029
- **CGPA / percentage:** `[PLACEHOLDER: Add verified CGPA or percentage.]`

### Previous Academic Scores

- **Class 10:** 78%
- **Class 12:** 84%
- **JEE:** 83 percentile

These figures should only be published after the owner verifies their exact context and presentation.

### Academic Achievements

- No additional verified academic achievements were provided.
- `[PLACEHOLDER: Add verified awards, scholarships, rankings, or academic achievements.]`

### Academic Activities

- **Aerospace Club, MITS:** Technical team member. Maintains and works with technical equipment and technical club responsibilities.
- **GSX Gwalior Club:** Technical team member. Created and contributed to the club website, which was built from scratch.
- **Joined:** Both clubs in September 2026 (09.2026), ongoing.

## Technical Skills

The categories below distinguish learning, confident use, and mastered skills.

> Owner decision: proficiency levels are never shown on the portfolio.

### Skill-Level Definitions

- **Learning:** Currently studying or experimenting; not presented as production-ready expertise.
- **Confident:** Used in real projects and can explain the implementation.
- **Mastered:** Not claimed unless explicitly supported by the owner.

### Programming Languages

| Language | Level | Verified practical use |
|---|---|---|
| Kotlin | Confident | Native Android applications, including SpendLite and LoopIn |
| C++ | `[PLACEHOLDER: Confirm level]` | `[PLACEHOLDER: Describe use]` |
| Python | Learning | Exploring backend development and AI applications |
| Java | Learning | `[PLACEHOLDER: Describe use]` |

No programming language is currently listed as mastered.

### Android and Backend Technologies

| Technology | Level | Verified practical use |
|---|---|---|
| Android SDK | `[PLACEHOLDER: Confirm level]` | Used to build native Android applications |
| Kotlin | Confident | Used for native Android app development |
| Jetpack Compose | Confident | Built UI screens and navigation for Android applications |
| Android MVVM architecture | Learning | Applied in SpendLite and LoopIn |
| Firebase Authentication | Confident | Implemented Google and email/password authentication |
| Cloud Firestore | Confident | Used for chat functionality and real-time data storage in LoopIn |
| Room Database | Learning | Working on local persistence and offline storage in SpendLite |
| FastAPI | Learning | Used while developing the SkillPilot backend |
| PostgreSQL | Learning | Exploring database integration for SkillPilot |
| MongoDB | Learning | Experimenting with database integration for SpendLite |

### AI and Agentic Technologies

| Technology | Level | Verified practical use |
|---|---|---|
| RAG | Learning | Building experimental retrieval-augmented generation workflows |
| LangChain | Learning | Exploring frameworks for LLM and RAG applications |
| LangGraph | Learning | Exploring agentic workflows and multi-step AI systems |

### Developer Tools and Platforms

| Tool | Level | Verified practical use |
|---|---|---|
| Git and GitHub | Confident | Version control, branching, and personal project management |
| Android Studio | `[PLACEHOLDER: Confirm level]` | `[PLACEHOLDER: Describe use]` |

### Portfolio Stack Section (owner-approved, revised 2026-12-23)

The website's Stack section lists exactly these items, in this order, without proficiency levels, as specified by the owner. Java is no longer shown on the site.

- **Language:** C++, Kotlin, Python
- **Android:** Jetpack Compose, Android SDK, Material 3, MVVM Architecture, Dependency Injection (Hilt), Local Persistence (Room, DataStore), Networking (Retrofit, OkHttp), Coroutines & Reactive Flows, Navigation Compose, Authentication & Security, Unit Testing, Offline-First Architecture
- **Backend & Database:** FastAPI, RESTful API Development, Authentication & Authorization (JWT, OAuth 2.0), MongoDB Atlas, Firebase (Auth, Firestore, FCM)
- **AI:** Retrieval-Augmented Generation (RAG), Agentic AI (LangChain, LangGraph), LLM Integration, Prompt Engineering, Vector Search & Embeddings
- **Tools:** Git & GitHub, Android Studio, IntelliJ IDEA, VS Code, Postman, Gradle (Kotlin DSL)

## Projects

### 1. SpendLite

- **Type:** Native Android expense-tracking application
- **Period:** April 2026 to August 2026
- **Status:** Completed
- **GitHub:** https://github.com/Abhayraj0302/SpendLite-App
- **Role:** Individual project; designed and implemented from scratch

#### Purpose

SpendLite is an offline-first expense-tracking application for managing income and expenses.

#### Main Features

- Income and expense management
- Transaction titles, amounts, categories, dates, and credit/debit types
- Financial dashboard with running balance
- Monthly income and expense summaries
- Color-coded transactions
- Email/password and Google authentication
- Offline transaction access
- Synchronization with Cloud Firestore
- Reusable Jetpack Compose components
- Navigation Compose
- Dark UI theme with teal accents

#### Architecture and Technology

- Kotlin
- Jetpack Compose
- Feature-based clean architecture
- MVVM
- Hilt
- Room
- Firebase Authentication
- Cloud Firestore
- Coroutines
- Navigation Compose

#### Engineering Highlights

- Used Room as the local source of truth for offline-first behavior.
- Added synchronization with Cloud Firestore.
- Offloaded transaction aggregation with `Dispatchers.Default`.
- Used `graphicsLayer` for UI animations to reduce unnecessary recompositions.
- Added authentication timeout guards.
- Added 14 JVM unit tests for application logic and core functionality.

#### Challenges and Limitations

- `[PLACEHOLDER: Add the specific technical challenge Abhay considered most difficult.]`
- `[PLACEHOLDER: Add screenshots, demo link, or public deployment status.]`

### 2. LoopIn

- **Type:** Native Android real-time messaging application
- **Period:** August 2026 to September 2026
- **Status:** Completed
- **GitHub:** https://github.com/Abhayraj0302/Loopin
- **Role:** Individual project; designed and implemented from scratch

#### Purpose

LoopIn is a real-time messaging application for Android.

#### Main Features

- Real-time messages
- Typing indicators
- Read receipts
- Firebase authentication
- Sign-up, login, and password reset
- Persistent authentication-state observation
- Live username availability checks
- Atomic username reservation using Firestore transactions
- Firebase Cloud Messaging notifications
- Notification preferences
- Per-device conversation management
- Editable profiles
- Image sharing

#### Architecture and Technology

- Kotlin
- Jetpack Compose
- MVVM
- Clean architecture
- Hilt
- Coroutines and Flow
- `callbackFlow`
- Firebase Authentication
- Cloud Firestore
- Firebase Cloud Messaging
- Cloud Functions

#### Engineering Highlights

- Used Firestore snapshot listeners bridged through Kotlin `callbackFlow`.
- Used background coroutines for bitmap compression, file reads, and snapshot mapping.
- Integrated StrictMode in debug builds to identify main-thread violations.
- Used stable LazyColumn keys to preserve item identity during live updates.
- Resized images from 12 MP to 1024 px and applied 60% JPEG compression with a 700 KB upload cap.
- Used Firestore transactions for atomic username reservation.

#### Challenges and Limitations

- `[PLACEHOLDER: Add the specific technical challenge Abhay considered most difficult.]`
- `[PLACEHOLDER: Add screenshots, demo link, or public deployment status.]`

### 3. SkillPilot-AI

- **Type:** AI application, with an Android application component
- **Status:** Building / in progress
- **Started:** November 2026 (11.2026)
- **GitHub:** https://github.com/Abhayraj0302/SkillPilot-AI
- **Abhay's role:** Building the Android application portion from scratch

Abhay chose not to provide additional implementation details while the project is under active development. Public portfolio copy should remain broad and avoid unsupported feature claims.

#### Safe Portfolio Summary

SkillPilot-AI is a project under development that includes an Android application component. Abhay is responsible for building the Android portion from scratch while using FastAPI and AI-related technologies as part of the wider project stack.

#### Confirmed or Unconfirmed Details

- **Confirmed:** Android portion, FastAPI backend work, current in-progress status
- **To confirm before publication:** Detailed purpose, target users, implemented features, architecture, backend responsibilities, AI workflows, demo status, and screenshots

## Experience

### Smart India Hackathon 2026

- **Team size:** 4
- **Role:** Technical team member
- **Responsibility:** Built the website/application front-end portion from scratch
- **Problem area:** System for detecting AI-generated images
- **Result:** Selected from the college-level round
- **Dates:** Shown on the portfolio as "SIH 2026" only, without month dates
- **Public description:** `[PLACEHOLDER: Confirm the exact problem statement, team name, stage, and presentation details.]`

### Other Professional Experience

- No internships or startup involvement were provided.
- `[PLACEHOLDER: Add verified internships, part-time roles, freelance work, or startup involvement.]`

### HackIgnite 2025

- Abhay's first hackathon: a 12-hour, college-level hackathon (2025).
- **Result:** Finished in the top 10.

### Nakshatra (volunteer)

- Volunteered at Nakshatra, a national-level 12-hour hackathon.

## Achievements

### Coding Profiles

| Platform | Username | Current verified information |
|---|---|---|
| LeetCode | `abhayraj03` | Approximately 500 problems solved, as last reported; progress may change |
| GitHub | `Abhayraj0302` | Personal repositories and project development |
| LinkedIn | `abhay-raj-yadav` | `[PLACEHOLDER: Confirm that this is the public profile URL/handle.]` |

### Competitive Programming

- No formal rankings or specific contest accomplishments were provided.
- `[PLACEHOLDER: Add contest names, ranks, ratings, and verified dates.]`

### Certifications and Awards

- No specific verified certifications or awards were provided.
- `[PLACEHOLDER: Add exact certificate names, issuers, dates, and links.]`

## Open Source and Communities

### Open-Source Contributions

- No external open-source contributions were verified.
- Created and maintained code for college club websites.
- `[PLACEHOLDER: List any pull requests, issue contributions, or public repositories.]`

### Communities and Clubs

- Aerospace Club, MITS Gwalior
- GSX Gwalior Club

### Future Interests

- `[PLACEHOLDER: Add specific open-source communities or projects Abhay wants to contribute to.]`

## Social Profiles

| Platform | Value | Publication status |
|---|---|---|
| GitHub | https://github.com/Abhayraj0302 | Approved for portfolio use |
| LinkedIn | https://www.linkedin.com/in/abhay-raj-yadav-32576739a | Approved for portfolio use |
| X | https://x.com/Abhayraj03_ | Approved for portfolio use |
| LeetCode | https://leetcode.com/u/abhayraj03/ | Approved for portfolio use |
| Email | work.abhay03@gmail.com | Approved for portfolio use |
| Website / portfolio | `[PLACEHOLDER: Add URL]` | Not provided |
| Other social platforms | None provided | Do not display |

## Personal Touch

### Hobbies and Interests

- No hobbies or personal interests were provided.
- `[PLACEHOLDER: Add optional hobbies, interests, or activities that feel authentic.]`

### Ambitions

- No longer-term personal ambition was provided.
- `[PLACEHOLDER: Add a concise ambition only with owner approval.]`

### Working Philosophy

- No separate personal manifesto was provided.
- Current working principles include curiosity, hands-on learning, continuous improvement, problem-solving, adaptability, and willingness to experiment.
- `[PLACEHOLDER: Add an optional personal principle or philosophy.]`

## Portfolio Presentation Notes

- Present Abhay as an AI undergraduate and early-career software developer, not as an experienced engineer.
- Present Kotlin and Jetpack Compose as confident skills.
- Present Python, FastAPI, RAG, LangChain, LangGraph, PostgreSQL, MongoDB, Room, and MVVM as learning-level skills.
- Do not describe Java or C++ as mastered or production-ready until Abhay provides verified project evidence.
- Do not add years of experience, internships, project metrics, users, revenue, certifications, awards, or achievements without verification.
- SkillPilot-AI details should remain limited until more information is approved.
- Club website work should be described accurately without claiming external open-source contribution unless verified.
