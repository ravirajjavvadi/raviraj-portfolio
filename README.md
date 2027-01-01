<div align="center">

<a href="https://ravirajjavvadi.vercel.app">
  <img src="./public/readme-banner.svg" alt="Javvadi Ravi Raj — Solar Ember Portfolio Banner" width="100%" />
</a>

<br />
<br />

<a href="https://ravirajjavvadi.vercel.app">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=20&duration=2600&pause=900&color=FBBF24&center=true&vCenter=true&width=780&lines=Founder+%26+CTO+%40+KEVRYN+TECHNOLOGIES;AI+Automation+%26+Agentic+AI+Engineer;Building+Autonomous+Systems+That+Scale;Solar+Ember+Edition+%C2%B7+60fps+%C2%B7+Sound-Reactive+UI" alt="Animated Typing Tagline" />
</a>

<br />

<p>
  <a href="https://ravirajjavvadi.vercel.app">
    <img src="https://img.shields.io/badge/LIVE_SITE-ravirajjavvadi.vercel.app-FF6B00?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Site" />
  </a>
  <a href="https://ravirajjavvadi.vercel.app/resume">
    <img src="https://img.shields.io/badge/RESUME_ARENA-INTERACTIVE_HUD-FBBF24?style=for-the-badge&logo=readthedocs&logoColor=050505" alt="Resume Arena" />
  </a>
  <a href="https://github.com/ravirajjavvadi">
    <img src="https://img.shields.io/badge/GITHUB-@ravirajjavvadi-111113?style=for-the-badge&logo=github&logoColor=FF8A33" alt="GitHub" />
  </a>
  <a href="https://linkedin.com/in/raviraj-javvadi512">
    <img src="https://img.shields.io/badge/LINKEDIN-CONNECT-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js_14-050505?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 14" />
  <img src="https://img.shields.io/badge/TypeScript-050505?style=flat-square&logo=typescript&logoColor=3178C6" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Framer_Motion-050505?style=flat-square&logo=framer&logoColor=FBBF24" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-050505?style=flat-square&logo=tailwindcss&logoColor=FF6B00" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Prisma_ORM-050505?style=flat-square&logo=prisma&logoColor=white" alt="Prisma" />
  <img src="https://img.shields.io/badge/PostgreSQL-050505?style=flat-square&logo=postgresql&logoColor=34D399" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Web_Audio_API-050505?style=flat-square&logo=waveform&logoColor=FF6B00" alt="Web Audio API" />
</p>

</div>

<img src="./public/readme-divider.svg" alt="divider" width="100%" />

## `// 01` · The Vision

> **"I don't just write code — I engineer intelligent solutions that define the future."**

This repository powers the digital command center of **Javvadi Ravi Raj** — AI Automation Engineer, Agentic AI Developer, Full Stack Engineer, and **Founder & CTO of KEVRYN TECHNOLOGIES** *(Incorporated Oct 2026 · MSME: `UDYAM-TS-20-0223578`)*.

**KEVRYN TECHNOLOGIES** is a complete software products and engineering services company focused on shipping production-grade SaaS platforms, AI-powered automation systems, custom web & mobile apps, and scalable cloud architecture — from concept to global deployment.

<div align="center">
  <img src="./public/og-solar.jpg" alt="Solar Ember Portfolio Preview" width="88%" />
</div>

<img src="./public/readme-divider.svg" alt="divider" width="100%" />

## `// 02` · Solar Ember — Experience Highlights

Engineered as a **sensory, 60fps, mobile-first web experience** — combining obsidian carbon depth (`#050505`), electric amber plasma (`#FF6B00`), warm gold highlights (`#FBBF24`), and live emerald status signals (`#10B981`).

| Module | What Makes It Stand Out |
| :--- | :--- |
| **Interactive Neural Hero** | Lightweight 2D `<canvas>` constellation reacting to pointer velocity, masked split-text reveal, role scrambler & 3D tilt holographic core |
| **Web Audio Sound Engine** | Zero-dependency synthesized UI micro-sounds (`hover`, `click`, `open`, `success`) — **0 KB audio downloads**, persistent mute toggle in Navbar |
| **Cinematic Boot Preloader** | 0.8s once-per-session terminal initialization wipe (tap anywhere to skip) |
| **Zero-Re-Render Spotlights** | Cursor-tracking spotlight borders powered purely by CSS custom properties (`--mouse-x`, `--mouse-y`) |
| **Bento Identity Matrix** | 6-tile asymmetric About section with a live **Hyderabad IST clock**, CGPA tracker, KEVRYN badge, one-click copy email & focus marquee |
| **Bento Projects Lab + Dossier** | Spotlight grid with gliding `layoutId` filters and a slide-over **Case Study Drawer** (`←`/`→`/`Esc` keyboard navigation) |
| **Tech Constellation** | Dual-mode Skills explorer (`Matrix` energy bars & `Cloud` interactive pill cluster) |
| **Scroll-Scrubbed Timeline** | Vertical amber-gold laser spine that draws itself downward as you scroll through milestones |
| **3D Foil Trophy Showcase** | Achievement cards featuring diagonal holographic foil sheen sweeps on hover |
| **Arena Resume Viewer HUD** | Dead-center interactive viewer with drag panning, `Ctrl+Wheel` & double-click zoom, keyboard shortcuts (`+`, `-`, `0`, `Esc`) & bottom dock |
| **Admin Mission Control** | Mobile-responsive slide-out rail with live **`/api/health` DB sync indicator & latency**, Bento telemetry, project search & settings studio |
| **Command Palette (`⌘K`)** | Keyboard-first launcher to jump across sections, projects, resume arena, and quick actions |

<img src="./public/readme-divider.svg" alt="divider" width="100%" />

## `// 03` · System Architecture

```mermaid
flowchart LR
    Visitor["Visitor Browser\n(Desktop / Mobile)"] --> Edge["Next.js 14 App Router\n(Solar Ember UI + Lenis)"]
    Edge --> Audio["Web Audio Engine\n(lib/sound.ts)"]
    Edge --> Canvas["Neural Canvas\n(60fps 2D Mesh)"]
    Edge --> Cache["ISR + unstable_cache\n(60s + Tag Revalidation)"]
    Cache --> DB[("PostgreSQL\n(Prisma ORM)")]
    Edge --> Fallback["Resilient Fallback\n(constants/data.ts)"]

    Admin["Admin Mission Control\n(/admin/*)"] --> Auth["NextAuth JWT\n(ADMIN Role Guard)"]
    Auth --> API["Hardened API Layer\n(Zod Validation)"]
    API --> DB
    API --> Cloud["Cloudinary\n(Resume · Avatar · APK)"]
    API --> Mail["Resend Email\n(Contact Alerts)"]
    API -.->|"revalidateTag()"| Cache
```

<img src="./public/readme-divider.svg" alt="divider" width="100%" />

## `// 04` · Flagship Systems Showcase

| System | Category | Stack | Status |
| :--- | :--- | :--- | :--- |
| **MailMind AI** | AI Automation | `Python` `OpenAI` `PostgreSQL` `Next.js` `Node.js` | `LIVE` |
| **FileMind AI** | Enterprise RAG | `LangGraph` `RAG` `Vector DB` `FastAPI` `PostgreSQL` | `LIVE` |
| **AgentFlow AI** | Multi-Agent Platform | `LangGraph` `CrewAI` `Multi-Agent` `FastAPI` | `LIVE` |
| **AI IDE Agent (Kevryn)** | Developer Platform | `Next.js` `TypeScript` `Monaco Editor` `AI` `Node.js` | `LIVE` |
| **Omni Agent** | On-Device AI / Security | `Kotlin` `Gemma LLM` `Android` `Neural Shield` | `LIVE` |
| **Sarathi Emergency Nav** | Civic Tech / Real-Time | `NestJS` `PWA` `Maps API` `Android APK` | `LIVE` |

<img src="./public/readme-divider.svg" alt="divider" width="100%" />

## `// 05` · Backend, Caching & API Surface

Every public read is cached with `unstable_cache` and automatically falls back to typed static data if the database is unreachable — keeping TTFB near-instant and preventing blank screens. Admin mutations trigger instant `revalidateTag()` & `revalidatePath()` sync.

| Endpoint | Method(s) | Auth | Purpose |
| :--- | :--- | :--- | :--- |
| `/api/health` | `GET` | Public | Live DB connectivity check, latency (`ms`) & table counts |
| `/api/config` | `GET` / `PUT` | `PUT` = Admin | Hero profile, identity & resume URL with safe JSON unwrapping |
| `/api/messages` | `POST` / `GET` / `PATCH` / `DELETE` | `POST` public, rest Admin | Contact portal + optional non-blocking Resend email alert |
| `/api/admin/projects` | `GET` / `POST` | Admin | List & create projects with Zod validation + unique slugify |
| `/api/admin/projects/[id]` | `PUT` / `DELETE` | Admin | Update & delete projects with instant cache invalidation |
| `/api/admin/upload/resume` | `POST` | Admin | Serverless-safe Cloudinary resume upload |
| `/api/admin/upload/avatar` | `POST` | Admin | Serverless-safe Cloudinary avatar upload |
| `/api/admin/upload/apk` | `POST` | Admin | Serverless-safe Cloudinary APK upload |

<img src="./public/readme-divider.svg" alt="divider" width="100%" />

## `// 06` · Quick Start (Local Development)

```bash
# 1. Clone the repository
git clone https://github.com/ravirajjavvadi/raviraj-portfolio.git
cd raviraj-portfolio

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env
# Fill in DATABASE_URL (Supabase Transaction Pooler or Neon pooled URL),
# NEXTAUTH_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD, and optional Cloudinary/Resend keys.

# 4. Push schema & sync seed data
npm run db:push
npm run db:seed

# 5. Start the development server
npm run dev
```

Open **http://localhost:3000** for the live experience, **http://localhost:3000/resume** for the Arena Viewer, and **http://localhost:3000/api/health** to verify database sync.

### Key Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Generate Prisma Client & build production bundle |
| `npm run db:push` | Push Prisma schema to PostgreSQL |
| `npm run db:seed` | Idempotently sync admin user, projects, skills & defaults |
| `npm run db:studio` | Launch visual Prisma Studio database explorer |

<img src="./public/readme-divider.svg" alt="divider" width="100%" />

## `// 07` · Performance & Craft Principles

* **GPU-Only Motion** — Transforms, opacity, and clip-paths only; zero layout thrash.
* **SSR-Safe First Paint** — Non-blocking hydration with `<MotionConfig reducedMotion="user">`.
* **Touch-Aware Degradation** — Custom cursor & magnetic pulls auto-disable on `(pointer: coarse)`.
* **Single Font Pipeline** — Loaded once via `next/font/google` (`Space Grotesk`, `Inter`, `JetBrains Mono`).
* **Full Responsiveness** — Tuned from 360px phones to ultrawide displays (public site, Resume Arena & Admin Panel).

<img src="./public/readme-divider.svg" alt="divider" width="100%" />

<div align="center">

### **Built with Vision by Javvadi Ravi Raj**

**Founder & CTO · KEVRYN TECHNOLOGIES**  
`Incorporated Oct 2026` · `MSME: UDYAM-TS-20-0223578` · `Hyderabad, Telangana, India`

<br />

<a href="mailto:ravirajjavvadi@gmail.com">
  <img src="https://img.shields.io/badge/EMAIL-ravirajjavvadi%40gmail.com-FF6B00?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" />
</a>
<a href="https://linkedin.com/in/raviraj-javvadi512">
  <img src="https://img.shields.io/badge/LINKEDIN-in%2Fraviraj--javvadi512-FBBF24?style=for-the-badge&logo=linkedin&logoColor=050505" alt="LinkedIn" />
</a>
<a href="https://github.com/ravirajjavvadi">
  <img src="https://img.shields.io/badge/GITHUB-ravirajjavvadi-111113?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
</a>

<br />
<br />

<sub>If this project sparked inspiration, drop a ⭐ on the repository — future releases are just getting started.</sub>

</div>
