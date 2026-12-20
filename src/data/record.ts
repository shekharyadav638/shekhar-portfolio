/** Achievements, education and certifications. */
export const achievements = [
  {
    value: 1900,
    suffix: "+",
    label: "LeetCode rating",
    detail: "Knight badge · top 4.5%",
  },
  {
    value: 900,
    suffix: "+",
    label: "DSA problems solved",
    detail: "Data structures & algorithms on LeetCode",
  },
  {
    value: 15,
    prefix: "Top ",
    label: "Ideathon",
    detail: "Organized by ACIC Rise Association",
  },
];

export const education = [
  {
    institution: "Chandigarh University",
    degree: "Bachelor of Engineering in Computer Science",
    location: "Mohali, IN",
    period: "July 2020 – June 2024",
    score: "GPA 7.64 / 10.0",
  },
];

/**
 * TODO: your resume lists no certifications, so this section is hidden.
 * Add entries like { title: "…", issuer: "…", date: "…" } to show it.
 */
export const certifications: { title: string; issuer: string; date: string; href?: string }[] = [];
