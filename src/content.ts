// All the words on the site live here. Edit this file; the layout follows.
// Lines marked TODO are placeholders that must be checked before launch.

export const site = {
  name: "Aneeq Akbar",
  role: "Founding engineer, AI products",
  email: "aneeqakbqr@gmail.com",
  // TODO: set how you want your location shown, or leave as is.
  location: "Remote, worldwide",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aneeq-akbar/" },
    { label: "GitHub", href: "https://github.com/aneeqakbar" },
  ],
  availability: "Taking on new projects",
  intro:
    "Founding engineer at Weave, previously principal engineer at QLU. I design and ship AI products together with the systems underneath them: event-driven backends, payment and ledger logic, generative pipelines and real-time 3D. Six years in, I still write the code.",
};

// Every figure here comes from your LinkedIn profile. Update them as they grow.
export const stats = [
  { value: "230", unit: "+", label: "pull requests merged in my first year as founding engineer at Weave" },
  { value: "1M", unit: "+", label: "scheduled events processed by the outreach platform I architected" },
  { value: "21", unit: "mo", label: "from full stack engineer to principal engineer at QLU" },
  { value: "100", unit: "+", label: "client projects delivered before that, as an independent engineer" },
];

export type Project = {
  name: string;
  year: string;
  kind: string;
  role: string;
  href: string;
  linkLabel: string;
  summary: string;
  built: { area: string; detail: string }[];
  stack: string[];
};

// TODO: add numbers wherever you have them (stores live, orders, users, uptime).
// The Weave and QLU entries describe work at capability level on purpose.
// Keep internal names, vendors and security details out of a public page.
export const projects: Project[] = [
  {
    name: "Weave",
    year: "2025 to now",
    kind: "AI fashion design and manufacturing",
    role: "Founding software engineer",
    href: "https://weave.gl",
    linkLabel: "weave.gl",
    summary:
      "Weave is an AI-powered platform for fashion design and manufacturing: a brand designs a collection with AI, sells it through its own storefront, and Weave produces it on demand. As founding engineer I own features across the whole path from prompt to paid order.",
    built: [
      {
        area: "Commerce engine",
        detail:
          "A multi-tenant storefront system with configurable layouts, draft previews, discounts and sale pricing, plus public endpoints that power headless and native storefronts.",
      },
      {
        area: "Payments and ledger",
        detail:
          "Custom checkout on Stripe Connect and PayPal, webhook-driven fulfilment, per-store revenue splits and a ledger that records every automatic transfer.",
      },
      {
        area: "Shopify channel",
        detail:
          "Two-way Shopify integration: product and price sync, order claiming and reconciliation, app billing with retries and alerts, and resilient token renewal.",
      },
      {
        area: "Generative pipeline",
        detail:
          "Image-model pipelines for collection generation, garment transfer, graphics extraction from complex patterns, and reference-image prompting with response caching.",
      },
      {
        area: "3D and simulation",
        detail:
          "Real-time 3D on the web: product scenes, a grid-based 2D and 3D factory floor planner with automatic layout, and GPU cloth simulation benchmarked against CPU.",
      },
      {
        area: "Reliability",
        detail:
          "End-to-end test suites, error tracing through every step of checkout, fleet-health dashboards for connected stores, and the runtime upgrades that keep the monorepo current.",
      },
    ],
    stack: ["TypeScript", "React", "Next.js", "Node.js", "Supabase / Postgres", "Stripe Connect", "Shopify", "Three.js / R3F", "Image models", "SwiftUI"],
  },
  {
    name: "QLU",
    year: "2023 to 2025",
    kind: "AI executive search platform",
    role: "Full stack engineer, then lead, then principal engineer",
    href: "https://qlu.ai",
    linkLabel: "qlu.ai",
    summary:
      "AI sourcing software used by executive search firms. I built its Outreach application from the first commit, then set the architecture and technical direction for the platform as it scaled.",
    built: [
      {
        area: "Outreach platform",
        detail:
          "Designed and built the multi-channel outreach product end to end, from data model and services to the interface recruiters work in.",
      },
      {
        area: "Scheduling at scale",
        detail:
          "Real-time systems that process millions of scheduled events and the downstream workflows each one triggers, with state kept consistent under failure.",
      },
      {
        area: "Event-driven core",
        detail:
          "Microservices on Kafka and distributed queues, with deliberate choices on storage engines and database design for high-throughput messaging.",
      },
      {
        area: "Real time and integrations",
        detail:
          "Live features over WebSockets, and integrations with third-party systems, including ones with no documented API.",
      },
      {
        area: "Technical leadership",
        detail:
          "Owned engineering decisions across the stack, reviewed designs, and mentored the engineers building on the platform.",
      },
    ],
    stack: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "Kafka", "Distributed queues", "WebSockets", "Microservices"],
  },
  {
    name: "Nod",
    year: "2026",
    kind: "My own product",
    role: "Founder and sole engineer",
    href: "https://nod.macromach.net",
    linkLabel: "nod.macromach.net",
    summary:
      "A job-application agent I designed, built and run alone. It finds matching roles, writes the cover letter from your real experience and fills the application form, with a human approving every submit.",
    built: [
      {
        area: "Agent in the browser",
        detail:
          "A Chrome extension that reads arbitrary application forms, maps fields to the user's profile and fills them, flagging any answer it is not confident in.",
      },
      {
        area: "Grounded generation",
        detail:
          "Cover letters and screening answers constrained to facts the user supplied, so the model cannot invent experience.",
      },
      {
        area: "Search and ranking",
        detail:
          "Job discovery across multiple boards through the user's own signed-in session, scored and ranked against their profile.",
      },
      {
        area: "Billing",
        detail: "Free trial, subscription plans, usage limits and refunds, live with paying plans.",
      },
    ],
    // TODO: list the real stack for Nod.
    stack: ["LLM APIs", "Chrome extension", "Browser automation", "Subscriptions"],
  },
];

export const career = [
  {
    when: "Dec 2025 to now",
    title: "Founding Software Engineer",
    where: "Weave",
    note: "First engineering hire. Commerce engine, payments and ledger, Shopify channel, generative pipelines and real-time 3D.",
  },
  {
    when: "Aug 2025 to Dec 2025",
    title: "Principal Software Engineer",
    where: "QLU.ai",
    note: "Led design and delivery of the distributed systems behind the outreach platform.",
  },
  {
    when: "Jun 2024 to Aug 2025",
    title: "Lead Software Engineer",
    where: "QLU.ai",
    note: "Architecture for AI systems running high-throughput messaging and real-time processing.",
  },
  {
    when: "Nov 2023 to Jun 2024",
    title: "Full Stack Engineer",
    where: "QLU.ai",
    note: "Microservices, real-time features and the first version of the outreach product.",
  },
  {
    when: "Jan 2021 to Nov 2023",
    title: "Freelance Full Stack Engineer",
    where: "Independent",
    note: "More than 100 client projects: web platforms, REST and real-time APIs, dashboards and payment integrations.",
  },
];

export const range = [
  {
    domain: "AI systems",
    items: ["LLM agents and tool use", "Grounded generation", "Image-model pipelines", "Prompt and response caching"],
  },
  {
    domain: "Distributed backends",
    items: ["Event-driven services", "Kafka and queues", "Schedulers at millions of events", "Consistency under failure"],
  },
  {
    domain: "Commerce and payments",
    items: ["Stripe Connect and PayPal", "Ledgers and revenue splits", "Custom checkout", "Shopify apps and billing"],
  },
  {
    domain: "Product front end",
    items: ["React and Next.js", "Multi-tenant storefronts", "Native iOS with SwiftUI", "Chrome extensions"],
  },
  {
    domain: "Real-time and 3D",
    items: ["WebSockets", "Three.js and React Three Fiber", "GPU simulation", "2D and 3D planning tools"],
  },
  {
    domain: "Reliability",
    items: ["End-to-end testing", "Tracing and alerting", "Schema migrations", "Incident fixes in production"],
  },
];

export const services = [
  {
    title: "Founding-engineer builds",
    body: "An AI product taken from architecture to launch by one senior engineer: data model, services, interface, billing and deployment.",
  },
  {
    title: "AI features in a live product",
    body: "Agents, grounded generation and image pipelines added to software that already has users, without destabilising it.",
  },
  {
    title: "Systems that hold under load",
    body: "Queues, schedulers and event-driven services for products that have outgrown their first architecture.",
  },
  {
    title: "Commerce and payment infrastructure",
    body: "Checkout, marketplace payouts, ledgers and Shopify integrations, built so the numbers reconcile.",
  },
];

export const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "Django",
  "PostgreSQL",
  "Redis",
  "Kafka",
  "WebSockets",
  "Three.js",
  "LLM APIs",
  "Image models",
  "Stripe Connect",
  "Shopify",
  "SwiftUI",
];
