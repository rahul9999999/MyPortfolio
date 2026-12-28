/**
 * Centralized site copy.
 *
 * This file holds the repeating, list-shaped content rendered across the
 * portfolio — nav links, projects, experience, education, capabilities, stack,
 * footer columns, and the hero career snapshot.
 */

// --- Site header ----------------------------------------------------------
// components/site-header.tsx — primary + mobile nav.
export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Approach", href: "#process" },
  { label: "Stack", href: "#stack" },
  { label: "About", href: "#about" },
] as const

// --- Practice strip -------------------------------------------------------
// components/practice-strip.tsx — the thin band of practice areas.
export const PRACTICE_AREAS = [
  { k: "01", v: "Next.js & React.js" },
  { k: "02", v: "TypeScript systems" },
  { k: "03", v: "Redux & RTK Query" },
  { k: "04", v: "Zod form validation" },
  { k: "05", v: "Full-stack & JMeter QA" },
] as const

// --- Selected work --------------------------------------------------------
// components/selected-work.tsx — the project carousel.
export type Project = {
  index: string
  title: string
  description: string
  year: string
  status: string
  tags: readonly string[]
  href: string
  image: string
  imageAlt: string
}

export const PROJECTS: readonly Project[] = [
  {
    index: "01",
    title: "Near Delight Seller",
    description:
      "Merchant-facing web portal enabling restaurant partners on a zero-commission food platform to manage accounts, menus, and live orders with Zod-validated workflows and automated RTK Query caching.",
    year: "2026",
    status: "Live · Production",
    tags: ["Next.js", "TypeScript", "RTK Query", "Zod"],
    href: "https://seller.neardelight.com",
    image: "/assets/projects/near-delight-seller.png",
    imageAlt:
      "Near Delight Seller merchant portal UI showing live order queues, paginated restaurant order tables, filtering controls, and validated multi-step menu setup.",
  },
  {
    index: "02",
    title: "Artisans' Wizard",
    description:
      "Digital e-commerce seller platform connecting local artisans and micro-entrepreneurs with online markets, featuring modular product, catalog, inventory, onboarding, and order management interfaces.",
    year: "2025",
    status: "Live · Production",
    tags: ["Next.js", "Redux Toolkit", "Tailwind CSS", "E-Commerce"],
    href: "https://www.artisanswizard.com",
    image: "/assets/projects/artisans-wizard.png",
    imageAlt:
      "Artisans' Wizard seller workspace UI showing a curated artisan product catalog, stock inventory levels, and structured seller onboarding panel.",
  },
  {
    index: "03",
    title: "MovieBuzz",
    description:
      "Responsive movie discovery application powered by the TMDB REST API for catalog browsing, live search, and rich film detail views with modular, component-scoped SCSS and clean loading states.",
    year: "2024",
    status: "Live · Vercel",
    tags: ["React.js", "SCSS", "TMDB API", "Responsive UI"],
    href: "https://movie-buzz-nine.vercel.app",
    image: "/assets/projects/movie-buzz.png",
    imageAlt:
      "MovieBuzz web interface displaying a dark cinema-inspired film discovery grid, search bar, rating badges, and movie detail preview.",
  },
]

// --- Experience & education -----------------------------------------------
// components/experience.tsx — work history and academic background.
export type ExperienceItem = {
  period: string
  company: string
  location: string
  role: string
  badge: string
  summary: string
  highlights: readonly string[]
  stack: readonly string[]
}

export const EXPERIENCE: readonly ExperienceItem[] = [
  {
    period: "Aug 2025 – Nov 2026",
    company: "Sabhyasha Retail Tech Pvt. Ltd.",
    location: "Bhubaneswar, India",
    role: "Frontend Developer",
    badge: "Full-Time",
    summary:
      "Architected and maintained production web features across the Near Delight (Food & Seller) and Artisans' Wizard platforms.",
    highlights: [
      "Built modular UI components, dashboards, paginated tables, forms, and dynamic filtering interfaces with Next.js, React.js, TypeScript, and Tailwind CSS.",
      "Integrated RESTful APIs via RTK Query and managed global state with Redux Toolkit using automated cache invalidation and structured loading/error handling.",
      "Implemented multi-step forms and strict type-safe schema validation with React Hook Form and Zod to guarantee payload integrity.",
      "Collaborated with backend engineers on API contract alignment and executed load & performance testing with Apache JMeter to resolve latency bottlenecks.",
    ],
    stack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Redux Toolkit",
      "RTK Query",
      "React Hook Form",
      "Zod",
      "Apache JMeter",
    ],
  },
  {
    period: "Apr 2025 – Jul 2025",
    company: "Sabhyasha Retail Tech Pvt. Ltd.",
    location: "Bhubaneswar, India",
    role: "Frontend Developer Intern",
    badge: "Converted to Full-Time",
    summary:
      "Developed responsive UI screens and reusable components while shipping API integrations and bug fixes in a collaborative PR workflow.",
    highlights: [
      "Built responsive UI screens and reusable frontend components using React.js, JavaScript (ES6+), and Tailwind CSS.",
      "Integrated REST APIs, resolved UI and state issues, and followed Git/GitHub pull-request workflows—earning conversion to a full-time Frontend Developer role.",
    ],
    stack: [
      "React.js",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "RESTful APIs",
      "Git / GitHub",
    ],
  },
]

export const EDUCATION = [
  {
    period: "2024",
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Vignan Institute of Technology and Management (BPUT)",
    location: "Berhampur, Odisha",
  },
  {
    period: "2019",
    degree: "Higher Secondary (+2 Science, CHSE)",
    institution: "Gayatri Junior College",
    location: "Berhampur, Odisha",
  },
] as const

// --- Capabilities ---------------------------------------------------------
// components/capabilities.tsx — the three practice cards. Cards map to the
// icons in components/capability-icons.tsx by position.
export const CAPABILITIES = [
  {
    num: "— 01",
    title: "Frontend & UI engineering",
    body: "Modular, mobile-first interfaces built for daily production workflows. Reusable component libraries, paginated tables, dynamic filtering, and responsive layouts.",
    items: [
      "Next.js",
      "React.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "SCSS",
    ],
  },
  {
    num: "— 02",
    title: "State, APIs & validation",
    body: "Predictable client-server synchronization backed by strict TypeScript contracts. Automated API cache invalidation, multi-step forms, and schema-safe payloads.",
    items: [
      "Redux Toolkit",
      "RTK Query",
      "React Hook Form",
      "Zod",
      "RESTful APIs",
      "API Caching",
    ],
  },
  {
    num: "— 03",
    title: "Full-stack & load testing",
    body: "End-to-end backend familiarity paired with systematic performance verification. From Node.js services and databases to JMeter load tests that catch latency early.",
    items: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase",
      "Apache JMeter",
      "Postman",
    ],
  },
] as const

// --- Approach -------------------------------------------------------------
// components/approach.tsx — the four ordered process steps.
export const APPROACH_STEPS = [
  {
    k: "— Step 01",
    t: "Align on API & data contracts",
    d: "Review payloads, schemas, and edge cases with backend engineers upfront so client and server stay synchronized across release cycles.",
  },
  {
    k: "— Step 02",
    t: "Structure modular, responsive UI",
    d: "Break merchant dashboards, paginated tables, and onboarding flows into reusable, mobile-first components styled with Tailwind CSS.",
  },
  {
    k: "— Step 03",
    t: "Enforce type-safe state & forms",
    d: "Pair TypeScript, React Hook Form, and Zod validation with RTK Query cache invalidation for resilient, bug-free interactions.",
  },
  {
    k: "— Step 04",
    t: "Verify performance under load",
    d: "Inspect endpoints in Postman, fix state edge cases, and run Apache JMeter load tests to uncover and resolve latency bottlenecks.",
  },
] as const

// --- Stack ----------------------------------------------------------------
// components/stack.tsx — the editor-mockup panes. Each item is [name, tag].
export const STACK_PANES = [
  {
    title: "Frontend",
    items: [
      ["Next.js", "framework"],
      ["React.js", "ui library"],
      ["TypeScript", "language"],
      ["JavaScript (ES6+)", "language"],
      ["Tailwind CSS / SCSS", "styling"],
    ],
  },
  {
    title: "State & validation",
    items: [
      ["Redux Toolkit", "global state"],
      ["RTK Query", "api caching"],
      ["React Hook Form", "forms"],
      ["Zod", "validation"],
      ["HTML5 / CSS3", "web core"],
    ],
  },
  {
    title: "Backend & data",
    items: [
      ["Node.js", "runtime"],
      ["Express.js", "api server"],
      ["MongoDB", "database"],
      ["Firebase", "platform"],
    ],
  },
  {
    title: "Testing & workflow",
    items: [
      ["Apache JMeter", "load testing"],
      ["Postman", "api testing"],
      ["Git / GitHub", "version ctrl"],
      ["Vercel", "deployment"],
    ],
  },
] as const

// --- About ----------------------------------------------------------------
// components/contact.tsx (About band) — the meta definition list. [key, value].
export const ABOUT_META = [
  ["Based", "Bhubaneswar, India · IST"],
  ["Role", "Software Engineer · Full Stack"],
  ["Experience", "~2 years · Sabhyasha Retail"],
  ["Education", "B.Tech CSE · BPUT (2024)"],
  ["Availability", "Open to full-time roles"],
] as const

// --- Site footer ----------------------------------------------------------
// components/site-footer.tsx — link columns. Each link is [label, href].
export const FOOTER_COLUMNS = [
  {
    title: "Site",
    links: [
      ["Work", "#work"],
      ["Experience", "#experience"],
      ["Capabilities", "#capabilities"],
      ["Approach", "#process"],
      ["Stack", "#stack"],
      ["About", "#about"],
    ],
  },
  {
    title: "Contact",
    links: [
      ["rahulkumarpanda999@gmail.com", "mailto:rahulkumarpanda999@gmail.com"],
      ["+91-9348042524", "tel:+919348042524"],
      ["Get in touch", "#contact"],
    ],
  },
  {
    title: "Social",
    links: [
      ["GitHub ↗", "https://github.com/rahul9999999"],
      ["LinkedIn ↗", "https://www.linkedin.com/in/rahul-kumar-panda-84586322b"],
      ["Portfolio v1 ↗", "https://rahul9999999.github.io/Portfolio"],
    ],
  },
] as const

// --- Career snapshot widget -----------------------------------------------
// components/widgets/career-snapshot.tsx — floating hero card summarizing
// verified resume tenure & milestones.
export type SnapshotRow = {
  label: string
  tag: string
  detail: string
  months: number
}

export const CAREER_SNAPSHOT = {
  periodLabel: "~2 yrs exp.",
  headlineValue: "20 mo",
  headlineUnit: "in production",
  footerLabel: "Bhubaneswar, IN",
  footerHref: "#experience",
  footerLinkLabel: "View timeline",
  rows: [
    {
      label: "Sabhyasha Retail",
      tag: "Full-Time",
      detail: "16 mo",
      months: 16,
    },
    {
      label: "Sabhyasha Retail",
      tag: "Intern",
      detail: "4 mo",
      months: 4,
    },
    {
      label: "Live Platforms",
      tag: "Next.js · TS",
      detail: "3 shipped",
      months: 6,
    },
    {
      label: "B.Tech CSE",
      tag: "BPUT",
      detail: "2024",
      months: 4,
    },
  ] satisfies readonly SnapshotRow[],
} as const
