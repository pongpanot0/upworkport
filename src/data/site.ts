export const siteConfig = {
  name: "Pongpanot",
  role: "Senior Full-stack Developer",
  tagline:
    "I build scalable SaaS platforms, business automation systems, and AI-powered applications.",
  headline: "Building scalable SaaS platforms and AI-powered business solutions.",
  subheadline:
    "I help companies transform business workflows into reliable software products using modern full-stack technologies.",
  about:
    "I am a Full-stack Developer specializing in building business applications, SaaS platforms, and automation systems. I focus on creating maintainable architecture, scalable APIs, and user-friendly interfaces.",
  contactCta: "Let's build your next software product.",
  url: "https://pongpanot.dev",
  email: "pongpanot0@gmail.com",
  links: {
    upwork: "https://www.upwork.com/freelancers/~01b60c7a556066862d",
    linkedin: "https://www.linkedin.com/in/pongpanot-samarkkarn-13000b212/",
    github: "https://github.com/pongpanot0",
    email: "mailto:pongpanot0@gmail.com",
  },
  techBadges: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "AI"] as const,
  nav: [
    { label: "Projects", href: "#projects" },
    { label: "Case Study", href: "#case-study" },
    { label: "Skills", href: "#skills" },
    { label: "About", href: "#about" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ] as const,
  stats: [
    { value: "5+", label: "Years Experience" },
    { value: "20+", label: "Business Systems Built" },
    { value: "SaaS · ERP · AI", label: "Focus Areas" },
  ] as const,
} as const;
