/**
 * Work history. Wrap key phrases in **double asterisks** to bold them.
 * Each highlight becomes one node on the animated timeline.
 */
export type Highlight = { tag: string; text: string };
export type Role = {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  highlights: Highlight[];
  stack: string[];
};

export const experience: Role[] = [
  {
    company: "Opensense Labs",
    role: "Associate Software Developer",
    location: "Delhi",
    start: "July 2024",
    end: "Present",
    highlights: [
      {
        tag: "Architecture",
        text: "Architected the **multi-tenant SaaS backend** for **NextFMEA** using **Node.js and PostgreSQL**, isolating tenants through subdomain-based routing and dedicated databases.",
      },
      {
        tag: "Infrastructure",
        text: "**Cut AWS hosting costs by 85%** for Edredo (4-service edtech platform) by moving **ECS Fargate + Aurora MySQL** to a single **EC2-backed ECS** instance with self-hosted **MySQL/Redis** and tiering ~800 GB of **EFS** to cheaper storage classes.",
      },
      {
        tag: "AI · Real-time",
        text: "Built **FlowEngage**, a **real-time conversational platform** with web SDK, admin dashboard, and mobile application, integrating LLM and voice APIs for multimodal text and voice interactions.",
      },
      {
        tag: "Real-time",
        text: "Developed **real-time visitor monitoring** and **human-agent takeover** workflows with push notifications and **AI-based intent scoring** for customer conversations.",
      },
      {
        tag: "Async",
        text: "Designed asynchronous processing pipelines for **DigitalFit** using **AWS SQS, Serverless,** and background workers to handle long-running workloads reliably without blocking API requests.",
      },
      {
        tag: "Data",
        text: "Led a **large-scale data migration** of NextFMEA from Drupal to a redesigned PostgreSQL model, moving **3 business clients** from the old instance to the new one, rebuilding the UI while preserving data integrity across existing records and tenants.",
      },
      {
        tag: "Enterprise SaaS",
        text: "Designed **backend systems for enterprise SaaS** features including versioned audit history, automated reporting, RBAC, Jira integration, **multilingual support**, and Algolia-based search personalization.",
      },
      {
        tag: "AI · Voice",
        text: "Built FlowEngage's **streaming voice agent**, integrating speech and LLM APIs so visitors can query a site's content and navigate it by voice in real time.",
      },
      {
        tag: "Web",
        text: "Built Drupal pages and multi-step forms with custom JavaScript, with GTM event tracking for product analytics.",
      },
      {
        tag: "Internal tools",
        text: "Built features of **SimplyManage**, a time-tracking and resource-planning platform: the **Keka** attendance and leave integration, **Jira time sync**, dashboards, roles and permissions, and a public API.",
      },
      {
        tag: "Planning",
        text: "Contributed to SimplyManage's **forecasting module** for resource planning, so teams can track planned workload, project assignments, and employee capacity.",
      },
    ],
    stack: [
      "Node.js",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "AWS ECS · EC2 · EFS",
      "SQS",
      "Serverless",
      "LLM & voice APIs",
      "Algolia",
      "Jira",
      "Drupal",
    ],
  },
];
