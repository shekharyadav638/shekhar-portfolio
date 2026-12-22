/** About section copy + the stats that count up on scroll. */
export const about = {
  heading: ["Backends that", { text: "scale,", em: true }, "ship and", "stay up."],
  paragraphs: [
    "Software developer at Opensense Labs, Delhi, with 2+ years of building and shipping production SaaS. I've built key parts of NextFMEA, FlowEngage, DigitalFit and SimplyManage — from multi-tenant backends to AI-powered text and voice chat.",
    "My focus is the backend: Node.js and TypeScript services on PostgreSQL, MongoDB and Redis, message queues, RAG with embeddings and vector search, and AWS infrastructure shipped through Docker and Jenkins.",
  ],
  stats: [
    { value: 2, suffix: "+", label: "Years shipping production SaaS" },
    { value: 4, suffix: "", label: "Production SaaS products shipped" },
    { value: 85, suffix: "%", label: "AWS hosting cost cut for Edredo" },
  ],
} as const;
