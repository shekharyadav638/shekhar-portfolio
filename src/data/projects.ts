/**
 * Case studies. Each entry gets a card in the Work section and its own page
 * at /work/[slug]. Covers are generated from `seed` (a unique waveform) until
 * you add real screenshots — set `image` to a file in /public/images/work/.
 *
 * Every fact here comes from the resume or from the project repositories.
 * Company products are described at the architecture level only — no code,
 * hostnames, customer names or internal numbers.
 */
export const projectTags = ["AI", "Real-time", "Backend", "Data", "Infrastructure", "Integrations"] as const;
export type ProjectTag = (typeof projectTags)[number];

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  context: string;
  tags: ProjectTag[];
  stack: string[];
  overview: string;
  highlights: string[];
  metric?: { value: string; label: string };
  links?: { label: string; href: string }[];
  image?: { src: string; alt: string };
  seed: number;
};

export const projects: Project[] = [
  {
    slug: "nextfmea",
    title: "NextFMEA",
    kicker: "A Drupal product rebuilt as multi-tenant SaaS",
    summary:
      "Rebuilt a Drupal 8 + React 16 quality-engineering product as a multi-tenant Next.js and Node.js platform, then migrated its 3 business clients from the old instance to the new one.",
    context: "Opensense Labs",
    tags: ["Backend", "Data"],
    stack: ["Next.js 16", "React 19", "Node.js", "Express", "PostgreSQL", "Prisma", "AsyncLocalStorage"],
    overview:
      "NextFMEA helps manufacturing teams run process FMEAs — the structured risk analysis used in automotive quality. The original product was a Drupal 8 site with a React 16 front end. I was the main developer on its rebuild: a Next.js front end and a Node.js/PostgreSQL backend where I wrote most of the code.",
    highlights: [
      "Designed tenant isolation around subdomains: each organisation is resolved from its subdomain, and enterprise organisations get a dedicated PostgreSQL database, picked per request by an AsyncLocalStorage-based database router.",
      "Migrated 3 business clients from the old Drupal instance to the new platform: wrote the Drupal → PostgreSQL migration (49 Prisma models, 66 schema migrations) with reconcile and verify scripts, and kept Drupal password hashes compatible so their users could sign in unchanged.",
      "Built the 7-stage AIAG PFMEA workflow with revisions and field-level audit history, and a 90-day recycle bin that restores large analyses (20k+ rows) in the background.",
      "Shipped Excel import/export with an audit that reports 22 kinds of finding, three report types, 7 roles, Google and Microsoft SSO, and 8 interface languages.",
      "Added AI-seeded trial organisations, so new sign-ups start with a realistic example analysis instead of an empty screen.",
    ],
    metric: { value: "3", label: "business clients migrated" },
    links: [{ label: "nextfmea.com", href: "https://nextfmea.com" }],
    image: { src: "/images/work/nextfmea.jpg", alt: "NextFMEA homepage: AI-first, audit-ready FMEA" },
    seed: 77,
  },
  {
    slug: "flowengage",
    title: "FlowEngage",
    kicker: "RAG-powered text & voice AI for websites",
    summary:
      "A conversational AI platform — website widget, dashboard and mobile app — where visitors talk by text or voice to an AI grounded in the company's own content, and the team can watch live and take over.",
    context: "Opensense Labs",
    tags: ["AI", "Real-time", "Backend", "Integrations"],
    stack: [
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "BullMQ",
      "Socket.IO",
      "Qdrant",
      "RAG",
      "Embeddings",
      "Claude",
      "Gemini Live",
      "WebRTC",
      "React Native",
    ],
    overview:
      "FlowEngage puts an AI assistant on a company's website that answers from the company's own content, by text or by voice. Behind it are a Next.js dashboard for the team and a React Native app for agents on the move. I was the lead developer across its four codebases.",
    highlights: [
      "Built the streaming voice agent on Gemini Live as a separate voice-gateway service: visitors ask questions out loud and the agent answers from the site's content and navigates the site for them, with admission control to keep sessions stable.",
      "Built the RAG knowledge base: each customer's content is embedded and stored in a Qdrant vector database, retrieved with hybrid search (dense vectors + keywords, fused with RRF), and used to ground answers from Claude, with Gemini as fallback.",
      "Developed live visitor presence over Socket.IO, human takeover of AI conversations with automatic release, and WebRTC calls between visitors and agents.",
      "Scored every lead from 0 to 100 as hot, warm or cold, and rang the mobile app with push notifications when a hot lead arrived.",
      "Shipped the embeddable React widget, an OAuth 2.1 MCP server so AI tools can work with FlowEngage data, a Shopify integration, and per-conversation cost tracking.",
    ],
    metric: { value: "4", label: "codebases led end to end" },
    links: [{ label: "flowengage.oslabs.app", href: "https://flowengage.oslabs.app/" }],
    image: {
      src: "/images/work/flowengage.jpg",
      alt: "FlowEngage homepage: a voice agent that guides visitors through your website",
    },
    seed: 23,
  },
  {
    slug: "digitalfit",
    title: "DigitalFit",
    kicker: "Website audits, queued and at scale",
    summary:
      "A SaaS that audits websites for SEO, accessibility, performance, security and GDPR — running long scans in background queues and serverless workers.",
    context: "Opensense Labs",
    tags: ["Backend", "Data", "Integrations"],
    stack: [
      "Next.js",
      "Node.js",
      "Express",
      "MongoDB",
      "Bull",
      "Redis",
      "AWS SQS",
      "Lambda",
      "Jenkins",
      "PM2",
      "OpenAI",
    ],
    overview:
      "DigitalFit (formerly DrupalFit) audits a website across SEO, accessibility, performance, security, privacy compliance and AI-search readiness, then keeps monitoring it. I was the top committer on the main product over two years.",
    highlights: [
      "Moved long-running audits off the request path: 13 Bull queues on Redis for audits, scans, reports and email, plus AWS SQS FIFO queues feeding serverless Lighthouse and pa11y workers.",
      "Rebuilt the data model around versioned audit runs — scores per category and the change since the last run — and wrote the migration that moved every existing audit into it.",
      "Built uptime monitoring with per-minute checks and email alerts, and a daily health check for the third-party API keys the scans depend on.",
      "Built the in-app assistant: an OpenAI tool-calling agent that reads live audit data, streams answers over SSE, and has its own evaluation suite.",
      "Shipped English and German across the product with DeepL, a multi-step email sequence module with swappable providers, and shareable PDF reports.",
    ],
    metric: { value: "13", label: "background job queues" },
    links: [{ label: "digitalfit.ai", href: "https://digitalfit.ai" }],
    image: {
      src: "/images/work/digitalfit.jpg",
      alt: "DigitalFit homepage: complete audit and monitoring for your website",
    },
    seed: 41,
  },
  {
    slug: "simplymanage",
    title: "SimplyManage",
    kicker: "Time, allocation & attendance in one place",
    summary:
      "A multi-tenant time-tracking and resource-planning SaaS that syncs time entries to Jira and attendance from Keka.",
    context: "Opensense Labs",
    tags: ["Backend", "Integrations"],
    stack: [
      "Next.js",
      "TypeScript",
      "Fastify",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Docker",
      "Nginx",
      "PM2",
    ],
    overview:
      "SimplyManage is where employees track time, managers allocate people to projects and plan capacity, and admins run reports. I worked on it from its first weeks, across the web app, the API and deployment.",
    highlights: [
      "Built the first Keka HR integration, which brings in attendance, leave and holidays so allocation and utilisation reflect who is actually available.",
      "Worked on two-way Jira time sync: worklogs are created under each person's own Jira account, and issue lists are paginated past 100 issues.",
      "Built the admin dashboard and live board (timezone-aware daily breakdowns, billable vs. non-billable hours), roles & permissions, bulk CSV invitations and the time-entry flows.",
      "Contributed to the forecasting module, including the forecast page UI and report export.",
      "Set up the deployment pipeline — zero-downtime PM2 releases behind Nginx, with Docker configs — and production-only scheduled jobs.",
      "Designed the public API: hashed, prefixed keys with read-only access to selected routes, a field allowlist per route, per-key quotas in Redis, and cursor-based incremental sync.",
    ],
    links: [{ label: "simplymanage.pro", href: "https://www.simplymanage.pro" }],
    image: {
      src: "/images/work/simplymanage.jpg",
      alt: "SimplyManage homepage: time tracking that just delivers",
    },
    seed: 94,
  },
  {
    slug: "edredo-infrastructure",
    title: "Edredo infrastructure",
    kicker: "85% lower AWS hosting costs",
    summary:
      "Moved a multi-service edtech platform from ECS Fargate and Aurora MySQL onto lean, self-hosted infrastructure — cutting its AWS hosting costs by 85%.",
    context: "Opensense Labs",
    tags: ["Infrastructure", "Data"],
    stack: ["AWS ECS", "EC2", "EFS", "MySQL 8", "Redis", "Docker"],
    overview:
      "Edredo is an edtech platform made of several services — a Drupal 7 site, a Next.js front end and a quiz service — that ran on managed AWS services: ECS Fargate, Aurora MySQL and ElastiCache. I planned and rehearsed its move to a much cheaper footprint.",
    highlights: [
      "Consolidated the services onto a single EC2 host with self-hosted MySQL and Redis in place of Aurora and ElastiCache.",
      "Tiered ~800 GB of EFS data into cheaper storage classes.",
      "Rehearsed the database move end to end: 25.5 GB of InnoDB data dumped to 12.4 GB of SQL and compressed to 5.1 GB, across ~1,000 tables, verified with exact row counts.",
    ],
    metric: { value: "85%", label: "lower AWS hosting cost" },
    links: [{ label: "edredo.com", href: "https://www.edredo.com" }],
    image: {
      src: "/images/work/edredo.jpg",
      alt: "Edredo homepage: your premier learning experience platform",
    },
    seed: 58,
  },
  {
    slug: "pr-guardian",
    title: "PR Guardian",
    kicker: "AI-assisted pull-request risk review",
    summary:
      "A review engine that runs six kinds of analysis on every pull request — rules, dependencies, static and AST analysis, code search and an LLM — and rolls them into one risk score.",
    context: "Personal project",
    tags: ["AI", "Backend"],
    stack: ["Python", "FastAPI", "OpenAI", "ChromaDB", "scikit-learn", "SQLite", "React", "Vite"],
    overview:
      "PR Guardian helps reviewers spend their attention where the risk is. It indexes the repository, analyses each pull request in several independent passes and produces a 0–1 risk score with the findings behind it. I built it alone, back end and UI.",
    highlights: [
      "Built a RAG pipeline over each repository: sparse clones, AST-based chunking for Python (heuristics for JS/TS), and OpenAI embeddings stored in a ChromaDB vector database, retrieved as context for the LLM review.",
      "Combined rule-based checks, OSV dependency scanning across 7 manifest formats, static and AST analysis, duplicate-code detection and an LLM review into a single risk score, with a scikit-learn model for weighting.",
      "Made the model and embedding providers pluggable, exposed it all through a FastAPI service, and built a React dashboard on top. It currently integrates with Bitbucket.",
    ],
    metric: { value: "6", label: "analysis layers, one risk score" },
    seed: 7,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
