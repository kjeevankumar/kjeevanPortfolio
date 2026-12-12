# K. Jeevan Kumar — Portfolio

Personal engineering portfolio built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion, showcasing applied AI/ML systems, multi-agent LLM workflows, real-time voice interfaces, and full-stack software engineering.

---

## Table of Contents

- [Profile Overview](#profile-overview)
- [Featured Projects](#featured-projects)
- [Portfolio Sections & Features](#portfolio-sections--features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Local Development](#local-development)
- [Environment Variables](#environment-variables)
- [Build & Deployment](#build--deployment)
- [Connect](#connect)

---

## Profile Overview

- **Name:** K. Jeevan Kumar
- **Role:** AI / ML Engineer • Generative AI & Agentic Systems
- **Current Positions:**
  - **Founder** — [G1 Digitalizing](https://g1digitalizing.vercel.app/)
  - **AI Engineer Intern** — [TheSmartBridge](https://thesmartbridge.com/)
- **Education:** B.Tech in Computer Science Engineering (AI & ML), Malla Reddy Institute of Engineering and Technology (MRIET), Hyderabad (`2022 – 2026`, `CGPA: 8.51 / 10`)

---

## Featured Projects

| Project | Category | Core Stack | Repository |
| :--- | :--- | :--- | :--- |
| **Multi-Agent DocPilot AI** | Agentic AI | `FastAPI`, `Next.js`, `Google Gemini`, `Vectorize Hindsight`, `SSE`, `OCR` | [DocPilotAI](https://github.com/kjeevankumar/DocPilotAI) |
| **AI Calling Sales Agent** | Voice AI | `Gemini Live API`, `WebSockets`, `Twilio`, `FastAPI`, `React (Vite)`, `SQLAlchemy` | [AI-Calling-Sales-agent-](https://github.com/kjeevankumar/AI-Calling-Sales-agent-) |
| **LangGraph Agentic AI Chatbot** | Agentic AI | `LangGraph`, `LangChain`, `Groq`, `Tavily`, `Streamlit`, `Python` | [Agentic-Chatbot](https://github.com/kjeevankumar/Agentic-Chatbot) |
| **Leak Guard AI** | AI/ML | `Python`, `FFT Signal Analysis`, `Scikit-learn`, `Pandas`, `Matplotlib` | [Repositories](https://github.com/kjeevankumar?tab=repositories) |
| **Intra-Vehicle Security IDS** | Security | `Python`, `Scikit-learn`, `Pandas`, `NumPy`, `Matplotlib` | [Repositories](https://github.com/kjeevankumar?tab=repositories) |
| **Currency Recognition & Classification** | AI/ML | `Python`, `OpenCV`, `Scikit-learn`, `Image Processing` | [Repositories](https://github.com/kjeevankumar?tab=repositories) |

---

## Portfolio Sections & Features

1. **Hero (`HeroSection.tsx`)** — Role headline, direct Projects & Resume PDF links, social channels, and portrait.
2. **Systems I've Built (`ProjectsSection.tsx`, `CaseStudyModal.tsx`)** — Category filter chips (`All`, `Agentic AI`, `Voice AI`, `AI/ML`, `Security`), real-time search, bespoke UI visuals, and interactive architecture case-study modals.
3. **Professional Journey (`ExperienceSection.tsx`)** — Verified career timeline from Founder (G1 Digitalizing) and AI Engineer Intern (TheSmartBridge) through 1M1B Foundation, CODEC Technologies, AICTE Shell Edunet, and C instruction.
4. **Technical Stack (`SkillsSection.tsx`)** — Six technical domains organized cleanly by hands-on depth tiers (`Core`, `Applied`, `Working`).
5. **Academic Background (`EducationSection.tsx`)** — B.Tech CSE (AI & ML) degree details, CGPA, and core specialization coursework.
6. **Professional Certifications (`CertificationsSection.tsx`)** — Chronologically ordered credentials from Infosys Springboard, IBM/Coursera, GeeksforGeeks, Microsoft, Cisco Networking Academy, and Accenture/Forage with verification links.
7. **GitHub Activity (`GitHubSection.tsx`)** — Live GitHub REST API integration (`@kjeevankumar`) with graceful fallback, pinned repositories, and repository language distribution.
8. **About (`AboutSection.tsx`)** — Engineering philosophy pillars and direct downloadable resume PDF (`public/K_Jeevan_Kumar_Resume.pdf`).
9. **Contact & Assistant (`ContactSection.tsx`, `AIChatbot.tsx`, `Footer.tsx`)** — Contact form, direct email/social links, mobile-friendly AI assistant drawer with instant portfolio Q&A, dark/light theme support, and smooth-scroll navigation.

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite 5, Tailwind CSS 3, Framer Motion, shadcn/ui (`@radix-ui/*`), Lucide React
- **State & Utilities:** TanStack React Query, React Router DOM (`HashRouter`), React Markdown, Zod
- **Backend / Integrations:** Supabase Edge Functions (`supabase/functions/chat/index.ts`), GitHub Public REST API, Google Apps Script form endpoint

---

## Project Structure

```text
├── public/
│   ├── projects/
│   │   ├── ai-calling-agent.jpg
│   │   ├── can-bus-ids.svg
│   │   ├── docpilot-ai.jpg
│   │   ├── langgraph-chatbot.jpg
│   │   └── leak-guard-ai.jpg
│   ├── K_Jeevan_Kumar_Resume.pdf
│   ├── about-profile.jpg
│   └── currency-recognition.png
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ui/
│   │   ├── AIChatbot.tsx
│   │   ├── AboutSection.tsx
│   │   ├── AnimatedLogo.tsx
│   │   ├── AnimatedSection.tsx
│   │   ├── CaseStudyModal.tsx
│   │   ├── CertificationsSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── FloatingNav.tsx
│   │   ├── Footer.tsx
│   │   ├── GitHubSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ScrollProgressBar.tsx
│   │   ├── SkillsSection.tsx
│   │   └── ThemeToggle.tsx
│   ├── hooks/
│   │   ├── use-mobile.tsx
│   │   ├── use-theme.tsx
│   │   └── use-toast.ts
│   ├── integrations/supabase/
│   ├── pages/
│   │   ├── Index.tsx
│   │   └── NotFound.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── supabase/
│   ├── config.toml
│   ├── functions/chat/index.ts
│   └── migrations/
├── .env.example
├── index.html
├── package.json
├── tailwind.config.ts
├── tsconfig.app.json
├── vercel.json
└── vite.config.ts
```

---

## Local Development

### Prerequisites

- Node.js 18+ and npm

### Setup & Run

```bash
# 1. Clone the repository
git clone https://github.com/kjeevankumar/K-JEEVAN-Porfolio.git
cd K-JEEVAN-Porfolio

# 2. Install dependencies
npm install

# 3. Configure environment variables (optional for remote chat function)
cp .env.example .env

# 4. Start the development server (http://localhost:8080/)
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite dev server on port `8080` |
| `npm run lint` | Run ESLint checks across TypeScript/React files |
| `npx tsc --noEmit` | Run strict TypeScript type checking |
| `npm run build` | Generate optimized production chunks in `dist/` |
| `npm run preview` | Preview the production `dist/` bundle locally |

---

## Environment Variables

See [`.env.example`](.env.example):

```env
VITE_SUPABASE_PROJECT_ID=
VITE_SUPABASE_PUBLISHABLE_KEY=
VITE_SUPABASE_URL=
```

---

## Build & Deployment

### Vercel (Recommended)

The repository includes [`vercel.json`](vercel.json) configured for Vite (`dist/` output, SPA fallback rewrites, asset cache headers, and security headers):

1. Open [Vercel](https://vercel.com/new) and import **`kjeevankumar/K-JEEVAN-Porfolio`**.
2. Framework Preset is auto-detected as **Vite** (`npm run build` → `dist`).
3. Optional: add `VITE_SUPABASE_PROJECT_ID`, `VITE_SUPABASE_PUBLISHABLE_KEY`, and `VITE_SUPABASE_URL` under **Environment Variables** if you want the remote Supabase chat endpoint active (the built-in portfolio Q&A works automatically even without them).
4. Click **Deploy**.

---

## Connect

- **GitHub:** [@kjeevankumar](https://github.com/kjeevankumar?tab=repositories)
- **LinkedIn:** [K. Jeevan Kumar](https://www.linkedin.com/in/kjeevankumar944)
- **Email:** [kjeevankumar944@gmail.com](mailto:kjeevankumar944@gmail.com)
