export const processSteps = [
  {
    step: 1,
    title: "Understand Business Requirements",
    description:
      "Deep dive into workflows, stakeholders, and success metrics before writing code.",
  },
  {
    step: 2,
    title: "Design Architecture",
    description:
      "Define scalable system boundaries, data models, and integration points.",
  },
  {
    step: 3,
    title: "Build Scalable Solution",
    description:
      "Ship production-ready features with clean APIs and polished interfaces.",
  },
  {
    step: 4,
    title: "Test and Deploy",
    description:
      "Validate quality, automate delivery, and launch with confidence.",
  },
  {
    step: 5,
    title: "Maintain and Improve",
    description:
      "Monitor, iterate, and evolve the product as the business grows.",
  },
] as const;

export const caseStudy = {
  problem: "Businesses struggle with disconnected systems and manual workflows.",
  solution:
    "Built scalable platforms that centralize operations and automate processes.",
  architecture: [
    "Frontend",
    "API Layer",
    "Business Logic",
    "Database",
    "External Services",
  ] as const,
} as const;
