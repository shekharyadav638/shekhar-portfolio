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
        text: "Architected **NextFMEA's multi-tenant backend** on Node.js and PostgreSQL, and migrated **3 business clients** from the old Drupal platform.",
      },
      {
        tag: "AI · Real-time",
        text: "Built **FlowEngage**, a real-time AI platform for **text and voice** chat, grounded in a **RAG knowledge base** on a vector database, with live monitoring and human takeover.",
      },
      {
        tag: "Async",
        text: "Moved **DigitalFit's** long-running audits onto **queues and serverless workers** with AWS SQS and Lambda.",
      },
      {
        tag: "Infrastructure",
        text: "**Cut AWS hosting costs by 85%** for Edredo by moving off Fargate and Aurora to self-hosted infrastructure.",
      },
      {
        tag: "Integrations",
        text: "Built **SimplyManage's** Jira and Keka integrations, admin dashboards and public API.",
      },
    ],
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "AWS", "Jenkins"],
  },
];
