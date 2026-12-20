/** About section copy + the stats that count up on scroll. */
export const about = {
  heading: ["Backends that", { text: "scale,", em: true }, "ship and", "stay up."],
  paragraphs: [
    "I'm a software developer at Opensense Labs in Delhi. For 2+ years I've been building and shipping production SaaS — NextFMEA, FlowEngage, DigitalFit and SimplyManage: multi-tenant backends, real-time text and voice AI, asynchronous pipelines on AWS, and the integrations that hold it all together.",
    "Most of my work is backend: Node.js and TypeScript APIs on PostgreSQL, MongoDB and Redis, background queues with BullMQ and SQS, and serverless workers on AWS — deployed with Docker, PM2 and Jenkins pipelines. I care about the parts users never see: how tenants are isolated, how long-running work gets off the request path, and what it costs to run. Moving Edredo off Fargate and Aurora cut its AWS bill by 85%.",
    "Underneath it is a strong foundation in data structures and algorithms: 900+ problems solved and a Knight badge on LeetCode.",
  ],
  stats: [
    { value: 2, suffix: "+", label: "Years shipping production SaaS" },
    { value: 4, suffix: "", label: "Production SaaS products shipped" },
    { value: 85, suffix: "%", label: "AWS hosting cost cut for Edredo" },
  ],
} as const;
