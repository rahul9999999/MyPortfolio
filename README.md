# Rahul Kumar Panda — Developer Portfolio

**Personal developer portfolio for [Rahul Kumar Panda](https://github.com/rahul9999999), Software Engineer & Full-Stack Developer.** Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and Motion on a warm editorial design system with a live day/night hero, server-side geolocation & weather widget, interactive project showcase, and experience timeline.

![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-087EA4?style=flat-square&logo=react&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-Framer-0055FF?style=flat-square&logo=framer&logoColor=white)

---

## Overview & Portfolio Sections

- **Hero & Day/Night Switcher** — Full-viewport hero with time-of-day background video switching (`DayNightSwitch`), role positioning, and a collapsible `CareerSnapshot` summary card.
- **Live Visitor Location & Weather** — Server-side geolocation via Vercel geo headers (with `ipapi.co` local fallback and `Bhubaneswar, IN` default) paired with keyless Open-Meteo weather in Celsius.
- **Selected Work Carousel (`#work`)** — Auto-advancing showcase with countdown ring and timeline rail featuring shipped platforms:
  - **Near Delight Seller** ([seller.neardelight.com](https://seller.neardelight.com)) — Zero-commission restaurant merchant portal (`Next.js`, `TypeScript`, `RTK Query`, `Zod`).
  - **Artisans' Wizard** ([www.artisanswizard.com](https://www.artisanswizard.com)) — Digital e-commerce seller platform (`Next.js`, `Redux Toolkit`, `Tailwind CSS`).
  - **MovieBuzz** ([movie-buzz-nine.vercel.app](https://movie-buzz-nine.vercel.app)) — Responsive TMDB movie discovery app (`React.js`, `SCSS`, `TMDB API`).
- **Experience & Education (`#experience`)** — Production engineering experience at **Sabhyasha Retail Tech Pvt. Ltd.** (Full-Time Frontend Developer, Aug 2025 – Nov 2026; Frontend Developer Intern, Apr 2025 – Jul 2025) and academic background (**B.Tech CSE**, Vignan Institute of Technology and Management / BPUT, 2024; **Higher Secondary**, Gayatri Junior College, 2019).
- **Capabilities (`#capabilities`) & Approach (`#process`)** — Three core engineering capabilities with animated geometric icons, plus a four-step engineering workflow from API contracts to Apache JMeter load testing.
- **Stack (`#stack`)** — Interactive editor-styled `stack.config.ts` displaying Frontend, State & Validation, Backend & Data, and Testing & Workflow tools.
- **About & Contact (`#about`, `#contact`)** — Personal summary, key metadata, direct email, phone, GitHub, and LinkedIn links, plus dynamic Open Graph preview generation (`app/opengraph-image.tsx`).

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | **Next.js 16** (App Router · Turbopack) |
| UI Library | **React 19** |
| Language | **TypeScript 5** |
| Styling | **Tailwind CSS v4** (CSS-first `@theme` tokens) |
| Components | **shadcn/ui** + Radix UI |
| Animation | **Motion** (`motion/react`) with `prefers-reduced-motion` support |
| Icons | **@phosphor-icons/react** |
| Fonts | **Geist** & **Geist Mono** (`next/font/google`) |
| Weather & Geo | **Open-Meteo** (keyless) · **Vercel Geo Headers** / **ipapi.co** |

---

## Project Structure

```text
Nextjs-Developer-Portfolio/
├─ app/
│  ├─ globals.css                  # Design tokens (@theme & :root variables) and base styles
│  ├─ layout.tsx                   # Root layout, fonts, and base SEO metadata
│  ├─ opengraph-image.tsx          # Dynamic 1200x630 Open Graph social preview generator
│  └─ page.tsx                     # Home page assembling all sections + server geo/weather fetch
├─ components/
│  ├─ approach.tsx                 # 4-step engineering process section
│  ├─ capabilities.tsx             # 3 capability cards + animated SVG icons
│  ├─ capability-icons.tsx         # Custom animated geometric icons
│  ├─ contact.tsx                  # About summary & Contact CTA section
│  ├─ experience.tsx               # Work history & education section
│  ├─ hero.tsx                     # Day/night video hero + widgets
│  ├─ practice-strip.tsx           # Practice areas summary strip
│  ├─ reveal.tsx                   # Scroll-triggered reveal animations
│  ├─ section-shell.tsx            # Shared container and section heading primitives
│  ├─ selected-work.tsx            # Interactive project carousel with countdown ring
│  ├─ site-footer.tsx              # Responsive footer columns & status
│  ├─ site-header.tsx              # Scroll-aware header + mobile drawer menu
│  ├─ stack.tsx                    # Mock editor stack configuration display
│  ├─ ui/                          # shadcn/ui primitives (badge, button, card)
│  └─ widgets/
│     ├─ career-snapshot.tsx       # Collapsible experience summary card in hero
│     ├─ day-night-switch.tsx      # Hero lighting mode toggle
│     └─ live-locator.tsx          # Visitor city, time, and weather indicator
├─ lib/
│  ├─ content.ts                   # Centralized portfolio copy, projects, experience, stack & links
│  ├─ location.ts                  # Server geolocation (Vercel headers, ipapi.co, Bhubaneswar fallback)
│  ├─ motion.ts                    # Shared Motion easing and viewport configuration
│  ├─ utils.ts                     # Tailwind class merging helper
│  └─ weather.ts                   # Server-side Open-Meteo weather fetcher (Celsius)
└─ public/assets/
   ├─ contact-cover-image.png      # Editorial backdrop for About/Contact
   ├─ hero-background-video.mp4    # Daytime hero video & poster
   ├─ hero-night-video.mp4         # Nighttime hero video & poster
   └─ projects/                    # Custom UI showcase images for Near Delight, Artisans' Wizard & MovieBuzz
```

---

## Getting Started

### Prerequisites

- **Node.js 20.9+** (or **Bun 1.2+**)

### Installation & Local Development

```bash
# Install dependencies
npm install
# or: bun install

# Start the development server
npm run dev
# or: bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> **Note:** On Windows PowerShell environments with script execution restrictions, run `npm.cmd run dev` (or use Command Prompt / Git Bash).

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local development server with Turbopack |
| `npm run build` | Build optimized production bundle |
| `npm run start` | Serve production build locally |
| `npm run lint` | Run ESLint checks |
| `npm run format` | Format TypeScript/TSX files with Prettier |
| `npm run typecheck` | Run TypeScript compiler type-check (`tsc --noEmit`) |

---

## Customization

- **Portfolio Copy, Projects & Links:** Edit [`lib/content.ts`](lib/content.ts).
- **Theme Colors & Tokens:** Edit `@theme inline` and `:root` tokens in [`app/globals.css`](app/globals.css).
- **Metadata & Social Previews:** Edit [`app/layout.tsx`](app/layout.tsx), [`app/page.tsx`](app/page.tsx), and [`app/opengraph-image.tsx`](app/opengraph-image.tsx).
- **Canonical URL (Optional):** Set `NEXT_PUBLIC_SITE_URL` in your deployment environment so `metadataBase` resolves to your custom domain.

---

## Deployment

Built for zero-config deployment on **Vercel**:

1. Push your repository to GitHub.
2. Import the project at [vercel.com/new](https://vercel.com/new).
3. Deploy (no required environment variables; Vercel geo headers activate live visitor geolocation automatically).

---

## Contact

- **Name:** Rahul Kumar Panda
- **Location:** Bhubaneswar, India
- **Email:** [rahulkumarpanda999@gmail.com](mailto:rahulkumarpanda999@gmail.com)
- **Phone:** +91-9348042524
- **GitHub:** [github.com/rahul9999999](https://github.com/rahul9999999)
- **LinkedIn:** [linkedin.com/in/rahul-kumar-panda-84586322b](https://www.linkedin.com/in/rahul-kumar-panda-84586322b)
- **Previous Portfolio:** [rahul9999999.github.io/Portfolio](https://rahul9999999.github.io/Portfolio)

---

*Template originally forked from `codebucks27/Nextjs-Developer-Portfolio` and customized for Rahul Kumar Panda.*
