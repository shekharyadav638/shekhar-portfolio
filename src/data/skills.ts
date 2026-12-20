/** Skills, grouped as on the resume. Shown as marquees + an interactive spec sheet. */
export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["C++", "JavaScript", "TypeScript", "SQL"] },
  { group: "Frontend", items: ["React.js", "Next.js", "Redux"] },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs", "GraphQL", "Drupal"] },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"] },
  {
    group: "Cloud & Tools",
    items: [
      "AWS (EC2, ECS, Fargate, Aurora, EFS, S3, SQS, SES, Serverless)",
      "GCP",
      "Docker",
      "Jenkins",
      "Linux",
      "Git",
    ],
  },
  {
    group: "Engineering",
    items: [
      "Multi-tenant Systems",
      "System Design",
      "Async & Event-Driven Processing",
      "Cloud Cost Optimization",
    ],
  },
  {
    group: "AI & Automation",
    items: ["LLM integrations", "Voice agents", "AI-assisted workflows", "Developer tooling"],
  },
  {
    group: "Core",
    items: ["Data Structures & Algorithms", "DBMS", "OS", "Computer Networks"],
  },
];

/** The two marquee rows. */
export const marqueeRows: string[][] = [
  ["Node.js", "TypeScript", "PostgreSQL", "React", "Next.js", "Redis", "GraphQL", "MongoDB", "C++"],
  [
    "AWS",
    "Docker",
    "System Design",
    "LLM integrations",
    "Voice agents",
    "SQS",
    "Serverless",
    "Jenkins",
    "CI/CD",
    "Multi-tenant",
  ],
];
