export const profile = {
  name: "Shekhar Yadav",
  role: "Associate Software Developer",
  email: "shekharyadav638@gmail.com",
  phone: "+91-7536067974",
  location: "Delhi, IN",
  linkedin: "https://www.linkedin.com/in/shekharryadav/",
  github: "https://github.com/",
  leetcode: "https://leetcode.com/",
  gfg: "https://www.geeksforgeeks.org/",
  tagline:
    "Backend-focused full-stack developer building multi-tenant SaaS platforms, audit systems, and AI-assisted developer tools.",
};

export const experience = [
  {
    company: "Opensense Labs",
    role: "Associate Software Developer",
    location: "Delhi",
    period: "July 2024 - Present",
    bullets: [
      "Architected and implemented a multi-tenant SaaS backend using Node.js & PostgreSQL, enabling tenant isolation via subdomains and dedicated databases.",
      "Designed backend for a Failure Mode and Effects Analysis (FMEA) platform, including workflow orchestration, audit pipelines, and automated reporting systems.",
      "Led backend redesign of DrupalFit (Site Audit SaaS) by introducing a versioned audit data model, enabling historical comparisons and trend analysis.",
      "Built Jira integration to create and manage tickets directly from audit results (SEO, performance, accessibility) at URL-level granularity.",
      "Developed asynchronous processing pipelines using AWS SQS & Serverless, improving reliability and handling large-scale audit workloads.",
      "Delivered enterprise features including RBAC, real-time alerts, uptime monitoring, and multilingual (i18n) support.",
      "Integrated Algolia search with advanced filtering and personalization, improving query performance and relevance.",
      "Built internal AI-assisted developer tools (PR review + CLI automation) to improve engineering productivity.",
    ],
    stack: [
      "Node.js",
      "PostgreSQL",
      "AWS SQS",
      "Serverless",
      "Jira API",
      "Algolia",
      "RBAC",
      "i18n",
    ],
  },
];

export const education = [
  {
    institution: "Chandigarh University",
    degree: "Bachelors of Engineering in Computer Science",
    location: "Mohali, IN",
    period: "July 2020 – June 2024",
    score: "GPA: 7.64 / 10.0",
  },
  {
    institution: "John Milton Public School",
    degree: "XII – AISSCE (CBSE)",
    location: "Agra, UP, IN",
    period: "April 2017 – March 2019",
    score: "80.40%",
  },
];

export const skills: Record<string, string[]> = {
  Languages: ["C++", "JavaScript", "SQL"],
  Frontend: ["React.js", "Next.js", "Redux"],
  Backend: ["Node.js", "Express.js", "REST APIs"],
  Databases: ["PostgreSQL", "MongoDB"],
  Architecture: ["Multi-tenant Systems", "System Design", "Async Processing"],
  Tools: ["AWS (SQS, Serverless)", "Docker", "Jenkins", "Linux", "Git"],
  "AI & Automation": [
    "AI-assisted workflows",
    "LLM integrations",
    "Developer tooling",
  ],
  Core: ["Data Structures & Algorithms", "DBMS", "OS", "Computer Networks"],
};

export const projects = [
  {
    name: "Codershouse",
    blurb:
      "Web platform where users create or join rooms for real-time voice communication, with secure OTP-based auth.",
    bullets: [
      "OTP-based authentication for secure access.",
      "Create or join rooms for live voice rooms with other members.",
      "Realtime communication built end-to-end across the stack.",
    ],
    stack: ["React.js", "Node.js", "Redux", "Express.js", "MongoDB", "WebRTC"],
    link: "#",
    repo: null as string | null,
  },
  {
    name: "Moviesflix",
    blurb:
      "User-friendly catalog of movies and shows with real-time data fetched from the TMDB API.",
    bullets: [
      "Browse a diverse collection of movies and shows.",
      "Smooth UI rendering using composable React components.",
      "Real-time data retrieval through the TMDB API.",
    ],
    stack: ["React.js", "TMDB API"],
    link: "#",
    repo: null as string | null,
  },
];

export const achievements = [
  "800+ Data Structure & Algorithm problems solved on Leetcode",
  "Knight on Leetcode — rating 1900+ (top 4.5%)",
  "440+ problems solved on GeeksforGeeks",
  "Top 15 in Ideathon organized by ACIC Rise Association",
];

export const certifications = [
  { title: "C++", issuer: "LinkedIn", date: "Jan 2023" },
  { title: "Data Structures", issuer: "UC San Diego", date: "Sept 2022" },
  { title: "OOPs", issuer: "LinkedIn", date: "Sept 2023" },
];
