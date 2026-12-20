/**
 * Personal details. Everything here is shown on the site and in SEO metadata.
 * Edit freely — components read from this file only.
 */
export const profile = {
  name: "Shekhar Yadav",
  firstName: "Shekhar",
  lastName: "Yadav",
  title: "Software Developer",
  company: "Opensense Labs",
  location: "Delhi, IN",
  coordinates: "28.61°N  77.21°E",
  timezone: "Asia/Kolkata",
  email: "shekharyadav638@gmail.com",
  resume: "/Shekhar_Yadav_Resume.pdf",
  photo: { src: "/images/portrait.jpg", alt: "Portrait of Shekhar Yadav" },
  tagline:
    "I build the backends underneath products — multi-tenant APIs, queues and real-time AI on AWS, shipped through CI/CD and built to stay up.",
  summary:
    "Software Developer with 2+ years of experience building and deploying production SaaS applications and backend systems.",
  socials: [
    {
      label: "LinkedIn",
      handle: "in/shekharryadav",
      href: "https://www.linkedin.com/in/shekharryadav/",
    },
    {
      label: "GitHub",
      handle: "shekharyadav638",
      href: "https://github.com/shekharyadav638",
    },
    {
      label: "LeetCode",
      handle: "shekharryadav",
      href: "https://leetcode.com/shekharryadav/",
    },
  ],
} as const;

export type Social = (typeof profile.socials)[number];
